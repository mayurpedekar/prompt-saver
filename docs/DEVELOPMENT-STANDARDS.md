# Development Standards
- Astro static output default; TypeScript strict; Tailwind v4 CSS-first (`@import "tailwindcss"`, `@theme` tokens, `@tailwindcss/vite`); no v3 config unless genuinely necessary.
- Native Astro components first; minimal client JS; React only with proven need.
- Semantic HTML, accessible forms/buttons/labels, keyboard navigation, visible focus, touch-friendly targets, reduced-motion support, loading/error states, layout stability (no CLS), mobile-first responsive.
- Consistent spacing/typography/color token system; reusable components; minimal custom CSS.
- Performance: optimised images, lazy loading where apt, small bundles, Core Web Vitals budgets checked with `web-perf` skill in audit phases.
- Structure: src/pages, src/components, src/layouts, src/lib (pure logic), src/content, public.
