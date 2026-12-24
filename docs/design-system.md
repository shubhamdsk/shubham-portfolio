# Portfolio Design System

This document describes the approved visual identity, design tokens, typography, component patterns, responsive behavior, and accessibility rules for `shubham-portfolio`.

Deployment and operational documentation live separately in [README.md](../README.md).

---

## 1. Visual Identity & Theme Architecture

- **Framework:** Tailwind CSS v4 (`@import 'tailwindcss';` in `src/styles.css`) via `@tailwindcss/postcss`.
- **Theme Switching:** Classless `data-theme` attribute on `<html>` (`:root` for light, `:root[data-theme='dark']` for dark) paired with `@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *));`.
- **Modes:** `light`, `dark`, and `system` (default when `localStorage.getItem('portfolio-theme-preference')` is unset).
- **Pre-paint Initialization:** `public/theme-init.js` runs synchronously in `<head>` to set `document.documentElement.dataset.theme`, `style.colorScheme`, and `<meta name="theme-color">` before first paint.
- **Runtime Synchronization:** `ThemeService` (`src/app/services/theme/theme.service.ts`) persists explicit choices to `localStorage` (`portfolio-theme-preference`), listens to `(prefers-color-scheme: dark)` changes when in `system` mode, and updates `data-theme`, `colorScheme`, and `meta[name="theme-color"]`.

---

## 2. Color Tokens

### Brand Accents (`@theme inline`)

| Token | Value | Usage |
|---|---|---|
| `--color-brand-cyan` | `#22d3ee` | Brand gradient stop (`text-brand`, `bg-brand`, `mark-dark`, `.tech-orbit__core`) |
| `--color-brand-blue` | `#3b82f6` | Brand gradient stop (`text-brand`, `bg-brand`, `mark-dark`, `text-ink-blend`) |
| `--color-brand-violet` | `#8b5cf6` | Brand gradient stop (`text-brand`, `bg-brand`, `mark-dark`, `text-ink-blend`) |
| `--color-brand-orange` | `#fb923c` | Brand gradient stop (`text-brand`, `bg-brand`, `mark-dark`) |

### Semantic Surface, Text & Border Tokens

| CSS Variable | Tailwind Token | Light (`:root`) | Dark (`:root[data-theme='dark']`) |
|---|---|---|---|
| `--bg` | `bg-bg` | `#f4f8f9` | `#0a0e14` |
| `--bg-soft` | `bg-bg-soft` | `#eaf4f4` | `#0d121a` |
| `--surface` | `bg-surface` | `#ffffff` | `#111720` |
| `--surface-2` | `bg-surface-2` | `#eff6f6` | `#18202b` |
| `--ink` | `text-ink` | `#0f1b3d` | `#f5f7fb` |
| `--ink-2` | `text-ink-2` | `#2f3e5c` | `#cdd3e1` |
| `--muted` | `text-muted` | `#586880` | `#8f99ae` |
| `--line` | `border-line` | `rgba(15, 45, 61, 0.09)` | `rgba(255, 255, 255, 0.08)` |
| `--line-strong` | `border-line-strong` | `rgba(15, 45, 61, 0.18)` | `rgba(255, 255, 255, 0.16)` |
| `--accent` | `text-accent` | `#0f766e` | `#67e8f9` |
| `--header` | `bg-header` | `rgba(244, 248, 249, 0.82)` | `rgba(11, 13, 18, 0.75)` |

### Atmospheric, Shadow & Wave Tokens

| CSS Variable | Light (`:root`) | Dark (`:root[data-theme='dark']`) |
|---|---|---|
| `--grid-line` | `rgba(15, 70, 80, 0.05)` | `rgba(255, 255, 255, 0.035)` |
| `--shadow` (`shadow-card`) | `0 1px 2px rgba(15, 45, 61, 0.05), 0 12px 32px rgba(15, 60, 70, 0.08)` | `0 1px 2px rgba(0, 0, 0, 0.5), 0 16px 40px rgba(0, 0, 0, 0.45)` |
| `--shadow-lift` | `0 2px 6px rgba(15, 45, 61, 0.06), 0 28px 56px -12px rgba(15, 60, 70, 0.2)` | `0 2px 6px rgba(0, 0, 0, 0.5), 0 32px 64px -12px rgba(0, 0, 0, 0.7)` |
| `--spot-1` / `--spot-2` | `rgba(20, 184, 166, 0.1)` / `rgba(34, 211, 238, 0.06)` | `rgba(103, 232, 249, 0.09)` / `rgba(139, 92, 246, 0.06)` |
| `--glow-1` / `--glow-2` | `rgba(94, 234, 212, 0.28)` / `rgba(165, 243, 252, 0.4)` | `rgba(34, 211, 238, 0.1)` / `rgba(139, 92, 246, 0.12)` |
| `--wave-a` .. `--wave-d` | `#14b8a6`, `#2dd4bf`, `#22d3ee`, `#5eead4` | `#22d3ee`, `#3b82f6`, `#8b5cf6`, `#fb923c` |
| `--selection` | `rgba(20, 184, 166, 0.22)` | `rgba(139, 92, 246, 0.3)` |

### Correct Token Usage

- Always use semantic tokens (`bg-bg`, `bg-bg-soft`, `bg-surface`, `bg-surface-2`, `text-ink`, `text-ink-2`, `text-muted`, `border-line`, `border-line-strong`, `text-accent`) rather than raw hex colors.
- Reserve the 4-stop brand gradient (`text-brand`, `bg-brand`, `mark-dark`, `app-brand-wave`) for accents only.

---

## 3. Typography & Font Strategy

### Font Families (`@theme inline`)

| Token | Stack | Loaded Weights (Google Fonts) | Primary Use |
|---|---|---|---|
| `--font-sans` | `'Inter', 'Segoe UI', system-ui, sans-serif` | `400`, `500`, `600`, `700` | Body copy (`line-height: 1.6`, `cv11`, `ss01`) |
| `--font-display` | `'Montserrat', 'Inter', system-ui, sans-serif` | `600`, `700` | `h1`–`h4`, `section-title`, brand mark |
| `--font-mono` | `'JetBrains Mono', 'Cascadia Code', Consolas, monospace` | `400`, `500` | `eyebrow`, `chip`, dates, metadata labels, footer |
| `--font-script` | `'Dancing Script', 'Segoe Script', cursive` | `600` | Contact CTA signature |

### Font Loading & Fallbacks

- Loaded via `<link rel="stylesheet">` in `src/index.html` with `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` (`display=swap`).
- Angular production build sets `"optimization": { "fonts": { "inline": false } }` in `angular.json` so builds succeed offline/without fetching external stylesheets at build time.
- System font fallbacks (`Segoe UI`, `Inter`, `Cascadia Code`, `Consolas`, `Segoe Script`, `system-ui`) preserve readability if external font requests are blocked.

### Type Scale

- **Hero `h1`:** `text-[2.4rem] sm:text-[3.4rem] lg:text-[3.6rem]`, `leading-[1.06]`, `tracking-[-0.03em]`, `font-bold`.
- **Section title (`section-title`):** `text-3xl md:text-[2.6rem]`, `leading-[1.1]`, `tracking-[-0.02em]`, `font-bold`.
- **Contact title:** `text-4xl md:text-5xl`, `leading-[1.05]`, `tracking-[-0.03em]`, `font-bold`.
- **Section description (`section-desc`):** `text-base md:text-lg`, `text-muted`, `max-w-xl`.
- **Eyebrow (`eyebrow`):** `font-mono text-xs font-medium tracking-[0.14em] uppercase text-muted` with `bg-brand` `w-6 h-0.5` rule.

---

## 4. Layout, Spacing, Radii & Motion

- **Container (`page`):** `mx-auto w-[min(100%-2.5rem,70rem)] sm:w-[min(100%-3rem,70rem)]` (`20px` mobile gutters, `24px` `sm+` gutters, `1120px` max width).
- **Sections (`section`):** `border-t border-line py-16 md:py-20` (`64px` mobile / `80px` desktop vertical padding).
- **Breakpoints (Tailwind v4 defaults):** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`).
- **Radii:**
  - Buttons & chips: `rounded-full`
  - Nav links (mobile) & brand mark: `rounded-xl` (`rounded-full` on `lg` nav links, `rounded-2xl` on hero brand mark)
  - Feature/experience cards & mobile nav drawer: `rounded-2xl`
  - Hero profile card & Contact card: `rounded-3xl`
- **Motion:**
  - Reveal on scroll (`.reveal`): `600ms cubic-bezier(0.2, 0.7, 0.2, 1)` with optional `--reveal-delay`.
  - Card hover shadow/border (`.card-hover`): `450ms`; spotlight gradient opacity `400ms ease`.
  - Brand wave drift: `28s linear infinite`; Tech orbit spin: `40s linear infinite` (pauses on hover).
  - Reduced motion (`@media (prefers-reduced-motion: reduce)`): disables smooth scrolling on `html` and `main`, renders `.reveal` immediately, and collapses animation durations to `0.01ms`.

---

## 5. Component Variants & Interaction States

- **Buttons (`btn`):** `min-h-11 px-6 text-sm font-semibold rounded-full`, `disabled:cursor-not-allowed disabled:opacity-70`.
  - `btn-primary`: Uses `mark-dark` with `hover:brightness-125`.
  - `btn-secondary`: `border border-line-strong bg-surface text-ink hover:bg-surface-2`.
- **Links (`text-link`):** `text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-current`.
- **Navigation links (`nav-link`):** `text-muted hover:text-ink`, active state `.nav-link-active` (`color: var(--ink); background: var(--surface-2)`).
- **Chips (`chip`):** `rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[0.7rem] font-medium text-ink-2`.
- **Icon badges (`app-icon-badge`):** `size="sm"` (`size-9`) or `size="md"` (`size-11`), `rounded-full ring-1 ring-inset`, semantic tones (`cyan`, `blue`, `violet`, `orange`, `emerald`).
- **Cards (`.card-hover`):** `bg-surface shadow-card`, hover lift (`--shadow-lift`) and pointer-tracked spotlight (`--spot-x`/`--spot-y`) on `(hover: hover)` devices; focus-within ring tint.

---

## 6. Accessibility Requirements

- **Contrast:** All primary, secondary, muted, and accent text pairs meet WCAG AA ($\ge 4.5:1$):
  - Light `--muted` (`#586880`) on `--surface-2` (`#eff6f6`): `5.18:1`; `--accent` (`#0f766e`) on `--bg`: `5.12:1`.
  - Dark `--muted` (`#8f99ae`) on `--surface-2` (`#18202b`): `5.73:1`; `--accent` (`#67e8f9`) on `--surface`: `12.41:1`.
- **Focus Indicators:** Global `:focus-visible` uses `outline-2 outline-offset-2 outline-accent` (`rounded-md`).
- **Keyboard Navigation:** Primary navigation mobile drawer closes on route click and `Escape` key (`Header.onEscapeKey`), restoring focus to the mobile menu toggle button when closed via `Escape`.
- **Semantic HTML & ARIA:** Landmark `<header>`, `<main>`, `<footer>`, `<nav aria-label="Primary navigation">`, `aria-expanded` / `aria-controls` on mobile menu button, `aria-hidden="true"` on decorative icons/waves, `sr-only` labels for external link context and icon-only theme toggle.
- **Reduced Motion:** `RevealOnScroll` safely falls back to visible when `IntersectionObserver` is unavailable, and CSS reduced-motion disables scroll smoothing and animations.

---

## 7. Resolved Inconsistencies & Deferred Items

- **Resolved in M1:**
  - Unified hardcoded brand hex stops in `text-brand`, `bg-brand`, `mark-dark`, `text-ink-blend`, and `.tech-orbit__core` to reference `@theme inline` tokens (`--color-brand-cyan/blue/violet/orange`).
  - Extended `prefers-reduced-motion: reduce` to `main` so `<main class="scroll-smooth">` respects reduced motion.
  - Added `Escape` key handling to close the mobile navigation drawer and restore focus to the toggle button in `Header`.
  - Added `IntersectionObserver` availability guard in `RevealOnScroll` (fixes `ReferenceError` in non-browser/Vitest environments).
- **Intentionally Deferred:**
  - Self-hosting Google Fonts (kept external stylesheet with `inline: false` and system fallbacks to avoid scope expansion).
  - Compact header icon buttons (`size-9`, `36px`) vs `44px` touch target minimum (kept `36px` to preserve approved `h-16` header proportions).
