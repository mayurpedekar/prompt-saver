# Tool Development Standards
- Accurate, independently testable calculations; formulas sourced/verified, never fabricated.
- Calculation logic in pure TypeScript modules under `src/lib/`, separated from UI; unit tests incl. empty, invalid and extreme inputs.
- Explicit input validation with clear, accessible error messages; predictable rounding/precision, stated in UI where it matters.
- Mobile-friendly controls, accessible labels and results (aria-live where apt), keyboard operable.
- Client-side processing wherever practical; privacy-friendly (no data leaves the browser unless the tool requires it and says so).
- Fast execution, minimal JS, reusable tool components, no unnecessary external API dependencies.
- Each tool page: unique SEO metadata, how-it-works explanation, examples, FAQs only if genuine, internal links to related tools.
