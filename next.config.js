/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  webpack: (config, { webpack }) => {
    // The current Next.js build bundles next/dist/build/polyfills/polyfill-module.
    // Modern browsers (Chrome 93+, Edge 93+, Firefox 92+, Safari 15.4+) already
    // implement every API it polyfills, so replace it with an empty module to
    // clear the Lighthouse "legacy JavaScript" audit on first-party chunks.
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(
        /next[\\/]dist[\\/]build[\\/]polyfills[\\/]polyfill-module/,
        require.resolve('./lib/empty-polyfill-module.js')
      )
    )
    return config
  },
}

module.exports = nextConfig
