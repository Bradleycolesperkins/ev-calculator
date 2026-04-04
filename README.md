# EV Charge Calculator

A premium, mobile-first EV charging calculator. Enter your current battery %, target %, charger speed, and price — instantly see cost, time, and energy estimates.

Designed for the Tesla Model Y RWD as the default vehicle, with support for other EVs and custom presets.

**[Live demo →](https://ev.bradleycolesperkins.co.uk)** *(https://ev.bradleycolesperkins.co.uk))*

---

## Features

- **Instant calculations** — results update on every keystroke, no submit button
- **Realistic time estimates** — accounts for DC taper (charging slows as battery fills)
- **Best / typical / worst case** time range for each session
- **3 charts** — cost vs price, time vs charger speed, battery breakdown
- **Session history** — save, re-run, and delete past sessions (localStorage)
- **Compare mode** — two chargers side by side, see which is cheaper and faster
- **Vehicle presets** — 6 built-in EVs, plus add your own
- **Quick presets** — tap common %, speeds, and prices instead of typing
- **Mental shortcuts** panel — e.g. "10% ≈ 6 kWh" for your current vehicle
- **Home vs public** charging mode with appropriate defaults
- Mobile-first, works great on iPhone

---

## The maths

### Energy added
```
energy (kWh) = battery capacity × ((target % − current %) ÷ 100)
```

### Cost
```
cost (£) = energy × price per kWh
```

### Charging time
```
time (min) = (energy ÷ average charging power) × 60
```

Time uses a **taper-adjusted average power**, not peak speed. DC fast chargers slow down as the battery fills — especially above 80% SoC and in cold conditions.

### Taper assumptions

| Peak speed | Typical average | Why |
|---|---|---|
| 7–22 kW (home AC) | ~98% of peak | AC charging has minimal taper |
| 50 kW | ~40 kW | Moderate taper on older DC units |
| 120 kW | ~90 kW | Taper increases with power |
| 150 kW | ~107 kW | Typical Supercharger / rapid session |
| 250 kW | ~145 kW | V3 Supercharger, heavy taper at high SoC |

Values between anchors are linearly interpolated.

### Variance range

| Case | Average power used | Conditions |
|---|---|---|
| Best | 95% of peak | Warm battery, low starting SoC, uncongested charger |
| Typical | Taper-adjusted average | Normal real-world session |
| Worst | 75% of typical average | Cold battery, high SoC (>70%), thermal limiting |

Cost is **always the same** across cases — the same energy at the same price. Only time varies.

### Where estimates may differ from reality

- **Battery temperature** — cold batteries charge slower and taper earlier
- **Starting SoC** — taper begins earlier if you start above 50%
- **Charger load** — shared infrastructure may not deliver full advertised speed
- **Vehicle limits** — some vehicles cap charge rate lower than the charger offers
- **State of health** — older batteries have reduced usable capacity

---

## Default vehicle

**Tesla Model Y RWD** — 60 kWh usable, 250 kW max DC charge rate.

Other built-in presets:
- Tesla Model Y Long Range — 75 kWh
- Tesla Model 3 RWD — 57.5 kWh
- VW ID.4 Pro 77 kWh
- Kia EV6 AWD 77.4 kWh
- BMW i4 M50 — 80.7 kWh

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| Persistence | localStorage (no backend) |
| Font | Inter via `next/font/google` |
| Deploy | Vercel |

---

## Project structure

```
src/
├── app/
│   ├── page.tsx              Main calculator page
│   ├── compare/page.tsx      Charger comparison page
│   ├── layout.tsx            Root layout, font, metadata
│   └── globals.css           Tailwind + custom utilities
├── components/
│   ├── ui/                   Primitives (Card, Button, Input, Badge, PresetPill…)
│   ├── calculator/           Input form components
│   ├── results/              Result cards, variance, shortcuts
│   ├── charts/               Recharts wrappers (dynamic imported)
│   ├── history/              Session history panel
│   ├── compare/              Comparison mode layout
│   └── presets/              Vehicle preset modal
├── hooks/
│   ├── useCalculator.ts      All inputs + memoised results
│   ├── useHistory.ts         Session history (localStorage)
│   ├── useVehiclePresets.ts  Vehicle presets (localStorage)
│   └── useLocalStorage.ts    Generic SSR-safe localStorage hook
├── lib/
│   ├── calculations.ts       Pure calculation functions
│   ├── taperMap.ts           DC taper interpolation table
│   ├── formatters.ts         £, kWh, time, kW formatters
│   └── vehicleDefaults.ts    Built-in vehicle presets
└── types/
    └── index.ts              All shared TypeScript types
```

---

## Getting started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → http://localhost:3000

# Type check
npm run type-check

# Production build
npm run build
```

## Deploy to Vercel

```bash
npx vercel --prod
```

No environment variables required. All data stays in the browser.

---

## Potential future enhancements

- Charger network presets (Supercharger, Pod Point, bp pulse pricing)
- Battery preconditioning effect on taper
- Temperature and weather impact on efficiency
- Geolocation and nearby charger finder
- Route-planning style charging suggestions
- Session history export (CSV / PDF)
- Push notifications for session reminders
- More EV presets via community contributions
