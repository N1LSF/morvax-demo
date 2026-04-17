/**
 * MORVAX — Booking Modal
 *
 * Использует event delegation на document — подхватывает
 * [data-booking-trigger] кнопки, добавленные динамически (pricing карточки).
 *
 * @param {Object}   deps
 * @param {Function} deps.closeMenu — закрыть мобильное меню перед открытием
 */

export function initBookingModal({ closeMenu } = {}) {
  const modal      = document.getElementById('booking-modal')
  const backdrop   = modal.querySelector('.booking-modal__backdrop')
  const mobileMenu = document.getElementById('mobile-menu')

  // -------------------------------------------------------------------------
  // Open / Close
  // -------------------------------------------------------------------------

  function openModal() {
    if (mobileMenu && mobileMenu.classList.contains('is-open') && closeMenu) {
      closeMenu()
    }

    modal.classList.add('is-open')
    modal.setAttribute('aria-hidden', 'false')
    document.body.classList.add('overflow-hidden')

    const firstOption = modal.querySelector('.booking-modal__option')
    if (firstOption) firstOption.focus()
  }

  function closeModal() {
    modal.classList.remove('is-open')
    modal.setAttribute('aria-hidden', 'true')
    document.body.classList.remove('overflow-hidden')
  }

  // -------------------------------------------------------------------------
  // Triggers: делегирование — срабатывает на ЛЮБОЙ [data-booking-trigger],
  // в том числе динамически созданный (напр. кнопка в pricing-карточке)
  // -------------------------------------------------------------------------

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-booking-trigger]')) openModal()
  })

  // -------------------------------------------------------------------------
  // Закрытие: backdrop + Escape
  // -------------------------------------------------------------------------

  backdrop.addEventListener('click', closeModal)

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal()
  })
}
