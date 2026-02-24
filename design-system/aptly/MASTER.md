# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Aptly
**Generated:** 2026-02-24
**Category:** Education Technology

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary (Navy) | `#0A004A` | `--primary` |
| Secondary (Purple) | `#3B336E` | `--secondary` |
| Accent (Teal) | `#00BFC9` | `--accent` |
| Teal Light | `#4DD9E1` | `--teal-light` |
| Background | `#ffffff` | `--background` |
| Foreground | `#0A004A` | `--foreground` |
| Muted | `#DEF2F2` | `--muted` |
| Muted Foreground | `#6B7280` | `--muted-foreground` |
| Border | `#E0E0E8` | `--border` |
| Ring / Focus | `#00BFC9` | `--ring` |
| Destructive | `#EF4444` | `--destructive` |

**Color Notes:** Navy primary with teal accent. All text on white must meet WCAG AA 4.5:1 contrast. Never use `text-gray-400` on white backgrounds (2.9:1 fails); use `text-gray-500` (4.6:1) minimum.

### Typography

- **Heading Font:** Poppins (400-800)
- **Body Font:** Open Sans (300-700)
- **Mood:** Modern, professional, clean, corporate, friendly, approachable
- **Google Fonts:** Loaded via `<link>` in `index.html` with `preconnect`

**CSS Variables:**
```css
--font-sans: "Open Sans", ui-sans-serif, system-ui, sans-serif;
--font-heading: "Poppins", ui-sans-serif, system-ui, sans-serif;
```

### Style

**Style:** Modern Corporate / Glassmorphism accents

**Keywords:** Clean, polished, gradient accents, rounded corners, subtle shadows, smooth transitions, glassmorphism nav/overlays

**Best For:** Education platforms, SaaS, professional services, B2B/B2C hybrid

**Key Effects:**
- Smooth transitions (200-300ms)
- Rounded corners (`rounded-xl` to `rounded-3xl`)
- Subtle shadows with hover elevation
- Glassmorphism: `backdrop-blur-lg bg-white/95` for overlays
- Gradient accents: `bg-gradient-to-r from-accent via-teal-200 to-accent`
- `prefers-reduced-motion` respected globally

### Spacing

Uses Tailwind's default spacing scale. Key patterns:
- Section padding: `py-24 lg:py-32`
- Container: `container px-6 mx-auto`
- Card gaps: `gap-6`
- Component spacing: `gap-4` to `gap-8`

### Shadow Depths

| Level | Tailwind Class | Usage |
|-------|---------------|-------|
| Subtle | `shadow-sm` | Buttons, badges |
| Card | `shadow-xl shadow-gray-200/20` | Sticky sidebars, CTAs |
| Elevated | `shadow-2xl shadow-gray-200/50` | Images, featured content |
| Glow | `shadow-[0_0_30px_rgba(45,212,191,0.3)]` | Primary CTA buttons |

---

## Component Specs

### Buttons (`src/components/ui/button.tsx`)

- Uses CVA with variants: `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
- Base includes: `cursor-pointer`, `active:scale-[0.98]`, `duration-200`
- Default variant: `shadow-sm hover:shadow-md`
- CTA buttons: `rounded-full` with larger padding (`px-10 py-7`)
- Specific transition properties for performance

### Cards (`src/components/ui/card.tsx`)

- Uses CVA with variants: `default`, `interactive`
- Base includes: `overflow-hidden`, `rounded-xl`
- Interactive variant: `hover:shadow-lg hover:-translate-y-0.5 hover:border-accent/30 transition-all duration-300`
- Use `variant="interactive"` for clickable cards inside `<Link>` elements

### Badges (`src/components/ui/badge.tsx`)

- Course type badges use background tints: `bg-primary/10`, `bg-accent/10`, `bg-secondary/10`
- No visible border (`border-0`)

### Breadcrumbs (`src/components/ui/breadcrumb.tsx`)

- Pattern: `Home > Section > Current Page`
- Uses ChevronRight separator
- Current page truncated at 200px

### Skeleton (`src/components/ui/skeleton.tsx`)

- `animate-pulse rounded-md bg-muted`
- `PageSkeleton` for route-level loading states

---

## Page Patterns

### Homepage (`src/pages/HomePage.tsx`)

1. Full-viewport hero with animated gradient mesh background
2. Partner logos marquee (auto-scrolling, grayscale → color on hover)
3. Stats/social proof bar (4-column grid)
4. Course catalog grid (3-column, Card `variant="interactive"`)
5. Services showcase (alternating image/text layout)
6. About section (image + text grid, team grid)
7. Final CTA (dark navy background)

### Detail Pages

- Breadcrumb navigation at top
- Sticky sidebar CTA on course pages
- "You might also like" related content grid on course pages

### Contact Page

- Formspree integration for form submission
- State machine: `idle | submitting | success | error`
- Client-side validation with inline error messages
- Success: animated checkmark + thank you message

---

## Animation Patterns

### Shared fade-up pattern:
```tsx
const fadeUpParams = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
}
```

### Page transitions:
- `AnimatePresence mode="wait"` keyed on `pathname`
- `opacity: 0→1`, `y: 8→0`, duration 200ms

### Mobile menu:
- `AnimatePresence` + `motion.div` fade/slide
- Staggered link entry: `delay: index * 0.05`
- `backdrop-blur-lg bg-white/95`

---

## Accessibility

- Skip-to-content link in Layout
- `id="main-content"` on `<main>`
- Focus-visible styles: `focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`
- `prefers-reduced-motion: reduce` disables all animations globally
- `MotionConfig reducedMotion="user"` wraps Framer Motion
- Minimum text contrast: 4.6:1 (`text-gray-500` on white)
- All images have `alt` attributes
- `aria-label` on icon-only buttons
- Breadcrumb `nav` with `aria-label="Breadcrumb"`

---

## Anti-Patterns (Do NOT Use)

- ❌ `text-gray-400` on white backgrounds (fails WCAG AA)
- ❌ Emojis as icons — use Lucide React icons
- ❌ Missing `cursor-pointer` on clickable elements
- ❌ Layout-shifting hovers — use `translate` not `margin`/`padding`
- ❌ Instant state changes — always use transitions (150-300ms)
- ❌ Invisible focus states — always add focus-visible ring
- ❌ Multiple conflicting `:root` blocks — single source of truth in `@layer base`
- ❌ System fonts without fallbacks — use CSS variable font stacks
- ❌ `transition-all` on complex elements — use specific properties
- ❌ Hard `border-t` section dividers — use gradient lines

---

## Pre-Delivery Checklist

- [ ] No emojis used as icons (use Lucide React)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Text contrast 4.5:1 minimum on all backgrounds
- [ ] Focus-visible styles on all interactive elements
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbar
- [ ] No horizontal scroll on mobile
- [ ] All images have `loading="lazy"` (below fold) and `decoding="async"`
- [ ] All images have `onError` fallback handlers
- [ ] Form states handled (idle, submitting, success, error)
- [ ] Breadcrumbs on detail pages
- [ ] Page transitions working via AnimatePresence
