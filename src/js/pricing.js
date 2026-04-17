/**
 * MORVAX — Pricing (Phase-based morph flow)
 *
 * Phase 1 — Club selection:
 *   Two square video cards. Click one → FLIP morph into Phase 2.
 *
 * Phase 2 — Zone detail:
 *   Left: zone image (crossfade on zone switch).
 *   Right: vertical zone menu + day toggle + price table + specs.
 *
 * Back button → reverse morph back to Phase 1.
 */

import { PRICING_DATA } from './pricing-data.js'

/* --------------------------------------------------------------------------
   Lucide SVG icons (inline strings)
   -------------------------------------------------------------------------- */

const ICONS = {
  moon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,

  chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,

  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,

  monitor: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,

  cpu: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`,

  memoryStick: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 19v-3M10 19v-3M14 19v-3M18 19v-3M8 11V9M16 11V9M12 11V9M2 15h20M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7z"/></svg>`,

  armchair: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5H7V11a2 2 0 0 0-4 0z"/><path d="M5 18v2M19 18v2"/></svg>`,

  keyboard: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.001M10 8h.001M14 8h.001M18 8h.001M8 12h.001M12 12h.001M16 12h.001M7 16h10"/></svg>`,

  mouse: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="7"/><path d="M12 6v4"/></svg>`,

  headphones: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
}

const SPEC_MAP = [
  { key: 'gpu',      icon: 'cpu',         label: 'GPU' },
  { key: 'cpu',      icon: 'cpu',         label: 'CPU' },
  { key: 'ram',      icon: 'memoryStick', label: 'RAM' },
  { key: 'monitor',  icon: 'monitor',     label: 'Монитор' },
  { key: 'chair',    icon: 'armchair',    label: 'Кресло' },
  { key: 'keyboard', icon: 'keyboard',    label: 'Клавиатура' },
  { key: 'mouse',    icon: 'mouse',       label: 'Мышь' },
  { key: 'headset',  icon: 'headphones',  label: 'Наушники' },
]

/* --------------------------------------------------------------------------
   State
   -------------------------------------------------------------------------- */

const state = {
  phase: 'select',    // 'select' | 'detail'
  club:  null,        // 'murino' | 'obvodniy'
  zone:  null,        // zone key string
  day:   'weekday',   // 'weekday' | 'weekend'
}

let DOM = {}

/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */

export function initPricing() {
  DOM = {
    stage:          document.getElementById('pricing-stage'),
    phaseSelect:    document.getElementById('pricing-phase-select'),
    phaseDetail:    document.getElementById('pricing-phase-detail'),
    clubCards:      document.querySelectorAll('.pricing__club-card'),
    backBtn:        document.getElementById('pricing-back'),
    mediaPanel:     document.getElementById('pricing-media-panel'),
    menuPanel:      document.getElementById('pricing-menu-panel'),
    zoneVisual:     document.getElementById('pricing-zone-visual-inner'),
    mediaBadge:     document.getElementById('pricing-media-badge'),
    zoneMenu:       document.getElementById('pricing-zone-menu'),
    dayBtns:        document.querySelectorAll('.pricing__day-btn'),
    dayIndicator:   document.querySelector('.pricing__day-indicator'),
    priceTable:     document.getElementById('pricing-price-table'),
    specsPanel:     document.getElementById('pricing-specs-panel'),
  }

  if (!DOM.stage) return

  // Start in select phase
  DOM.phaseSelect.classList.add('is-active')
  DOM.phaseDetail.setAttribute('aria-hidden', 'true')

  bindClubCards()
  bindBackBtn()
  bindDayToggle()
}

/* --------------------------------------------------------------------------
   Phase 1 → Phase 2: club card click
   -------------------------------------------------------------------------- */

function bindClubCards() {
  DOM.clubCards.forEach(card => {
    card.addEventListener('click', () => selectClub(card))
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        selectClub(card)
      }
    })
  })
}

function selectClub(card) {
  if (state.phase !== 'select') return

  const club = card.dataset.club
  state.club = club
  state.phase = 'transitioning'

  // Pick first zone for this club
  const zones = Object.keys(PRICING_DATA[club].zones)
  state.zone = zones[0]

  // ── Step 1: Fade out the OTHER card ──
  DOM.clubCards.forEach(c => {
    if (c !== card) {
      c.style.transition = 'opacity 0.28s ease, transform 0.28s ease'
      c.style.opacity = '0'
      c.style.transform = 'scale(0.93)'
      c.style.pointerEvents = 'none'
    }
  })

  // ── Step 2: Record the clicked card's bounding rect ──
  // Use a small delay so the other card's fade starts first
  setTimeout(() => {
    const cardRect = card.getBoundingClientRect()

    // ── Step 3: Populate detail content before showing ──
    populateMediaBadge()
    renderZoneMenu()
    renderPriceTable()
    renderSpecsPanel()

    // ── Step 4: Switch to detail phase (hidden, for measurement) ──
    DOM.phaseSelect.classList.remove('is-active')
    DOM.phaseDetail.classList.add('is-active')
    DOM.phaseDetail.removeAttribute('aria-hidden')

    // Hide menu panel initially (will slide in later)
    DOM.menuPanel.style.opacity = '0'
    DOM.menuPanel.style.transform = 'translateX(32px)'
    DOM.menuPanel.style.transition = 'none'

    // ── Step 5: FLIP the media panel ──
    // Measure media panel's new (final) position
    const mediaRect = DOM.mediaPanel.getBoundingClientRect()

    // Calculate transform from final → initial (card position)
    const scaleX = cardRect.width  / mediaRect.width
    const scaleY = cardRect.height / mediaRect.height
    const tx = (cardRect.left + cardRect.width  / 2) - (mediaRect.left + mediaRect.width  / 2)
    const ty = (cardRect.top  + cardRect.height / 2) - (mediaRect.top  + mediaRect.height / 2)

    // Snap to card position instantly
    DOM.mediaPanel.style.transition  = 'none'
    DOM.mediaPanel.style.transformOrigin = 'center center'
    DOM.mediaPanel.style.transform   =
      `translate(${tx}px, ${ty}px) scale(${scaleX}, ${scaleY})`

    // Force reflow so browser registers the starting state
    // eslint-disable-next-line no-unused-expressions
    DOM.mediaPanel.offsetHeight

    // ── Step 6: Animate media panel to natural position ──
    DOM.mediaPanel.style.transition = 'transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    DOM.mediaPanel.style.transform  = 'none'

    // ── Step 7: Fade menu panel in (with slight delay) ──
    setTimeout(() => {
      DOM.menuPanel.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      DOM.menuPanel.style.opacity    = '1'
      DOM.menuPanel.style.transform  = 'none'
    }, 280)

    state.phase = 'detail'

  }, 280)
}

/* --------------------------------------------------------------------------
   Phase 2 → Phase 1: back button
   -------------------------------------------------------------------------- */

function bindBackBtn() {
  if (!DOM.backBtn) return
  DOM.backBtn.addEventListener('click', goBack)
}

function goBack() {
  if (state.phase !== 'detail') return
  state.phase = 'transitioning'

  // ── Step 1: Fade out menu panel ──
  DOM.menuPanel.style.transition = 'opacity 0.25s ease, transform 0.25s ease'
  DOM.menuPanel.style.opacity    = '0'
  DOM.menuPanel.style.transform  = 'translateX(24px)'

  setTimeout(() => {
    // ── Step 2: Switch back to select phase ──
    DOM.phaseDetail.classList.remove('is-active')
    DOM.phaseDetail.setAttribute('aria-hidden', 'true')
    DOM.phaseSelect.classList.add('is-active')

    // Reset inline styles on club cards
    DOM.clubCards.forEach(c => {
      c.style.transition = 'opacity 0.35s ease, transform 0.35s ease'
      c.style.opacity    = '1'
      c.style.transform  = 'none'
      c.style.pointerEvents = ''
    })

    // Clean up FLIP styles
    DOM.mediaPanel.style.transform  = ''
    DOM.mediaPanel.style.transition = ''
    DOM.menuPanel.style.transform   = ''
    DOM.menuPanel.style.transition  = ''
    DOM.menuPanel.style.opacity     = ''

    state.phase = 'select'
    state.club  = null
    state.zone  = null

  }, 260)
}

/* --------------------------------------------------------------------------
   Day toggle
   -------------------------------------------------------------------------- */

function bindDayToggle() {
  DOM.dayBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.day
      if (day === state.day) return

      DOM.dayBtns.forEach(b => b.classList.remove('is-active'))
      btn.classList.add('is-active')

      if (DOM.dayIndicator) {
        DOM.dayIndicator.style.transform =
          day === 'weekend' ? 'translateX(100%)' : 'translateX(0)'
      }

      state.day = day
      updatePrices()
    })
  })
}

/* --------------------------------------------------------------------------
   Populate detail panels
   -------------------------------------------------------------------------- */

function populateMediaBadge() {
  if (!DOM.mediaBadge) return
  const club = PRICING_DATA[state.club]
  DOM.mediaBadge.innerHTML = `
    <span class="badge-name">${club.name}</span>
    <span class="badge-addr">${club.address}</span>
    <span class="badge-metro">${club.metro}</span>
  `
}

function renderZoneMenu() {
  if (!DOM.zoneMenu) return
  const zones = PRICING_DATA[state.club].zones
  const keys  = Object.keys(zones)

  DOM.zoneMenu.innerHTML = keys.map(key => {
    const zone   = zones[key]
    const active = key === state.zone
    return `
      <button
        class="pricing__zone-btn${active ? ' is-active' : ''}"
        role="tab"
        aria-selected="${active}"
        data-zone="${key}"
        type="button"
      >
        <span class="zone-name">${zone.name}</span>
      </button>`
  }).join('')

  // Bind click on newly rendered buttons
  DOM.zoneMenu.querySelectorAll('[data-zone]').forEach(btn => {
    btn.addEventListener('click', () => {
      const zone = btn.dataset.zone
      if (zone === state.zone) return

      // Update active button
      DOM.zoneMenu.querySelectorAll('[data-zone]').forEach(b => {
        b.classList.remove('is-active')
        b.setAttribute('aria-selected', 'false')
      })
      btn.classList.add('is-active')
      btn.setAttribute('aria-selected', 'true')

      // Crossfade zone image
      switchZone(zone)
    })
  })
}

function switchZone(zone) {
  // 1. Fade out current visual
  if (DOM.zoneVisual) {
    DOM.zoneVisual.classList.add('is-fading')
  }

  setTimeout(() => {
    state.zone = zone
    // 2. Update content while invisible
    updateZoneVisual()
    renderPriceTable()
    renderSpecsPanel()
    // 3. Fade back in
    if (DOM.zoneVisual) {
      DOM.zoneVisual.classList.remove('is-fading')
    }
  }, 300)
}

function updateZoneVisual() {
  if (!DOM.zoneVisual) return
  const zone      = PRICING_DATA[state.club].zones[state.zone]
  const clubData  = PRICING_DATA[state.club]
  // Build the placeholder filename the user will supply
  const filename  = `photo-${state.club === 'murino' ? 'ekaterininskaya' : 'tyushina'}-${state.zone}.jpg`

  DOM.zoneVisual.innerHTML = `
    <span class="pricing__zone-visual-label">${zone.name}</span>
    <span class="pricing__zone-visual-file">${filename}</span>
  `
}

function renderPriceTable() {
  if (!DOM.priceTable) return

  const zone   = PRICING_DATA[state.club].zones[state.zone]
  const prices = zone[state.day]
  let html     = ''

  prices.forEach(group => {
    if (group.group !== null) {
      html += `<div class="pricing__group-label">${group.group}</div>`
    }
    group.items.forEach(item => {
      const isNight       = item.type === 'night'
      const isUnavailable = item.type === 'unavailable'
      const cls = [
        'pricing__row',
        isNight       ? 'pricing__row--night'       : '',
        isUnavailable ? 'pricing__row--unavailable' : '',
      ].filter(Boolean).join(' ')

      const priceHTML = item.price === null
        ? '<span style="color:var(--text-muted);font-size:0.875rem;font-weight:400">Недоступно</span>'
        : `${item.price}<span class="currency"> ₽</span>`

      html += `
        <div class="${cls}">
          <span class="pricing__row-label">
            ${isNight ? ICONS.moon : ''}${item.label}
          </span>
          <span class="pricing__row-price" data-price>${priceHTML}</span>
        </div>`
    })
  })

  DOM.priceTable.innerHTML = html
}

function renderSpecsPanel() {
  if (!DOM.specsPanel) return

  const zone = PRICING_DATA[state.club].zones[state.zone]

  if (!zone.specs) {
    DOM.specsPanel.innerHTML = ''
    return
  }

  const listHTML = SPEC_MAP
    .filter(s => zone.specs[s.key])
    .map(s => `
      <span class="pricing__specs-label">${ICONS[s.icon]} ${s.label}</span>
      <span class="pricing__specs-value">${zone.specs[s.key]}</span>
    `).join('')

  DOM.specsPanel.innerHTML = `
    <p class="pricing__specs-summary">${zone.specsSummary}</p>
    <button class="pricing__specs-toggle" aria-expanded="false" type="button">
      ${ICONS.monitor}
      Подробнее о железе
      ${ICONS.chevronDown}
    </button>
    <div class="pricing__specs-detail">
      <div class="pricing__specs-inner">
        <div class="pricing__specs-list">${listHTML}</div>
      </div>
    </div>
  `

  // Bind accordion
  const toggle = DOM.specsPanel.querySelector('.pricing__specs-toggle')
  const detail = DOM.specsPanel.querySelector('.pricing__specs-detail')
  if (toggle && detail) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.contains('is-open')
      toggle.classList.toggle('is-open', !isOpen)
      detail.classList.toggle('is-open', !isOpen)
      toggle.setAttribute('aria-expanded', String(!isOpen))
    })
  }
}

/* --------------------------------------------------------------------------
   Update only prices (fade numbers) — called on day toggle
   -------------------------------------------------------------------------- */

function updatePrices() {
  if (!DOM.priceTable) return

  const zone      = PRICING_DATA[state.club].zones[state.zone]
  const allPrices = zone[state.day].flatMap(g => g.items)
  const priceEls  = DOM.priceTable.querySelectorAll('[data-price]')

  priceEls.forEach((el, i) => {
    el.classList.add('is-fading')
    setTimeout(() => {
      const item = allPrices[i]
      if (!item || item.price === null) {
        el.innerHTML = '<span style="color:var(--text-muted);font-size:0.875rem;font-weight:400">Недоступно</span>'
      } else {
        el.innerHTML = `${item.price}<span class="currency"> ₽</span>`
      }
      el.classList.remove('is-fading')
    }, 200)
  })
}
