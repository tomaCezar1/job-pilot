# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Navbar

**File:** `components/layout/Navbar.tsx`

- Container: `w-full bg-surface border-b border-border h-16 flex items-center`
- Inner: `w-full max-w-[1440px] mx-auto px-6 flex items-center justify-between`
- Logo text: `text-text-darkest font-bold` + `style={{ fontSize: "19px" }}`
- Nav links: `text-text-dark font-medium text-sm hover:text-accent transition-colors`
- CTA button: `bg-text-black text-accent-foreground font-medium text-sm px-4 py-2 rounded-lg`

### Footer

**File:** `components/layout/Footer.tsx`

- Container: `w-full bg-surface border-t border-border`
- Inner: `w-full max-w-[1440px] mx-auto px-6 py-6 flex items-center justify-between`
- Links: `text-text-dark font-medium text-sm hover:text-text-primary transition-colors`

### Hero

**File:** `components/homepage/Hero.tsx`

- Section: `w-full max-w-[1440px] mx-auto px-6 pt-6`
- Card: `hero-gradient rounded-2xl px-8 py-20 flex flex-col items-center text-center`
- Heading: `text-text-black font-black tracking-tight` + `fontSize: clamp(40px, 5vw, 64px)`, `lineHeight: 1.1`
- Subtext: `text-text-secondary` + `fontSize: 16px`
- Primary button: `bg-text-black text-accent-foreground font-medium text-sm px-5 py-3 rounded-lg`
- Secondary button: `bg-surface text-text-primary font-medium text-sm px-5 py-3 rounded-lg border border-border`

### DashboardPreview

**File:** `components/homepage/DashboardPreview.tsx`

- Section: `w-full max-w-[1440px] mx-auto px-6 pt-6`
- Outer card: `bg-surface-secondary rounded-2xl border border-border p-6`
- Browser frame: `bg-surface rounded-xl border border-border overflow-hidden shadow-sm`
- Title bar: `bg-surface-secondary border-b border-border px-4 py-3`
- Window dots: `w-3 h-3 rounded-full` + `bg-error` / `bg-warning` / `bg-success`
- Address bar: `bg-surface border border-border rounded-md px-3 py-1 text-text-muted text-xs`

### Features (Manage Your Job Search)

**File:** `components/homepage/Features.tsx`

- Section: `w-full max-w-[1440px] mx-auto px-6 pt-6`
- Grid: `grid grid-cols-2 bg-surface border border-border rounded-2xl overflow-hidden`
- Left panel: `p-10 flex flex-col justify-center border-r border-border`
- Section heading: `text-text-black font-black tracking-tight` + `fontSize: clamp(28px, 3vw, 42px)`
- Feature item (active): `border-l-2 border-l-accent` + `py-6 border-t border-border pl-4`
- Feature item (inactive): `border-l-2 border-l-transparent`
- Feature title: `text-text-primary font-semibold text-sm`
- Feature desc: `text-text-secondary text-sm leading-relaxed`
- Right panel: `p-10 flex items-center justify-center bg-surface-secondary`
- Table card: `bg-surface rounded-xl border border-border shadow-sm`
- Table header: `text-text-secondary font-medium uppercase tracking-wide` + `fontSize: 11px`
- Score bar track: `h-1 rounded-full bg-border-light`
- Score bar fill green: `bg-success`, blue: `bg-info`, orange: `bg-warning`
- LinkedIn badge: `bg-linkedin-light text-linkedin text-xs font-medium px-2 py-0.5 rounded-full`
- URL badge: `bg-surface-secondary text-text-secondary text-xs font-medium px-2 py-0.5 rounded-full border border-border`

### AgentFeatures (Apply With More Confidence)

**File:** `components/homepage/AgentFeatures.tsx`

- Same two-column grid pattern as Features
- Left: `bg-surface-secondary` with agent log image
- Right: `bg-surface` with heading + feature rows
- Active feature row: `border-l-2 border-l-accent`

### Testimonial

**File:** `components/homepage/Testimonial.tsx`

- Section: `w-full max-w-[1440px] mx-auto px-6 pt-6`
- Card: `bg-surface border border-border rounded-2xl px-8 py-16 flex flex-col items-center text-center`
- Label: `text-accent font-semibold tracking-widest uppercase text-xs`
- Quote: `text-text-black font-medium` + `fontSize: clamp(18px, 2vw, 24px)`, `lineHeight: 1.6`
- Avatar: `rounded-full object-cover` 44×44px

### BottomCta

**File:** `components/homepage/BottomCta.tsx`

- Identical pattern to Hero — same classes, different heading text
