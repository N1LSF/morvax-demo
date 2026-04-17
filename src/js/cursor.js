/**
 * MORVAX — Custom Cursor
 *
 * Dot: следует за мышью напрямую (через CSS transform)
 * Ring: инерционное следование через requestAnimationFrame + lerp
 *
 * Активируется только на устройствах с hover (matchMedia pointer: fine).
 * На тач-девайсах полностью отключается.
 */

export function initCursor() {
  /* Проверяем поддержку: только fine pointer (мышь/трекпад), не тач */
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const dot  = document.querySelector('.cursor-dot')
  const ring = document.querySelector('.cursor-ring')

  if (!dot || !ring) return

  document.body.classList.add('has-custom-cursor')

  /* --------------------------------------------------------------------------
     Позиция мыши (raw — без lerp)
     ---------------------------------------------------------------------- */
  let mouseX = window.innerWidth  / 2
  let mouseY = window.innerHeight / 2

  /* Позиция кольца (с lerp — инерция) */
  let ringX = mouseX
  let ringY = mouseY

  /* Скорость lerp: 0.12 = мягко, 0.2 = быстрее */
  const LERP = 0.12

  let rafId = null
  let isFirstMove = false

  /* --------------------------------------------------------------------------
     Обновление позиции dot (прямое, без lerp)
     ---------------------------------------------------------------------- */

  function moveDot(x, y) {
    dot.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`
  }

  /* --------------------------------------------------------------------------
     RAF-цикл для ring с lerp
     ---------------------------------------------------------------------- */

  function animateRing() {
    /* Линейная интерполяция */
    ringX += (mouseX - ringX) * LERP
    ringY += (mouseY - ringY) * LERP

    ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`

    rafId = requestAnimationFrame(animateRing)
  }

  /* --------------------------------------------------------------------------
     Events
     ---------------------------------------------------------------------- */

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY

    moveDot(mouseX, mouseY)

    /* Первое движение — показываем курсоры */
    if (!isFirstMove) {
      isFirstMove = true
      ringX = mouseX
      ringY = mouseY
      document.body.classList.add('cursor-ready')
      animateRing()
    }
  })

  /* Покидаем окно */
  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-ready')
  })

  document.addEventListener('mouseenter', () => {
    if (isFirstMove) document.body.classList.add('cursor-ready')
  })

  /* Клик */
  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-clicking')
  })

  document.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-clicking')
  })

  /* Hover на интерактивных элементах */
  const HOVER_SELECTORS = 'a, button, [role="button"], [data-booking-trigger], label, .pricing__zone-tab, .pricing__club, .accordion__trigger'
  const TEXT_SELECTORS  = 'input, textarea, [contenteditable]'

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(HOVER_SELECTORS)) {
      document.body.classList.add('cursor-hover')
    } else if (e.target.closest(TEXT_SELECTORS)) {
      document.body.classList.add('cursor-text')
    }
  })

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(HOVER_SELECTORS)) {
      document.body.classList.remove('cursor-hover')
    } else if (e.target.closest(TEXT_SELECTORS)) {
      document.body.classList.remove('cursor-text')
    }
  })

  /* Очистка при размонтировании (на случай HMR) */
  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    document.body.classList.remove('has-custom-cursor', 'cursor-ready')
  }
}
