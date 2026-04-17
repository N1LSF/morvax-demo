/**
 * MORVAX — Pricing Data
 * Полные данные по ценам для обоих клубов и всех зон.
 */

export const PRICING_DATA = {
  murino: {
    name: 'Мурино',
    address: 'Екатерининская 23',
    metro: 'м. Девяткино',
    zones: {
      standart: {
        name: 'Standart',
        specs: {
          gpu:      'GeForce RTX 5060',
          cpu:      'Intel Core i5 14400F',
          ram:      'Kingston Fury D4 16GB',
          monitor:  'Digma Overdrive 24" 180Hz',
          chair:    'GameLab Penta',
          keyboard: 'Ajazz AK820',
          mouse:    'Logitech G102',
          headset:  'IO Graphite V2',
        },
        specsSummary: 'RTX 5060 · i5 14400F · 24" 180Hz',
        weekday: [
          { group: 'Утро (08:00–13:00)', items: [
            { label: '1 час', price: 100 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',   price: 160 },
            { label: '3 часа',  price: 420 },
          ]},
          { group: 'Утро (08:00–10:00)', items: [
            { label: '4 часа',  price: 330 },
          ]},
          { group: null, items: [
            { label: '5 часов', price: 750 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 900, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Утро', items: [
            { label: '1 час', price: 120 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 180 },
            { label: '3 часа', price: 500 },
          ]},
          { group: 'Утро', items: [
            { label: '4 часа', price: 400 },
          ]},
          { group: null, items: [
            { label: '5 часов', price: 800 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1000, type: 'night' },
          ]},
        ],
      },
      trio: {
        name: 'Trio Room',
        specs: {
          gpu:      'GeForce RTX 5060',
          cpu:      'Intel Core i5 14400F',
          ram:      'Kingston Fury D4 16GB',
          monitor:  'Digma Overdrive 24" 180Hz',
          chair:    'GameLab Penta',
          keyboard: 'Ajazz AK820',
          mouse:    'Logitech G102',
          headset:  'IO Graphite V2',
        },
        specsSummary: 'RTX 5060 · i5 14400F · 24" 180Hz',
        weekday: [
          { group: 'Утро', items: [
            { label: '1 час', price: 140 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 180 },
            { label: '3 часа', price: 470 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 400 },
            { label: '5 часов', price: 850 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1000, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Утро', items: [
            { label: '1 час', price: 160 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 200 },
            { label: '3 часа', price: 550 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 450 },
            { label: '5 часов', price: 950 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1100, type: 'night' },
          ]},
        ],
      },
      duo: {
        name: 'Duo Room',
        specs: {
          gpu:      'GeForce RTX 5070',
          cpu:      'Intel Core i5 14600K',
          ram:      'Aegis Turbo 32GB',
          monitor:  'TCL Quantum Dot 27" 180Hz',
          chair:    'GameLab Penta',
          keyboard: 'MCHOSE G75 Pro',
          mouse:    'Attack Shark X3',
          headset:  'MCHOSE X9',
        },
        specsSummary: 'RTX 5070 · i5 14600K · 27" 180Hz',
        weekday: [
          { group: 'Утро', items: [
            { label: '1 час', price: 160 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 250 },
            { label: '3 часа', price: 550 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 450 },
            { label: '5 часов', price: 1100 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1550, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Утро', items: [
            { label: '1 час', price: 200 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 300 },
            { label: '3 часа', price: 800 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 550 },
            { label: '5 часов', price: 1300 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1800, type: 'night' },
          ]},
        ],
      },
      bootcamp: {
        name: 'Bootcamp',
        specs: {
          gpu:      'GeForce RTX 5070 Ti',
          cpu:      'Intel Core i7 14700K',
          ram:      'Aegis Turbo 32GB',
          monitor:  'TCL Quantum Dot 27" 240Hz',
          chair:    'GameLab Penta',
          keyboard: 'MCHOSE G75 Pro',
          mouse:    'Attack Shark X3',
          headset:  'MCHOSE X9',
        },
        specsSummary: 'RTX 5070 Ti · i7 14700K · 27" 240Hz',
        weekday: [
          { group: 'Утро', items: [
            { label: '1 час', price: 200 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 300 },
            { label: '3 часа', price: 750 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 550 },
            { label: '5 часов', price: 1200 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 2000, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Утро', items: [
            { label: '1 час', price: 250 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 350 },
            { label: '3 часа', price: 850 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 650 },
            { label: '5 часов', price: 1450 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 2300, type: 'night' },
          ]},
        ],
      },
      tvroom: {
        name: 'TV Room',
        specs: null,
        specsSummary: null,
        weekday: [
          { group: 'Утро', items: [
            { label: '1 час', price: 200 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 300 },
            { label: '3 часа', price: 750 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: null, type: 'unavailable' },
            { label: '5 часов', price: 1200 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 2200, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Утро', items: [
            { label: '1 час', price: 250 },
          ]},
          { group: 'Основное время', items: [
            { label: '1 час',  price: 350 },
            { label: '3 часа', price: 850 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: null, type: 'unavailable' },
            { label: '5 часов', price: 1450 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 2500, type: 'night' },
          ]},
        ],
      },
    },
  },

  obvodniy: {
    name: 'Обводный канал',
    address: 'Тюшина 22',
    metro: 'м. Обводный канал',
    zones: {
      standart: {
        name: 'Standart',
        specs: {
          gpu:      'GeForce RTX 4060',
          cpu:      'Intel Core i5 13400F',
          ram:      'Kingston Fury D4 16GB',
          monitor:  '24" 180Hz IPS',
          chair:    'GameLab Penta',
          keyboard: 'IO Typex v2',
          mouse:    'Logitech G102',
          headset:  'IO Graphite v2',
        },
        specsSummary: 'RTX 4060 · i5 13400F · 24" 180Hz',
        weekday: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 180 },
            { label: '3 часа', price: 510 },
          ]},
          { group: 'Утро (08:00–10:00)', items: [
            { label: '4 часа', price: 370 },
          ]},
          { group: null, items: [
            { label: '5 часов', price: 800 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1000, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 220 },
            { label: '3 часа', price: 540 },
          ]},
          { group: 'Утро', items: [
            { label: '4 часа', price: 450 },
          ]},
          { group: null, items: [
            { label: '5 часов', price: 900 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1100, type: 'night' },
          ]},
        ],
      },
      vip: {
        name: 'VIP Room',
        specs: {
          gpu:      'GeForce RTX 4070 Super',
          cpu:      'Intel Core i5 13600KF',
          ram:      'Kingston Renegade D4 32GB',
          monitor:  '27" 180Hz IPS Mini-LED',
          chair:    'GameLab Penta',
          keyboard: 'Red Square Alumix',
          mouse:    'Logitech G304 Lightspeed',
          headset:  'Logitech G Pro X Gaming',
        },
        specsSummary: 'RTX 4070 Super · i5 13600KF · 27" Mini-LED',
        weekday: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 220 },
            { label: '3 часа', price: 550 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 470 },
            { label: '5 часов', price: 950 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1200, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 250 },
            { label: '3 часа', price: 660 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 520 },
            { label: '5 часов', price: 1200 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1400, type: 'night' },
          ]},
        ],
      },
      duo: {
        name: 'Duo Room',
        specs: {
          gpu:      'GeForce RTX 4070 Super',
          cpu:      'Intel Core i5 13600KF',
          ram:      'Kingston Renegade D4 32GB',
          monitor:  '27" 180Hz IPS Mini-LED',
          chair:    'GameLab Penta',
          keyboard: 'Red Square Alumix',
          mouse:    'Logitech G304 Lightspeed',
          headset:  'Logitech G Pro X Gaming',
        },
        specsSummary: 'RTX 4070 Super · i5 13600KF · 27" Mini-LED',
        weekday: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 300 },
            { label: '3 часа', price: 750 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 540 },
            { label: '5 часов', price: 1300 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1600, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 350 },
            { label: '3 часа', price: 900 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 650 },
            { label: '5 часов', price: 1600 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 1800, type: 'night' },
          ]},
        ],
      },
      bootcamp: {
        name: 'Bootcamp',
        specs: {
          gpu:      'GeForce RTX 4070 Ti Super',
          cpu:      'Intel Core Ultra 5 245K',
          ram:      'Team-Group T-Force Delta D5 32GB',
          monitor:  '27" 240Hz QD Mini-LED',
          chair:    'GameLab Penta',
          keyboard: 'Red Square Alumix',
          mouse:    'Logitech G Pro X Superlight',
          headset:  'Logitech G Pro X Gaming',
        },
        specsSummary: 'RTX 4070 Ti Super · Ultra 5 245K · 27" 240Hz QD',
        weekday: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 350 },
            { label: '3 часа', price: 900 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 580 },
            { label: '5 часов', price: 1600 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 2200, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 400 },
            { label: '3 часа', price: 1100 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: 750 },
            { label: '5 часов', price: 1800 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 2500, type: 'night' },
          ]},
        ],
      },
      tvroom: {
        name: 'TV Room',
        specs: null,
        specsSummary: null,
        weekday: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 500 },
            { label: '3 часа', price: 1200 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: null, type: 'unavailable' },
            { label: '5 часов', price: 2200 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 3000, type: 'night' },
          ]},
        ],
        weekend: [
          { group: 'Основное время', items: [
            { label: '1 час',  price: 700 },
            { label: '3 часа', price: 1300 },
          ]},
          { group: null, items: [
            { label: '4 часа',  price: null, type: 'unavailable' },
            { label: '5 часов', price: 2500 },
          ]},
          { group: null, items: [
            { label: 'Ночь (22:00–08:00)', price: 3300, type: 'night' },
          ]},
        ],
      },
    },
  },
}
