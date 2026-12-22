# Design

- **Product:** a lab that tests samples for Kathmandu's polyclinics and for walk-in patients
- **Character:** exact, steady, neighbourly
- **World:** sample tubes, barcode labels, printed reports, the lab's letterhead
- **Moments:** the tube rack in the hero, the four pictures that follow one sample, and the report on letterhead
- **Signature:** the logo's sweep, an indigo curve with a thin copper line. It closes the hero and becomes the double rule of the report and footer. Use it nowhere else.

## Colour
Tokens are in `src/app/globals.css`.

- **Indigo** (from the logo) marks the main action and one large panel per page.
- **Copper** (from the logo) is for lines and shapes. It fails contrast as small text, so use `copper-ink` for text.
- In pictures, the single copper cap is the sample being followed. Keep this in every new picture.
- **Neutrals** carry a slight indigo tint. Text has three roles: `ink`, `ink-2`, `ink-3`.
- **Danger** is only for errors and out-of-range results.

## Type
IBM Plex Sans in 400 and 500, with 600 for the brand name only. It is exact without feeling cold, and has a Devanagari sibling for a Nepali version.

## Layout
- `shell` is the page container, 80rem wide.
- Left aligned, uneven columns. Avoid rows of identical cards.
- Buttons and inputs are 48px tall with an 8px radius. Panels have a 16px radius.

## Motion
Colour changes on hover and a small press on buttons. Nothing loops. The one scroll effect is the sample journey, where the picture fades to match the step being read.

## References
Lab sites studied on 22 December 2026: Thriva (a fixed picture that changes with each step), Labcorp OnDemand (the story of one sample), Dr Lal PathLabs, Synlab, Unilabs (real things beside short text). Use the ideas, never their images or text.

## Avoid
Abstract diagrams for real processes. The owner rejected a line with dots and a large tube diagram, and prefers real-looking scenes.


Gradients, glows, glass, emoji, uppercase labels, badge pills above headlines, icon card grids, stock doctors, unverified numbers.
