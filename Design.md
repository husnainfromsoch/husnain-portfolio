# Vision Craft by Husnain — Design system

## Mission
Token-driven UI guidance for Husnain's personal portfolio: consistent, accessible and fast to change.
Visual foundations are taken from a reference site (colours, type, radius, shadow, motion only).
No text, images or branding from the reference are used.

## Brand
- Product/brand: Vision Craft by Husnain
- Audience: small business owners in Sweden, UAE, US and Estonia
- Product surface: personal portfolio / marketing site

## Style Foundations
- Visual style: warm, calm, editorial. Solid colours only, no gradients.
- Heading font: `Source Serif 4` (bold/semibold, tight tracking) on every h1–h3 via `font-display`; logo wordmark bold + italic
- Handwriting font: `Gochi Hand` via `font-hand`, only for short margin notes in `--accent-text`
- Body font: `font.family.primary=Hanken Grotesk`, `font.family.stack=Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif`, `font.size.base=18.4px`, `font.weight.base=400`, `font.lineHeight.base=30.36px`
- Colour palette (CSS variables in `src/app/globals.css`):
  - `--ink` #14343A — main text (deep teal)
  - `--muted` #3B4C50 — secondary text
  - `--paper` #F5F1E9 — page background (cream)
  - `--card` #FFFDF8 — card surfaces
  - `--accent-soft` #E9E2D4 — soft blocks, alternate sections
  - `--accent` #E55E34 — buttons, highlights (orange)
  - `--on-accent` #0B1D21 — text on orange (white fails contrast)
  - `--accent-text` #B8441F — small orange text on cream
  - `--black` #0B1D21 — dark sections
  - `--line` #DDD5C6 — borders
- Radius: `radius.xs=4px` (small elements), `radius.pill=999px` (buttons, badges), `radius.large=40px` (image cards)
- Shadow: `shadow.1=0 2px 4px rgba(43,39,35,.05), 0 30px 60px -30px rgba(43,39,35,.28)`
- Motion: `instant=180ms`, `fast=200ms`, `normal=250ms`, `slow=300ms`, `slower=800ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
