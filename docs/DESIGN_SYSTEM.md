# Design System & UI Specifications

> **Functional Source of Truth Reference:** This document is strictly aligned with [`FRD.md`](../FRD.md) Section 3, Section 4, and Section 18.

---

## 1. Brand Tokens

### 1.1 Color Palette

```
Primary Brand Colors:
┌─────────────────────────┐  ┌─────────────────────────┐  ┌─────────────────────────┐
│ Primary Brand Orange    │  │ Primary Brand Blue      │  │ Pure White              │
│ Hex: #F66207            │  │ Hex: #0A117B            │  │ Hex: #FFFFFF            │
│ rgb(246, 98, 7)         │  │ rgb(10, 17, 123)        │  │ rgb(255, 255, 255)      │
│ Role: CTAs & Accents    │  │ Role: Headers & Fills   │  │ Role: Canvas & Cards    │
└─────────────────────────┘  └─────────────────────────┘  └─────────────────────────┘
```

#### Complete Palette Definition (Strict Tailwind Tokens)

| Token Name | Hex Code | RGB | Purpose / Application |
| :--- | :--- | :--- | :--- |
| **brand-orange (Primary)** | `#F66207` | `rgb(246, 98, 7)` | Primary action buttons, active states, key highlight accents, focus rings |
| **brand-orange-hover** | `#DF5404` | `rgb(223, 84, 4)` | Hover / pressed state for primary buttons |
| **brand-orange-tint** | `#FFF7ED` | `rgb(255, 247, 237)` | Subtle badge background, warm highlights |
| **brand-blue (Primary)** | `#0A117B` | `rgb(10, 17, 123)` | Dominant headings, hero fills, primary text accents, corporate cards |
| **brand-blue-dark** | `#060A4A` | `rgb(6, 10, 74)` | Footer background base, deep container fills |
| **brand-blue-tint** | `#EEF2FF` | `rgb(238, 242, 255)` | Category pill backgrounds, soft blue tints |
| **canvas-white** | `#FFFFFF` | `rgb(255, 255, 255)` | Page canvas, card backgrounds, inverted typography |
| **slate-dark (Dark Neutral)** | `#0F172A` | `rgb(15, 23, 42)` | High-contrast body typography, dark section titles |
| **slate-muted (Muted Neutral)**| `#475569` | `rgb(71, 85, 105)` | Secondary body copy, descriptive subheadings, metadata |
| **slate-border (Border Neutral)**| `#E2E8F0` | `rgb(226, 232, 240)` | Structural dividing lines, card borders, input borders |
| **slate-light (Light Surface)**| `#F8FAFC` | `rgb(248, 250, 252)` | Alternating section backgrounds, card surfaces |

---

## 2. Typography

Recommended Font Families:
- **Headings & Display:** `Plus Jakarta Sans` or `Outfit` (Modern, bold, authoritative geometric sans-serif)
  - Weights: SemiBold (600), Bold (700), ExtraBold (800)
- **Body & Forms:** `Inter` (Ultra-clean humanist sans-serif)
  - Weights: Regular (400), Medium (500)

### Scale & Hierarchy

| Level | Size (Desktop) | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display H1** | `44px`–`56px` | ExtraBold (800) | `1.15` | Hero banner titles |
| **Section H2** | `32px`–`38px` | Bold (700) | `1.25` | Section titles ("What We Do", "Our Services") |
| **Card H3** | `20px`–`24px` | SemiBold (600) | `1.35` | Card headings, training track titles |
| **Subhead H4** | `16px`–`18px` | Medium (500) | `1.4` | Process steps, feature subtitles |
| **Body Large** | `18px` | Regular (400) | `1.6` | Lead introductory paragraphs |
| **Body Base** | `16px` | Regular (400) | `1.6` | Standard content and descriptive text |
| **Small / Caption** | `12px`–`14px` | Medium (500) | `1.5` | Form labels, pill badges, metadata, footer |

---

## 3. UI Component Specifications

### 3.1 Buttons

- **Primary Action (Brand Orange):**
  - Background: `#F66207`
  - Text: `#FFFFFF`
  - Hover: `#DF5404`
  - Shadow: `0 4px 14px 0 rgba(246, 98, 7, 0.35)`
  - Padding: `12px 24px`
  - Border-radius: `8px` (`rounded-lg`)
  - Usage: `Explore Training`, `Register Now`, `Submit`

- **Secondary Action (Corporate Blue):**
  - Background: `#0A117B`
  - Text: `#FFFFFF`
  - Hover: `#080E64`
  - Padding: `12px 24px`
  - Border-radius: `8px` (`rounded-lg`)
  - Usage: `Corporate Training`, `Learn More`

- **Tertiary / Outline Button:**
  - Border: `1.5px solid #0A117B` (or `#F66207`)
  - Text: `#0A117B` (or `#F66207`)
  - Background: Transparent
  - Hover: Tint fill (`#EEF2FF` or `#FFF7ED`)
  - Usage: `About Symbraz`, `View Details`

### 3.2 Cohort Status Badges (All 5 Approved States)

| Status | Background | Text Color | Tailwind Classes |
| :--- | :--- | :--- | :--- |
| **Registration Open** | `#DCFCE7` | `#15803D` | `bg-emerald-100 text-emerald-800 border border-emerald-300` |
| **Coming Soon** | `#FEF3C7` | `#B45309` | `bg-amber-100 text-amber-800 border border-amber-300` |
| **Registration Closed** | `#FEE2E2` | `#B91C1C` | `bg-rose-100 text-rose-800 border border-rose-300` |
| **Ongoing** | `#DBEAFE` | `#1E40AF` | `bg-blue-100 text-blue-800 border border-blue-300` |
| **Completed** | `#F1F5F9` | `#334155` | `bg-slate-100 text-slate-700 border border-slate-300` |

### 3.3 Cards & Containers

- **Surface:** `#FFFFFF`
- **Border:** `1px solid #E2E8F0`
- **Border-radius:** `12px` (`rounded-xl`)
- **Elevation:** Subtle `0 1px 3px rgba(0,0,0,0.05)`, elevating smoothly on hover to `0 10px 25px -5px rgba(10, 17, 123, 0.08)`.
- **Top Accent Line:** Optional `3px solid #F66207` or `#0A117B` for highlighted cards.

### 3.4 Forms & Inputs

- **Input / Select Height:** `44px`–`48px`
- **Border:** `1px solid #E2E8F0`
- **Focus Ring:** `2px solid #F66207` with `ring-offset-2`
- **Border-radius:** `8px` (`rounded-lg`)
- **Error State:** Border in `#DC2626` with contextual red helper text.

---

## 4. Layout & Grid Standards

- **Max Container Width:** `1280px` (`max-w-7xl mx-auto`)
- **Horizontal Screen Padding:** `px-4` (mobile: 16px), `px-6` (tablet: 24px), `px-8` (desktop: 32px)
- **Vertical Section Spacing:** `py-16` (64px) to `py-24` (96px)
- **Responsive Grids:**
  - Capability Pillars: 3-column (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`)
  - Technology Tracks: 3-to-4 column (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`)
  - Forms: 2-column on desktop (`grid-cols-1 md:grid-cols-2 gap-6`)

---

## 5. Accessibility & Performance Guardrails

- **Contrast Ratios:** Must strictly meet WCAG 2.1 AA (4.5:1 for normal body text, 3:1 for large display text).
- **Reduced Motion:** Respect `prefers-reduced-motion` across all transitions and animations.
- **Focus Rings:** Ensure visible `:focus-visible` styling on all interactive elements.
- **Local Asset Hosting:** All images, icons, and fonts must be stored locally in the project repository. External hotlinking is prohibited.
- **Logo Integrity:** The official Symbraz Global logo must always maintain its correct aspect ratio and never be distorted.
