/**
 * MORVAX — Dot grid background with parallax + twinkling orange accents.
 *
 * Сетка нарисована в "мировых" координатах. При скролле вниз точки
 * уходят наверх медленнее контента — классический эффект параллакса.
 */

export function initDotsBg() {
  const SPACING      = 28    // шаг сетки, px
  const RADIUS       = 1     // радиус точки, px
  const BASE_ALPHA   = 0.08  // непрозрачность обычных точек
  const TWINKLE_RATE = 0.04  // доля мерцающих точек (4%)
  // Скорость параллакса: 0 = фон стоит на месте,
  // 1 = фон движется вместе со страницей (нет параллакса).
  // 0.35 — фон едет вверх, но в ~3× медленнее контента.
  const PARALLAX     = 0.35
  const ACCENT = { r: 212, g: 113, b: 74 }  // #D4714A

  // ── Canvas ──────────────────────────────────────────────────────────────

  const canvas = document.createElement('canvas')
  Object.assign(canvas.style, {
    position:      'fixed',
    inset:         '0',
    zIndex:        '-1',
    pointerEvents: 'none',
    userSelect:    'none',
  })
  document.body.prepend(canvas)

  const ctx = canvas.getContext('2d')

  let allDots     = []
  let twinkleDots = []
  let W = 0, H = 0
  let scrollY = 0

  window.addEventListener('scroll', () => { scrollY = window.scrollY }, { passive: true })

  // ── Построение сетки ────────────────────────────────────────────────────
  // Точки генерируются для всего диапазона параллакса:
  // вьюпорт (H) + максимальный сдвиг (scrollHeight * PARALLAX).

  function buildGrid() {
    W = canvas.width  = window.innerWidth
    H = canvas.height = window.innerHeight

    const pageH = Math.max(document.body.scrollHeight, H)
    const drawH = H + pageH * PARALLAX   // полная высота точечного поля

    const cols = Math.ceil(W     / SPACING) + 1
    const rows = Math.ceil(drawH / SPACING) + 2

    allDots     = []
    twinkleDots = []

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * SPACING
        const y = r * SPACING
        allDots.push({ x, y })

        if (Math.random() < TWINKLE_RATE) {
          twinkleDots.push({
            x, y,
            phase: Math.random() * Math.PI * 2,
            // период: 6–18 секунд
            speed: (Math.PI * 2) / ((6 + Math.random() * 12) * 1000),
          })
        }
      }
    }
  }

  // ── Рендер ──────────────────────────────────────────────────────────────

  function render(timestamp) {
    ctx.clearRect(0, 0, W, H)

    // Сдвиг накапливается по мере скролла — без модуля.
    const offset = scrollY * PARALLAX

    // Отсечение: рисуем только точки, видимые в текущем окне.
    const minY = offset - SPACING
    const maxY = offset + H + SPACING

    ctx.save()
    ctx.translate(0, -offset)

    // Pass 1: все статичные точки одним батчем
    ctx.fillStyle = `rgba(255,255,255,${BASE_ALPHA})`
    ctx.beginPath()
    for (const { x, y } of allDots) {
      if (y < minY || y > maxY) continue
      ctx.moveTo(x + RADIUS, y)
      ctx.arc(x, y, RADIUS, 0, Math.PI * 2)
    }
    ctx.fill()

    // Pass 2: мерцающие точки поверх
    for (const dot of twinkleDots) {
      if (dot.y < minY || dot.y > maxY) continue

      const t = (Math.sin(dot.phase + timestamp * dot.speed) + 1) / 2
      if (t < 0.02) continue

      const r = Math.round(255 + (ACCENT.r - 255) * t)
      const g = Math.round(255 + (ACCENT.g - 255) * t)
      const b = Math.round(255 + (ACCENT.b - 255) * t)
      const a = BASE_ALPHA + (0.85 - BASE_ALPHA) * t

      ctx.fillStyle = `rgba(${r},${g},${b},${a})`
      ctx.beginPath()
      ctx.arc(dot.x, dot.y, RADIUS, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
    requestAnimationFrame(render)
  }

  // ── Статичный рендер (prefers-reduced-motion) ────────────────────────────

  function drawStatic() {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = `rgba(255,255,255,${BASE_ALPHA})`
    ctx.beginPath()
    for (const { x, y } of allDots) {
      if (y > H + SPACING) continue
      ctx.moveTo(x + RADIUS, y)
      ctx.arc(x, y, RADIUS, 0, Math.PI * 2)
    }
    ctx.fill()
  }

  // ── Запуск ───────────────────────────────────────────────────────────────

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  buildGrid()
  // Перестраиваем после полной загрузки — тогда scrollHeight финальный
  window.addEventListener('load', buildGrid, { once: true })

  window.addEventListener('resize', () => {
    buildGrid()
    if (prefersReduced) drawStatic()
  }, { passive: true })

  if (prefersReduced) {
    drawStatic()
  } else {
    requestAnimationFrame(render)
  }
}
