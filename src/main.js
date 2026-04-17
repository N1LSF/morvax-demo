/**
 * MORVAX — Entry Point (Vite)
 */

// Стили
import './styles/tokens.css'
import './styles/reset.css'
import './styles/cursor.css'
import './styles/typography.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/animations.css'

// Стили секций
import './styles/sections/header.css'
import './styles/sections/booking-modal.css'
import './styles/sections/hero.css'
import './styles/sections/pricing.css'
import './styles/sections/atmosphere.css'
import './styles/sections/promos.css'
import './styles/sections/locations.css'
import './styles/sections/reviews.css'
import './styles/sections/faq.css'
import './styles/sections/footer.css'

// JS
import { initDotsBg }       from './js/dots-bg.js'
import { initReveal }       from './js/reveal.js'
import { initAccordion, initFaq } from './js/main.js'
import { initHeader }       from './js/header.js'
import { initBookingModal } from './js/booking-modal.js'
import { initHero }         from './js/hero.js'
import { initPricing }      from './js/pricing.js'
import { initCursor }       from './js/cursor.js'
import { initCountUp }      from './js/countup.js'
import { initVideoMedia }   from './js/video.js'

// initHero запускается немедленно (не ждёт DOMContentLoaded),
// чтобы body.is-loaded добавился как можно раньше
initHero()

// Dot grid запускается сразу: canvas добавляется в DOM немедленно
initDotsBg()

// Кастомный курсор — до DOMContentLoaded, нужны только DOM-элементы из <body>
document.addEventListener('DOMContentLoaded', () => {
  initCursor()
  initVideoMedia()

  // Скролл-прогресс бар
  const progressBar = document.getElementById('scroll-progress')
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop    = document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress     = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0
      progressBar.style.width = `${progress}%`
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
  }

  const { closeMenu } = initHeader()
  initBookingModal({ closeMenu })
  initPricing()
  initReveal()
  initAccordion()
  initFaq()
  initCountUp()
})
