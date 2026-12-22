(() => {
  const root = document.documentElement

  const syncThemeButtons = () => {
    const isLight = root.getAttribute('data-theme-mode') === 'light'
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      const icon = button.querySelector('span')
      if (icon) icon.textContent = isLight ? '☾' : '☀'
      button.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme')
      button.setAttribute('aria-pressed', String(isLight))
    })
  }
  syncThemeButtons()

  document.querySelectorAll('[data-wiki-shell]').forEach((shell) => {
    const themeButton = shell.querySelector('[data-theme-toggle]')
    const menuButton = shell.querySelector('[data-menu-toggle]')
    const navigation = shell.querySelector('[data-site-navigation]')
    const navGroups = [...shell.querySelectorAll('[data-nav-group]')]

    const closeNavGroups = (except) => {
      navGroups.forEach((group) => {
        if (group === except) return
        group.classList.remove('open')
        group.querySelector('[data-nav-toggle]')?.setAttribute('aria-expanded', 'false')
      })
    }

    themeButton?.addEventListener('click', () => {
      const next = root.getAttribute('data-theme-mode') === 'light' ? 'dark' : 'light'
      root.setAttribute('data-theme-mode', next)
      try { localStorage.setItem('wiki-theme', next) } catch {}
      syncThemeButtons()
    })

    menuButton?.addEventListener('click', () => {
      const open = navigation?.classList.toggle('open') ?? false
      menuButton.setAttribute('aria-expanded', String(open))
      if (!open) closeNavGroups()
    })

    navGroups.forEach((group) => {
      const toggle = group.querySelector('[data-nav-toggle]')
      toggle?.addEventListener('click', (event) => {
        event.stopPropagation()
        const willOpen = !group.classList.contains('open')
        closeNavGroups(group)
        group.classList.toggle('open', willOpen)
        toggle.setAttribute('aria-expanded', String(willOpen))
      })
    })

    navigation?.addEventListener('click', (event) => {
      if (!(event.target instanceof HTMLAnchorElement)) return
      navigation.classList.remove('open')
      menuButton?.setAttribute('aria-expanded', 'false')
      closeNavGroups()
    })

    document.addEventListener('click', (event) => {
      if (event.target instanceof Node && !navigation?.contains(event.target)) closeNavGroups()
    })

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNavGroups()
    })
  })

  // One-click copy for redeem codes
  document.querySelectorAll('[data-copy-code]').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.getAttribute('data-copy-code') || ''
      if (!code) return
      const original = button.textContent || 'Copy'
      const copied = button.getAttribute('data-copied-label') || 'Copied'
      try {
        await navigator.clipboard.writeText(code)
      } catch {
        const area = document.createElement('textarea')
        area.value = code
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        area.remove()
      }
      button.textContent = copied
      button.classList.add('is-copied')
      window.setTimeout(() => {
        button.textContent = original
        button.classList.remove('is-copied')
      }, 1600)
    })
  })

  // Lightweight client-side table filtering
  document.querySelectorAll('[data-filterable-table]').forEach((wrap) => {
    const input = wrap.querySelector('[data-table-filter]')
    const rows = [...wrap.querySelectorAll('tbody tr')]
    if (!input || !rows.length) return
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase()
      rows.forEach((row) => {
        const text = (row.textContent || '').toLowerCase()
        row.hidden = Boolean(query && !text.includes(query))
      })
    })
  })

  // Seamless infinite marquee loop cloned client-side so static HTML stays deduplicated for SEO
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-marquee-track]').forEach((track) => {
      if (track.getAttribute('data-marquee-ready') === 'true') return
      const items = [...track.children]
      if (items.length < 3) return
      const frag = document.createDocumentFragment()
      items.forEach((item) => {
        const clone = item.cloneNode(true)
        if (clone instanceof HTMLElement) {
          clone.setAttribute('aria-hidden', 'true')
          clone.setAttribute('tabindex', '-1')
        }
        frag.appendChild(clone)
      })
      track.appendChild(frag)
      track.setAttribute('data-marquee-ready', 'true')
    })
  }

  // Click-to-load deferred YouTube embeds
  document.querySelectorAll('[data-youtube-embed]').forEach((stage) => {
    const trigger = stage.querySelector('[data-youtube-trigger]')
    if (!trigger) return
    trigger.addEventListener('click', () => {
      const videoId = (stage.getAttribute('data-youtube-id') || '').replace(/[^A-Za-z0-9_-]/g, '')
      if (!videoId) return
      const title = stage.getAttribute('data-youtube-title') || 'Gameplay video'
      const iframe = document.createElement('iframe')
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
      iframe.title = title
      iframe.loading = 'eager'
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
      iframe.allowFullscreen = true
      stage.replaceChildren(iframe)
    }, { once: true })
  })

  document.querySelectorAll('[data-ad-slot]').forEach((slot) => {
    const creative = slot.querySelector('.ad-slot__creative')
    if (!creative) return

    const checkFit = () => {
      const { clientWidth, clientHeight, scrollWidth, scrollHeight } = creative
      if (!clientWidth) return
      const slotBounds = slot.getBoundingClientRect()
      const outsideViewport = slotBounds.left < -1 || slotBounds.right > document.documentElement.clientWidth + 1
      const oversized = scrollWidth > clientWidth + 1 || scrollHeight > clientHeight + 1
      slot.toggleAttribute('data-ad-overflow', outsideViewport || oversized)
    }

    const resize = new ResizeObserver(checkFit)
    resize.observe(creative)
    new MutationObserver(checkFit).observe(creative, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class', 'width', 'height'],
    })
    slot.addEventListener('load', checkFit, true)
    window.addEventListener('resize', checkFit)
    checkFit()
  })
})()
