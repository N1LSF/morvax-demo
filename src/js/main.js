/**
 * MORVAX — JS Utilities
 * Вспомогательные функции, не связанные с конкретными секциями.
 */


/**
 * Аккордеон (FAQ и любые другие).
 * Ищет все .accordion__trigger на странице.
 */
export function initAccordion() {
  const triggers = document.querySelectorAll('.accordion__trigger')

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion__item')
      const isOpen = item.classList.contains('is-open')

      // Закрываем все открытые внутри того же списка
      const list = item.closest('[data-accordion]')
      if (list) {
        list.querySelectorAll('.accordion__item.is-open').forEach((openItem) => {
          if (openItem !== item) openItem.classList.remove('is-open')
        })
      }

      item.classList.toggle('is-open', !isOpen)
    })
  })
}


/**
 * FAQ аккордеон.
 * Разметка: div.faq-item > button.faq-trigger + div.faq-content
 * Только один элемент открыт одновременно внутри одного списка.
 */
export function initFaq() {
  const lists = document.querySelectorAll('[data-faq]')

  lists.forEach((list) => {
    const items = list.querySelectorAll('.faq-item')

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger')
      if (!trigger) return

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open')

        /* Закрываем все открытые в этом списке */
        items.forEach(i => i.classList.remove('is-open'))

        /* Если был закрыт — открываем */
        if (!isOpen) {
          item.classList.add('is-open')
        }
      })
    })
  })
}


/**
 * Плавная прокрутка к якорям.
 */
export function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })
}


/**
 * Sticky-header: добавляет класс .is-scrolled когда страница прокручена.
 */
export function initStickyHeader(headerSelector = '.site-header') {
  const header = document.querySelector(headerSelector)
  if (!header) return

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40)
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}
