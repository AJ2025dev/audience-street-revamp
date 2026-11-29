# Styling rules

- Define section palettes as semantic HSL tokens in `src/index.css`; scope inverse surfaces by overriding semantic foreground, border and muted tokens so nested content stays readable without per-element color overrides.
- Load external fonts through document-head links, not CSS imports, so the CSS compiler does not resolve remote URLs as local files.
- Home page is `src/components/PlumAmberHome.tsx`, a faithful port of the user's Plum & Amber design file with its inline styles; its layout classes live in a `@layer components` block in `src/index.css`. Why: user wanted to see their design exactly; tokenise only if they keep it.
- Contact forms open a `mailto:` to support@theaudiencestreet.com and store nothing. Why: matches the existing site; user hasn't asked for stored submissions.
