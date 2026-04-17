/**
 * MORVAX — Reveal System (IntersectionObserver)
 *
 * Атрибуты разметки:
 *   [data-reveal]           — fade + translateY, срабатывает при скролле
 *   [data-reveal="left"]    — fade + translateX слева
 *   [data-reveal="right"]   — fade + translateX справа
 *   [data-reveal="scale"]   — fade + scale
 *   [data-reveal-delay="N"] — задержка N × 0.1s (1=0.1s, 2=0.2s, ...)
 *
 *   [data-reveal-stagger]   — на родителе: автостagger для дочерних элементов
 *   [data-reveal-child]     — на дочерних: получают delay = index × 0.08s
 *
 * Принципы:
 *   - Один Observer на все [data-reveal] (производительность)
 *   - Отдельный Observer для [data-reveal-stagger] контейнеров
 *   - Каждый [data-reveal-stagger] — изолированный контекст:
 *     delay считается только среди siblings внутри контейнера
 *   - Анимация одноразовая: unobserve после первого срабатывания
 *   - transition-delay устанавливается inline style, не CSS-классами
 */

const OBSERVER_OPTIONS = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px',
}

// Для stagger-контейнеров используем меньший порог:
// контейнер может быть высоким (сетка карточек), 15% = слишком поздно
const STAGGER_OBSERVER_OPTIONS = {
  threshold: 0.05,
  rootMargin: '0px 0px -30px 0px',
}

/**
 * Применяет reveal к одному элементу [data-reveal].
 * Читает data-reveal-delay и выставляет inline transition-delay.
 */
function revealElement(el) {
  const rawDelay = el.dataset.revealDelay
  if (rawDelay) {
    el.style.transitionDelay = `${Number(rawDelay) * 0.1}s`
  }
  el.classList.add('revealed')
}

/**
 * Применяет stagger к дочерним [data-reveal-child] внутри контейнера.
 * delay = index × 0.08s — считается только среди siblings.
 */
function revealStaggerChildren(container) {
  const children = container.querySelectorAll('[data-reveal-child]')
  children.forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.08}s`
    child.classList.add('revealed')
  })
}

/**
 * Инициализирует всю систему reveal.
 * Вызывается из main.js после DOMContentLoaded.
 */
export function initReveal() {

  // ------------------------------------------------------------------
  // 1. Observer для одиночных [data-reveal] элементов
  // ------------------------------------------------------------------

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      obs.unobserve(entry.target)
      revealElement(entry.target)
    })
  }, OBSERVER_OPTIONS)

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    revealObserver.observe(el)
  })

  // ------------------------------------------------------------------
  // 2. Observer для [data-reveal-stagger] контейнеров
  //    Когда контейнер входит в viewport — одновременно trigger всех детей
  //    с каскадным delay (изолированный контекст каждого контейнера)
  // ------------------------------------------------------------------

  const staggerObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      obs.unobserve(entry.target)
      revealStaggerChildren(entry.target)
    })
  }, STAGGER_OBSERVER_OPTIONS)

  document.querySelectorAll('[data-reveal-stagger]').forEach((container) => {
    staggerObserver.observe(container)
  })
}
