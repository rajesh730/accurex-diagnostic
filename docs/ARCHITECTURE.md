# Architecture

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide icons, IBM Plex Sans. All pages are prerendered as static HTML.

## Layers
Dependencies point one way:

`app` → `components` → `content` and `lib`

- `app` holds routes and metadata, and composes sections.
- `components/sections` are full blocks of a page. `layout` wraps every page. `ui` holds small shared parts.
- `content` is plain typed data. A CMS or API can replace it later without touching the design.
- `lib` is plain TypeScript with no React, so a backend can reuse it.

Only `layout/navigation.tsx`, `sections/enquiry-form.tsx` and `sections/sample-route.tsx` run in the browser.

## Enquiry form
`enquiry-form.tsx` → `validateEnquiry()` → `buildEnquiryMailto()` → the visitor's email app.

### Adding the backend
1. Add a Server Action or route handler that receives an `Enquiry`.
2. Run `validateEnquiry()` again on the server. Never trust the browser's check.
3. In `submit()` in `enquiry-form.tsx`, replace the mailto lines with that call, and add sending and failed states.
4. Change the button label and the note under it, which currently describe the email app.
5. Add spam protection and rate limiting.

## Replacing images
Put the file in `src/assets`, then change the import and the `alt` text in the component.

| Image | Used in |
| --- | --- |
| `hero-samples.webp` | `sections/hero.tsx`. Its background matches the `page` colour. A photo with its own background needs a rounded crop, like the one on About. |
| `about-tubes.webp` | `app/about/page.tsx`. Any photo works here. |
| `clinics-rack.webp` | `app/clinics/page.tsx`. Any wide photo works here. |
| `sample-tube.webp` | `app/patients/page.tsx`. The numbered markers are placed for this picture. |
| `journey-*.webp` | `content/sample-route.ts`, the four steps on Home and For clinics. Real photos can replace them, about 13:12 in shape. |
| `logo.png` | Brand and example report |

## Environment
`SITE_URL` is the public address, used in canonical links, the sitemap, share images and structured data. It is optional on Vercel, where the production domain is used when it is empty. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Commands
`npm run dev`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`
