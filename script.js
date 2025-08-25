/* ============================================
   Portfolio One-Page — Interactions (Vanilla JS)
   1) Navbar burger (mobile)
   2) Smooth scroll between sections
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const MOBILE_BREAKPOINT = 768 // px — au-delà, on considère “desktop”

  /* --------------------------------------------
   * 1) NAVBAR BURGER (création + comportement)
   * ------------------------------------------ */
  const header = document.querySelector('header')
  const nav = header?.querySelector('nav')

  if (nav) {
    // 1.a — Regrouper tous les liens dans un conteneur dédié
    const links = Array.from(nav.querySelectorAll('a'))
    const linksWrap = document.createElement('div')
    linksWrap.className = 'nav-links'
    linksWrap.setAttribute('role', 'navigation')
    linksWrap.setAttribute('aria-label', 'Liens du site')

    links.forEach((a) => linksWrap.appendChild(a))
    nav.appendChild(linksWrap)

    // 1.b — Créer le bouton burger
    const burger = document.createElement('button')
    burger.type = 'button'
    burger.className = 'nav-toggle'
    burger.setAttribute('aria-label', 'Ouvrir le menu')
    burger.setAttribute('aria-expanded', 'false')
    burger.setAttribute('aria-controls', 'nav-links')

    // Id pour lier aria-controls
    const linksId = 'nav-links'
    linksWrap.id = linksId
    burger.setAttribute('aria-controls', linksId)

    // Icône burger (3 barres)
    burger.innerHTML = `
      <span class="sr-only">Menu</span>
      <span aria-hidden="true" class="line"></span>
      <span aria-hidden="true" class="line"></span>
      <span aria-hidden="true" class="line"></span>
    `

    // Insérer le bouton au début de la nav
    nav.insertBefore(burger, nav.firstChild)

    // 1.c — Styles minimum en ligne (pour fonctionner sans CSS supplémentaire)
    Object.assign(burger.style, {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      width: '44px',
      height: '44px',
      border: 'none',
      cursor: 'pointer',
      borderRadius: '10px',
      background: 'rgba(255,255,255,0.06)',
    })

    burger.querySelectorAll('.line').forEach((el) => {
      Object.assign(el.style, {
        display: 'block',
        width: '22px',
        height: '2px',
        background: 'currentColor',
        transition: 'transform .2s ease, opacity .2s ease',
      })
    })

    // Conteneur des liens — masqué par défaut en mobile
    const setMobileState = () => {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        if (!burger.isConnected) nav.insertBefore(burger, nav.firstChild)
        burger.style.display = 'inline-flex'
        linksWrap.style.display = 'none'
        linksWrap.style.flexDirection = 'column'
        linksWrap.style.padding = '8px 0'
        linksWrap.style.gap = '8px'
      } else {
        burger.style.display = 'none'
        linksWrap.style.display = 'flex'
        linksWrap.style.flexDirection = 'row'
        linksWrap.style.gap = '12px'
      }
    }
    setMobileState()

    window.addEventListener('resize', () => {
      // Si on redimensionne, fermer le menu et réinitialiser
      burger.setAttribute('aria-expanded', 'false')
      nav.classList.remove('is-open')
      setMobileState()
    })

    // 1.d — Toggle ouverture/fermeture
    const toggleMenu = () => {
      const open = burger.getAttribute('aria-expanded') === 'true'
      const willOpen = !open

      burger.setAttribute('aria-expanded', String(willOpen))
      nav.classList.toggle('is-open', willOpen)

      if (window.innerWidth < MOBILE_BREAKPOINT) {
        linksWrap.style.display = willOpen ? 'flex' : 'none'
      }

      // Animation simple des barres (X / burger)
      const [l1, l2, l3] = burger.querySelectorAll('.line')
      if (willOpen) {
        l1.style.transform = 'translateY(6px) rotate(45deg)'
        l2.style.opacity = '0'
        l3.style.transform = 'translateY(-6px) rotate(-45deg)'
      } else {
        l1.style.transform = ''
        l2.style.opacity = '1'
        l3.style.transform = ''
      }
    }

    burger.addEventListener('click', toggleMenu)

    // 1.e — Fermer avec ESC en mobile
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        burger.getAttribute('aria-expanded') === 'true'
      ) {
        toggleMenu()
        burger.focus()
      }
    })

    // 1.f — Fermer le menu après clic sur un lien (en mobile)
    linksWrap.addEventListener('click', (e) => {
      const target = e.target
      if (
        target instanceof HTMLElement &&
        target.tagName === 'A' &&
        window.innerWidth < MOBILE_BREAKPOINT
      ) {
        if (burger.getAttribute('aria-expanded') === 'true') toggleMenu()
      }
    })
  }

  /* ------------------------------------------------
   * 2) SMOOTH SCROLL pour les ancres de la navbar
   * ---------------------------------------------- */
  const smoothScroll = (anchor) => {
    const id = anchor.getAttribute('href')
    if (!id || !id.startsWith('#')) return

    const target = document.querySelector(id)
    if (!target) return

    // Empêcher la navigation instantanée
    event?.preventDefault?.()

    // Calcul d’un offset optionnel si header sticky
    const headerEl = document.querySelector('header')
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0

    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - (headerHeight + 8)
    )

    window.scrollTo({
      top,
      left: 0,
      behavior: 'smooth',
    })

    // Gérer le focus pour l’accessibilité
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    setTimeout(() => target.focus({ preventScroll: true }), 500)
  }

  // Appliquer aux liens internes
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault()
      smoothScroll(a)
      // Mettre à jour aria-current
      document
        .querySelectorAll('header nav a[aria-current]')
        .forEach((el) => el.removeAttribute('aria-current'))
      a.setAttribute('aria-current', 'page')
      // Mettre à jour l’URL (optionnel, sans rechargement)
      if (history.pushState) history.pushState(null, '', a.getAttribute('href'))
    })
  })
})
