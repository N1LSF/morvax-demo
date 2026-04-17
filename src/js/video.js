/**
 * MORVAX — Video Utilities
 *
 * initPingPong(video)  — ping-pong loop: forward → reverse → forward …
 * initVideoMedia()     — responsive video: desktop plays video, mobile shows img
 *
 * Markup convention:
 *   <video class="js-video-media" muted playsinline preload="metadata">
 *     <source src="/media/file.mp4" type="video/mp4">
 *   </video>
 *   <img class="js-video-img" src="/media/file-mobile.jpg" alt="" aria-hidden="true">
 *
 * Both elements must share the same direct parent container.
 * CSS hides .js-video-img by default; this module shows it on mobile.
 */


/**
 * Ping-pong loop for a video element.
 *
 * Uses video.playbackRate = -1 (Chrome 45+, Safari 16+, Edge).
 * Falls back to normal forward loop if reversed playback isn't supported.
 *
 * @param {HTMLVideoElement} video
 */
export function initPingPong(video) {
  if (!video) return

  // Disable native loop — we handle looping manually
  video.loop = false

  let reversed = false
  let supported = true

  video.addEventListener('ended', () => {
    if (!reversed) {
      // ── Forward playback ended → go backwards ──
      reversed = true
      if (supported) {
        try {
          video.currentTime = video.duration
          video.playbackRate = -1
          video.play().catch(() => {
            supported = false
            fallbackLoop(video)
          })
        } catch {
          supported = false
          fallbackLoop(video)
        }
      } else {
        fallbackLoop(video)
      }
    } else {
      // ── Backward playback ended → go forwards ──
      reversed = false
      video.playbackRate = 1
      video.currentTime = 0
      video.play().catch(() => {})
    }
  })

  // Guard: some browsers don't fire 'ended' when reversed hits 0.
  // timeupdate catches it.
  video.addEventListener('timeupdate', () => {
    if (reversed && video.currentTime <= 0.08) {
      reversed = false
      video.playbackRate = 1
      video.currentTime = 0
      video.play().catch(() => {})
    }
  })
}

function fallbackLoop(video) {
  video.loop = true
  video.playbackRate = 1
  video.currentTime = 0
  video.play().catch(() => {})
}


/**
 * Responsive video initialisation.
 *
 * Desktop (≥ 768px):
 *   - Hides the companion .js-video-img
 *   - Starts ping-pong playback on the video
 *
 * Mobile (< 768px):
 *   - Removes <source src> so the browser never downloads the video file
 *   - Calls video.load() to reset any buffering already started
 *   - Shows the companion .js-video-img
 *
 * Re-evaluated on resize so orientation changes work correctly.
 */
export function initVideoMedia() {
  const MQ = window.matchMedia('(max-width: 767px)')

  function apply() {
    const isMobile = MQ.matches

    document.querySelectorAll('.js-video-media').forEach(video => {
      const img = video.parentElement?.querySelector('.js-video-img')

      if (isMobile) {
        // ── Mobile: kill the video, show the image ──
        // Strip src so the browser stops/never starts downloading
        video.querySelectorAll('source').forEach(s => {
          if (!s.dataset.src) s.dataset.src = s.src   // stash for later
          s.removeAttribute('src')
        })
        video.load()
        video.style.display = 'none'
        if (img) {
          img.style.display = 'block'
        }
      } else {
        // ── Desktop: restore src, play video, hide image ──
        if (img) img.style.display = 'none'
        video.style.display = ''

        // Restore source srcs if they were stripped
        let needsLoad = false
        video.querySelectorAll('source').forEach(s => {
          if (!s.src && s.dataset.src) {
            s.src = s.dataset.src
            needsLoad = true
          }
        })

        // Only init ping-pong once (guard with data attribute)
        if (!video.dataset.pingpong) {
          video.dataset.pingpong = '1'
          initPingPong(video)
        }

        if (needsLoad) video.load()

        video.play().catch(() => {
          // Autoplay blocked → try on first user interaction
          document.addEventListener('pointerdown', () => video.play().catch(() => {}), { once: true })
        })
      }
    })
  }

  apply()

  // Re-apply when crossing the breakpoint (e.g. device rotation)
  MQ.addEventListener('change', apply)
}
