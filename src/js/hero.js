/**
 * MORVAX — Hero: загрузка шрифтов → body.is-loaded
 *
 * Все анимации hero привязаны к классу body.is-loaded через CSS @keyframes.
 * Здесь мы только добавляем этот класс в нужный момент.
 */

export function initHero() {
  const FALLBACK_TIMEOUT = 2500 // ms — покажем контент даже если fonts.ready завис

  function markLoaded() {
    if (document.body.classList.contains('is-loaded')) return
    document.body.classList.add('is-loaded')
  }

  if (document.fonts?.ready) {
    // Гонка: шрифты готовы ИЛИ таймаут — кто первый
    const timer = setTimeout(markLoaded, FALLBACK_TIMEOUT)
    document.fonts.ready.then(() => {
      clearTimeout(timer)
      markLoaded()
    })
  } else {
    // Браузер не поддерживает Font Loading API
    setTimeout(markLoaded, 100)
  }
}
