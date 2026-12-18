import fs from 'node:fs/promises';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import crypto from 'node:crypto';
import tls from 'node:tls';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const SOURCE_TYPES = new Set(['official_game_artwork', 'official_game_screenshot', 'game_screenshot', 'permitted_community_screenshot']);
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
const STEAM_CDN_MIRRORS = Object.freeze({
  'shared.fastly.steamstatic.com': 'shared.akamai.steamstatic.com',
  'shared.akamai.steamstatic.com': 'shared.fastly.steamstatic.com'
});
const digest = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const fail = (code) => { throw new Error(`wiki_hero_media:${code}`); };

function inside(root, filename) {
  const absolute = path.resolve(root, filename);
  const relative = path.relative(root, absolute);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) fail('path_outside_project');
  return absolute;
}

function publicUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || !url.hostname.includes('.')
      || /^[\d.]+$/u.test(url.hostname) || /(?:^|\.)(?:localhost|local|internal)$/u.test(url.hostname)
      || [...url.searchParams.keys()].some((key) => /^(?:token|secret|password|api_key)$/iu.test(key))) fail('source_url_invalid');
    return url.href;
  } catch { fail('source_url_invalid'); }
}

function resolveEnvProxyUrl(env = process.env) {
  for (const raw of [env?.HTTPS_PROXY, env?.https_proxy, env?.HTTP_PROXY, env?.http_proxy]) {
    const value = String(raw || '').trim();
    if (!value) continue;
    try {
      const parsed = new URL(value);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return parsed.toString();
    } catch {
      // Ignore malformed proxy env values and try the next candidate.
    }
  }
  return null;
}

function decompressBody(buffer, contentEncoding) {
  const encoding = String(contentEncoding || '').toLowerCase().trim();
  if (!encoding || encoding === 'identity') return buffer;
  if (encoding === 'gzip' || encoding === 'x-gzip') return zlib.gunzipSync(buffer);
  if (encoding === 'deflate') return zlib.inflateSync(buffer);
  if (encoding === 'br') return zlib.brotliDecompressSync(buffer);
  return buffer;
}

function createProxyFetch(proxyUrlInput) {
  const proxyUrl = new URL(proxyUrlInput);
  const proxyTransport = proxyUrl.protocol === 'https:' ? https : http;
  const proxyPort = Number(proxyUrl.port) || (proxyUrl.protocol === 'https:' ? 443 : 80);
  const proxyAuth = proxyUrl.username || proxyUrl.password
    ? `Basic ${Buffer.from(`${decodeURIComponent(proxyUrl.username || '')}:${decodeURIComponent(proxyUrl.password || '')}`).toString('base64')}`
    : null;

  return function proxyFetch(urlInput, options = {}) {
    const targetUrl = new URL(urlInput);
    const signal = options.signal;
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason instanceof Error ? signal.reason : new DOMException('Aborted', 'AbortError'));
        return;
      }
      let settled = false;
      let connectReq = null;
      let innerReq = null;
      let tunnelSocket = null;
      const cleanup = () => signal?.removeEventListener('abort', onAbort);
      const rejectOnce = (error) => {
        if (settled) return;
        settled = true;
        cleanup();
        connectReq?.destroy();
        innerReq?.destroy();
        tunnelSocket?.destroy();
        reject(error);
      };
      const resolveOnce = (response) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(response);
      };
      const onAbort = () => rejectOnce(signal.reason instanceof Error ? signal.reason : new DOMException('Aborted', 'AbortError'));
      signal?.addEventListener('abort', onAbort, { once: true });

      const targetPort = Number(targetUrl.port) || 443;
      const authority = `${targetUrl.hostname}:${targetPort}`;
      const connectHeaders = { Host: authority };
      if (proxyAuth) connectHeaders['Proxy-Authorization'] = proxyAuth;

      connectReq = proxyTransport.request({
        hostname: proxyUrl.hostname,
        port: proxyPort,
        method: 'CONNECT',
        path: authority,
        headers: connectHeaders,
        agent: false
      });
      connectReq.on('error', rejectOnce);
      connectReq.on('connect', (connectRes, socket, head) => {
        tunnelSocket = socket;
        if (connectRes.statusCode !== 200) {
          rejectOnce(Object.assign(new Error(`proxy_connect_http_${connectRes.statusCode}`), { code: 'ECONNRESET' }));
          return;
        }
        if (head?.length) socket.unshift(head);
        const tlsSocket = tls.connect({ socket, servername: targetUrl.hostname });
        tunnelSocket = tlsSocket;
        tlsSocket.on('error', rejectOnce);
        innerReq = http.request({
          hostname: targetUrl.hostname,
          port: targetPort,
          path: `${targetUrl.pathname}${targetUrl.search}`,
          method: 'GET',
          headers: { Host: targetUrl.host, Connection: 'close', 'Accept-Encoding': 'gzip, deflate, br' },
          createConnection: () => tlsSocket
        }, (res) => {
          const chunks = [];
          let total = 0;
          res.on('data', (chunk) => {
            total += chunk.length;
            if (total > 20_500_000) {
              rejectOnce(new Error('wiki_hero_media:source_too_large'));
              return;
            }
            chunks.push(chunk);
          });
          res.on('error', rejectOnce);
          res.on('end', () => {
            try {
              const status = res.statusCode || 500;
              const headers = new Headers();
              for (const [key, value] of Object.entries(res.headers)) {
                if (value == null) continue;
                if (Array.isArray(value)) value.forEach((item) => headers.append(key, String(item)));
                else headers.set(key, String(value));
              }
              const decoded = decompressBody(Buffer.concat(chunks), res.headers['content-encoding']);
              const body = status === 204 || status === 304 ? null : decoded;
              tunnelSocket?.destroy();
              resolveOnce(new Response(body, { status, statusText: res.statusMessage || '', headers }));
            } catch (error) {
              rejectOnce(error);
            }
          });
        });
        innerReq.on('error', rejectOnce);
        innerReq.end();
      });
      connectReq.end();
    });
  };
}

function remoteUrlCandidates(rawUrl) {
  const normalized = publicUrl(rawUrl);
  const parsed = new URL(normalized);
  const mirrorHost = STEAM_CDN_MIRRORS[parsed.hostname.toLowerCase()];
  if (!mirrorHost) return [normalized];
  const mirror = new URL(normalized);
  mirror.hostname = mirrorHost;
  return [normalized, mirror.href];
}

async function fetchRemoteBytesOnce(url, fetchImpl) {
  let current = publicUrl(url);
  let response;
  for (let hop = 0; hop < 5; hop++) {
    response = await fetchImpl(current, { signal: AbortSignal.timeout(15000), redirect: 'manual' });
    if (REDIRECT_STATUSES.has(response.status)) {
      const location = response.headers.get('location');
      if (!location) fail('source_download_failed');
      current = publicUrl(new URL(location, current).href);
      continue;
    }
    break;
  }
  if (!response?.ok) fail('source_download_failed');
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 20_000_000) fail('source_too_large');
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

async function remoteBytes(url, fetchImpl, { allowEnvProxy = false } = {}) {
  const candidates = remoteUrlCandidates(url);
  const proxyUrl = allowEnvProxy ? resolveEnvProxyUrl(process.env) : null;
  const fetchers = proxyUrl ? [createProxyFetch(proxyUrl), fetchImpl] : [fetchImpl];
  let lastError = null;
  for (const candidate of candidates) {
    for (const fetcher of fetchers) {
      const maxAttempts = candidates.length === 1 && fetchers.length === 1 ? 2 : 1;
      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        try {
          return await fetchRemoteBytesOnce(candidate, fetcher);
        } catch (error) {
          if (error?.message === 'wiki_hero_media:source_too_large' || error?.message === 'wiki_hero_media:source_url_invalid') {
            throw error;
          }
          lastError = error;
          if (error?.message === 'wiki_hero_media:source_download_failed') break;
        }
      }
    }
  }
  throw lastError || new Error('wiki_hero_media:source_download_failed');
}

function heroRegion(html) {
  const start = /<(section|header|div)\b[^>]*\bdata-hero-region(?:\s|=|>)[^>]*>/iu.exec(html);
  if (!start) fail('rendered_hero_region_missing');
  const token = new RegExp(`</?${start[1]}\\b[^>]*>`, 'giu');
  token.lastIndex = start.index;
  let depth = 0;
  let match;
  while ((match = token.exec(html))) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(start.index, token.lastIndex);
  }
  fail('rendered_hero_region_unclosed');
}

export async function verifyHeroMedia(directory, { rendered = false, prepare = false,
  verifyRemote = true, requireProduction = false, fetchImpl } = {}) {
  const effectiveFetch = fetchImpl ?? globalThis.fetch;
  const allowEnvProxy = fetchImpl === undefined;
  const root = path.resolve(directory);
  const config = JSON.parse(await fs.readFile(path.join(root, 'project.config.json'), 'utf8'));
  if (config.templateMode === true) {
    if (requireProduction) fail('template_not_publishable');
    return { mode: 'template', assets: [] };
  }
  const manifestPath = path.join(root, 'hero-media.json');
  const manifest = await fs.readFile(manifestPath, 'utf8').then(JSON.parse).catch(() => fail('manifest_missing_or_invalid'));
  if (manifest.version !== 1 || manifest.gameName !== config.gameName) fail('identity_mismatch');
  if (!['image', 'none'].includes(manifest.mode)) fail('mode_missing');
  if (manifest.mode === 'none') {
    if (config.assets?.heroDesktop || config.assets?.heroMobile || (manifest.assets || []).length) fail('no_image_mode_has_assets');
    if (rendered) {
      const region = heroRegion(await fs.readFile(path.join(root, 'out/index.html'), 'utf8'));
      if (/<(?:img|picture|source|svg|canvas)\b|url\s*\(|data-hero-media|hero-(?:pack|visual|image|art)\b/iu.test(region)) fail('no_image_mode_has_illustration');
    }
    return { mode: 'none', assets: [] };
  }
  if (!Array.isArray(manifest.sources) || !Array.isArray(manifest.assets)) fail('manifest_schema_invalid');
  for (const role of ['heroDesktop', 'heroMobile']) {
    if (manifest.assets.filter((asset) => asset.role === role).length !== 1) fail(`role_missing_or_duplicate:${role}`);
  }
  let sharp;
  try { sharp = createRequire(path.join(root, 'package.json'))('sharp'); }
  catch { sharp = createRequire(import.meta.url)('sharp'); }
  const sources = new Map();
  const prepared = [];
  for (const asset of manifest.assets) {
    if (!['heroDesktop', 'heroMobile', 'ogImage'].includes(asset.role)) fail('unsupported_role');
    const expectedPath = `${config.mediaPath.replace(/\/$/u, '')}/${config.assets?.[asset.role]}`;
    if (asset.file !== expectedPath || !/\.webp$/iu.test(asset.file)) fail(`hero_requires_real_webp:${asset.role}`);
    const output = inside(path.join(root, 'public'), asset.file.replace(/^\//u, ''));
    const source = manifest.sources.find((entry) => entry.id === asset.sourceId);
    if (!source || !SOURCE_TYPES.has(source.type)) fail('generated_or_unapproved_source');
    publicUrl(source.url); publicUrl(source.pageUrl);
    if (source.verifiedBy !== 'browseros-neo' || !Number.isFinite(Date.parse(source.verifiedAt))
      || typeof source.rightsBasis !== 'string' || source.rightsBasis.trim().length < 20) fail('source_verification_missing');
    if (!/^docs\/research\//u.test(source.file || '') || !/^[a-f0-9]{64}$/u.test(source.sha256 || '')) fail('source_file_or_hash_invalid');
    let input = sources.get(source.id);
    if (!input) {
      const sourcePath = inside(root, source.file);
      const info = await fs.stat(sourcePath);
      if (info.size > 20_000_000) fail('source_too_large');
      input = await fs.readFile(sourcePath);
      if (digest(input) !== source.sha256) fail('source_file_hash_mismatch');
      if (verifyRemote && digest(await remoteBytes(source.url, effectiveFetch, { allowEnvProxy })) !== source.sha256) fail('remote_source_hash_mismatch');
      sources.set(source.id, input);
    }
    const recipe = asset.recipe || {};
    if (![recipe.width, recipe.height].every((n) => Number.isInteger(n) && n > 0 && n <= 2560)
      || !Number.isInteger(recipe.quality) || recipe.quality < 50 || recipe.quality > 95
      || !['cover', 'contain'].includes(recipe.fit)
      || !['centre', 'center', 'north', 'south', 'east', 'west'].includes(recipe.position)) fail('unsupported_transform');
    const expected = await sharp(input, { limitInputPixels: 40_000_000 }).rotate()
      .resize(recipe.width, recipe.height, { fit: recipe.fit, position: recipe.position })
      .webp({ quality: recipe.quality, effort: 6 }).toBuffer();
    if (prepare) {
      asset.sha256 = digest(expected);
      prepared.push({ output, bytes: expected });
    } else {
      const actual = await fs.readFile(output);
      const metadata = await sharp(actual).metadata();
      if (metadata.format !== 'webp' || metadata.width !== recipe.width || metadata.height !== recipe.height) fail('output_format_or_dimensions_invalid');
      if (digest(actual) !== asset.sha256) fail('output_hash_mismatch');
      if (!actual.equals(expected)) {
        // Allow tiny cross-platform encoder differences, not a different scene.
        const [a, b] = await Promise.all([actual, expected].map((value) => sharp(value).ensureAlpha().raw().toBuffer()));
        let difference = 0;
        for (let i = 0; i < a.length; i++) difference += Math.abs(a[i] - b[i]);
        if (a.length !== b.length || difference / a.length > 0.8) fail('output_not_derived_from_real_source');
      }
    }
  }
  if (prepare) {
    for (const item of prepared) {
      await fs.mkdir(path.dirname(item.output), { recursive: true });
      await fs.writeFile(item.output, item.bytes);
    }
    await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  }
  if (rendered) {
    const region = heroRegion(await fs.readFile(path.join(root, 'out/index.html'), 'utf8'));
    if (/<(?:svg|canvas)\b/iu.test(region)) fail('generated_inline_hero');
    const allowed = new Set(manifest.assets.filter((a) => a.role !== 'ogImage').map((a) => a.file));
    const seen = new Set();
    for (const tag of region.matchAll(/<(?:img|source)\b[^>]*>/giu)) {
      const reference = tag[0].match(/\b(?:src|srcset)=['"]([^'"]+)['"]/iu)?.[1];
      for (const part of (reference || '').split(',')) {
        const file = part.trim().split(/\s+/u)[0];
        if (!allowed.has(file)) fail('unapproved_rendered_hero');
        seen.add(file);
      }
    }
    if ([...allowed].some((file) => !seen.has(file))) fail('approved_hero_not_rendered');
    if (/url\s*\(/iu.test(region)) fail('unapproved_hero_background');
  }
  return { mode: manifest.mode, assets: manifest.assets.map(({ role, file, sha256 }) => ({ role, file, sha256 })) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const prepare = process.argv.includes('--prepare');
  const verifyRemote = process.argv.includes('--verify-remote') || !process.argv.includes('--skip-remote');
  const result = await verifyHeroMedia(process.cwd(), {
    rendered: process.argv.includes('--rendered'),
    prepare,
    verifyRemote
  });
  console.log(`Hero media verified: ${result.mode}; ${result.assets.length} source-derived images.`);
}
