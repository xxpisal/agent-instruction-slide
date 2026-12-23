# DESIGN.md

## Visual System
- **UI Stack:** Tailwind CSS + daisyUI / Base UI
- **Typography:** Inter (English), Kantumruy Pro / Noto Sans Khmer (Khmer)
- **Theme:** [Light | Dark | Both — default theme name]

## Layout & Responsive Rules
- Mobile-first breakpoints; check **390px (phone)** and **1280px (desktop)** during `LOOP.md` Play.
- No horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- Consistent spacing scale (`4px` / Tailwind units); avoid arbitrary pixel values.

## Interaction States
Every interactive view must handle:
- **Loading** (skeleton or spinner)
- **Empty** (clear message + next action)
- **Error** (human-readable message + retry option)
- **Success** (visible confirmation)
