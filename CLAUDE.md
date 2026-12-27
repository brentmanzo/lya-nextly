# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for LYA Dynamics (HVAC and air filtration, Philippines), adapted from the open-source Nextly template. `README.md` is still the upstream template's and describes nothing specific to this site.

## Commands

```bash
npm run dev        # dev server
npm run build      # production build, includes type checking
npm run start      # serve the production build
npx tsc --noEmit --incremental false   # type check only (without the flag it leaves an untracked tsconfig.tsbuildinfo)
```

- There is no test suite.
- `npm run lint` currently crashes with "Converting circular structure to JSON": `eslint-config-next` 16 is incompatible with the ESLint 8 / `.eslintrc` setup. Use the build or type check to validate changes.
- Both `package-lock.json` and `yarn.lock` are committed; dependency changes need to keep them in sync.

## Environment

`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (in the gitignored `.env.local`) is required for the contact form. If it is missing, `ContactForm.tsx` falls back to an empty string, so the build succeeds but submissions fail. There is no backend; the form posts to Web3Forms from the browser.

## Architecture

Next.js App Router with a single static route. `src/app/layout.tsx` supplies fonts, theme provider, navbar and footer; `src/app/page.tsx` composes the page from section components.

**Navigation** is by in-page anchors. The section `id`s (`services` in `Services.tsx`, `company` in `Benefits.tsx`, `faq` in `Faq.tsx`, `contact` in `Cta.tsx`) must match the `navigation` arrays in both `Navbar.tsx` and `Footer.tsx`.

**Content** lives in:
- `src/components/data.js`: filter types, HVAC service groups, approach steps, contact details
- `Faq.tsx`: the `faqdata` array at the bottom of the file
- the section components: headings and intro lines
- `public/company-profile.pdf`: target of the hero's "Company profile" button

`Intro.tsx` is the opening screen: the hero tagline alone on white until the hero photo and fonts are ready, then it travels onto the matching words in the `h1`. `.intro__tagline` must keep the same type styles as the `h1`, or the landing will jump.

`Airflow.tsx` draws the hero's animated air lines on a 2D canvas from the colour tokens: white lines over the hero photograph, tangled on the left and even on the right. It pauses off screen and under reduced motion. Water imagery was removed on purpose (wrong industry).

**Unused template components**: `Container`, `SectionTitle`, `Testimonials`, `Video`, `PopupWidget`, `DarkSwitch`, `DisclosureClient` and `src/types.ts` are not imported anywhere.

## Styling

The look is the Hallmark "Refract" theme, light only. Components use plain CSS classes from `src/app/globals.css`; Tailwind CSS v3 utilities are also available.

- `src/app/tokens.css` is the single source for colors, fonts, type sizes, spacing and radii. `tailwind.config.ts` only points at those tokens.
- `tokens.css`, `preflight.css` and `base.css` are imported into `layer(base)` at the top of `globals.css`, above the `@tailwind` directives. Moving them out of the layer or below the directives breaks the responsive token overrides.
- `next-themes` puts a `light` class on `<html>`, so never define a `.light` CSS class.
- `css/tailwind.css` is a template leftover that is not imported.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
