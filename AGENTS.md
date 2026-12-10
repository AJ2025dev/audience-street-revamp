# Styling rules

- Define section palettes as semantic HSL tokens in `src/index.css`; scope inverse surfaces by overriding semantic foreground, border and muted tokens so nested content stays readable without per-element color overrides.
- Load external fonts through document-head links, not CSS imports, so the CSS compiler does not resolve remote URLs as local files.
- Home page stays in `src/components/PlumAmberHome.tsx` while previewing uploaded colour variants; changed palette values use scoped semantic HSL tokens in `src/index.css`, retaining the uploaded layout and existing enquiry/legal behaviour. Why: colour previews must not replace working site content or functionality.
- Contact forms open a `mailto:` to support@theaudiencestreet.com and store nothing. Why: matches the existing site; user hasn't asked for stored submissions.
- Serve the corrected site logo from `public/assets/tas-logo.png` and reference `/assets/tas-logo.png` everywhere; derive public tab/touch icons from it. Why: keeps the requested logo URL stable without build fingerprinting.
