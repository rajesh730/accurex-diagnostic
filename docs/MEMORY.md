# Memory

## The business (from the owner, 22 December 2026)
- Accurex Diagnostic is a diagnostic lab with advanced machines.
- It collects samples from polyclinics and clinics that lack such equipment, tests them and returns the results to the clinic.
- It also serves walk-in patients.
- The company is newly established (owner, 22 December 2026). No opening date given.
- Address, phone, email and tagline come from the letterhead and are in `src/content/site.ts`.

## Decisions
| Decision | Reason |
| --- | --- |
| Frontend only for now | Owner's request. Backend comes later. |
| Started with Home, About and Contact, then added For clinics and For patients | Owner asked for more content. The two audiences need different answers. |
| The site says openly that the lab is new | True, and there are no numbers or reviews to show. |
| Calling is the main action | The phone works today, online booking does not exist. |
| Contact form opens the visitor's email app | Works without a backend and does not pretend to send. |
| Clinics get the larger panel on Home | They were described first, as the lab's main flow. This is our assumption. |
| The sample journey is four pictures following one copper-capped tube | Owner rejected a line with dots and a large tube, and asked for lab websites as reference (22 December 2026). |
| Do not change the header | Owner said it is awesome (22 December 2026). The top of Home is treated the same way. |
| Light theme only | Matches the white letterhead. |
| Hero and About pictures are 3D renders | No photos were available. They can be replaced. |
| Footer credits Infobytes Nepal with a link | Owner's request. The address is infobytesnepal.com, with one "p". |
| Hosting is Vercel | Owner, 22 December 2026 |

## Waiting on the owner
- [ ] The image they are editing (see "Replacing images" in [ARCHITECTURE.md](ARCHITECTURE.md))
- [ ] Opening hours, then set `hours` in `site.ts`
- [ ] The lab's own Google Maps link, then set `mapsUrl`. It currently opens the Sankhamul area.
- [ ] Final domain, then set `SITE_URL` in Vercel
- [ ] List of tests, prices and turnaround time, for a tests page
- [ ] Licence or accreditation details, if they should be shown
- [ ] Lab staff check the medical guidance: `common-tests.ts`, `preparation.ts`, `clinics.ts`
- [ ] Staff can answer the five questions listed on About
- [ ] Owner approves the "why we started" wording in `new-lab.tsx`, which is our phrasing
- [ ] Check the example report on Home (generic adult male ranges, not the lab's own)
