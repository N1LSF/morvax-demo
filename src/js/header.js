/**
 * MORVAX — Header
 *
 * Возвращает { closeMenu } для координации с booking-modal.js
 */

export function initHeader() {
  const header    = document.getElementById('header')
  const burger    = header.querySelector('.header__burger')
  const mobileMenu = document.getElementById('mobile-menu')
  const bottomBar  = document.getElementById('bottom-bar')
  const allNavLinks = document.querySelectorAll('[data-nav]')

  // -------------------------------------------------------------------------
  // 1. Scroll detection (RAF throttle)
  // -------------------------------------------------------------------------

  let ticking = false

  function onScroll() {
    header.classList.toggle('header--scrolled', window.scrollY > 50)
    ticking = false
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll)
      ticking = true
    }
  }, { passive: true })

  // Запустить сразу при инициализации
  onScroll()


  // -------------------------------------------------------------------------
  // 2. Active nav link (IntersectionObserver)
  //    Следит за секциями, на которые ведут [data-nav] ссылки.
  //    Побеждает секция с наибольшим intersectionRatio.
  // -------------------------------------------------------------------------

  const trackedIds = ['pricing', 'locations', 'promos', 'faq']
  const ratioMap   = new Map(trackedIds.map(id => [id, 0]))

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, intersectionRatio }) => {
      ratioMap.set(target.id, intersectionRatio)
    })

    let activeId  = null
    let maxRatio  = 0
    ratioMap.forEach((ratio, id) => {
      if (ratio > maxRatio) {
        maxRatio = ratio
        activeId = id
      }
    })

    allNavLinks.forEach(link => {
      const href = link.getAttribute('href')
      link.classList.toggle('is-active', maxRatio > 0 && href === `#${activeId}`)
    })
  }, {
    threshold: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1.0],
    rootMargin: '-64px 0px 0px 0px',
  })

  trackedIds.forEach(id => {
    const section = document.getElementById(id)
    if (section) navObserver.observe(section)
  })


  // -------------------------------------------------------------------------
  // 3. Mobile menu: open / close
  // -------------------------------------------------------------------------

  function openMenu() {
    burger.classList.add('is-open')
    burger.setAttribute('aria-expanded', 'true')
    mobileMenu.classList.add('is-open')
    mobileMenu.setAttribute('aria-hidden', 'false')
    document.body.classList.add('overflow-hidden')
  }

  function closeMenu() {
    burger.classList.remove('is-open')
    burger.setAttribute('aria-expanded', 'false')
    mobileMenu.classList.remove('is-open')
    mobileMenu.setAttribute('aria-hidden', 'true')
    document.body.classList.remove('overflow-hidden')
  }

  burger.addEventListener('click', () => {
    mobileMenu.classList.contains('is-open') ? closeMenu() : openMenu()
  })

  // Закрыть по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) closeMenu()
  })


  // -------------------------------------------------------------------------
  // 4. Smooth scroll для всех [data-nav]
  // -------------------------------------------------------------------------

  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href')
      const target = document.querySelector(href)
      if (!target) return
      e.preventDefault()
      if (mobileMenu.classList.contains('is-open')) closeMenu()
      target.scrollIntoView({ behavior: 'smooth' })
    })
  })


  // -------------------------------------------------------------------------
  // 5. Bottom bar — показывать когда #hero уходит из вьюпорта
  // -------------------------------------------------------------------------

  if (bottomBar) {
    bottomBar.removeAttribute('hidden')

    const hero = document.getElementById('hero')
    if (hero) {
      const heroObserver = new IntersectionObserver((entries) => {
        const heroVisible = entries[0].isIntersecting
        bottomBar.classList.toggle('is-visible', !heroVisible)
      }, { threshold: 0.1 })

      heroObserver.observe(hero)
    }
  }


  // Возвращаем closeMenu для использования в booking-modal.js
  return { closeMenu }
}
