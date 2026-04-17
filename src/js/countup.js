/**
 * MORVAX — CountUp Animation
 *
 * Анимирует числа от 0 до target за duration мс.
 * Использует easeOutExpo для натурального замедления.
 * Запускается один раз — при reveal (IntersectionObserver через reveal.js)
 * или вызывается напрямую из initAtmosphere().
 *
 * Разметка:
 *   <span class="atm-stat__number" data-count="27">27</span>
 *
 * JS вызывает:  animateCount(el, { duration: 1500 })
 */

/**
 * easeOutExpo — быстрый старт, плавное торможение.
 * @param {number} t — прогресс [0, 1]
 * @returns {number}
 */
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

/**
 * Анимирует одно число.
 * @param {HTMLElement} el      — элемент с data-count
 * @param {object}      options
 * @param {number}      options.duration — мс (default 1500)
 * @param {string}      options.suffix   — добавляется после числа (default '')
 */
export function animateCount(el, { duration = 1500, suffix = '' } = {}) {
  const target = parseInt(el.dataset.count, 10)
  if (isNaN(target)) return

  /* Если уже анимировался — пропускаем */
  if (el.dataset.counted) return
  el.dataset.counted = '1'

  const start = performance.now()

  function tick(now) {
    const elapsed  = now - start
    const progress = Math.min(elapsed / duration, 1)
    const eased    = easeOutExpo(progress)
    const current  = Math.round(eased * target)

    el.textContent = current + suffix

    if (progress < 1) {
      requestAnimationFrame(tick)
    } else {
      el.textContent = target + suffix
    }
  }

  requestAnimationFrame(tick)
}

/**
 * Находит все [data-count] внутри контейнера и запускает анимацию.
 * @param {HTMLElement|Document} container
 */
export function animateCountAll(container = document) {
  container.querySelectorAll('[data-count]').forEach(el => {
    animateCount(el)
  })
}

/**
 * Регистрирует IntersectionObserver на [data-count] элементы.
 * Вызывается один раз после DOMContentLoaded.
 * Совместим с reveal.js — не дублирует логику.
 */
export function initCountUp() {
  const els = document.querySelectorAll('[data-count]')
  if (!els.length) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.5 }
  )

  els.forEach(el => observer.observe(el))
}
