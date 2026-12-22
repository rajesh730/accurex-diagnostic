# Rules

## Facts
1. Never invent business facts: no tests offered, prices, hours, accreditations, staff, patient numbers, turnaround times or reviews unless the owner confirmed them.
2. Business facts live only in `src/content/site.ts`. Components read them from there.
3. Example medical data is labelled as made up. Real patient data never enters this repo.

## Code
4. Read the matching guide in `node_modules/next/dist/docs/` before using a Next.js API. This version differs from older ones (see `AGENTS.md`).
5. Server components by default. Add `"use client"` only for state or browser APIs.
6. Pages compose sections. Logic without UI goes in `src/lib` and gets a test in `tests`.
7. Use the tokens in `src/app/globals.css`. No hex colours in components.
8. No new dependency when a few lines of code will do.

## Design and copy
9. Follow [DESIGN.md](DESIGN.md) and use the `unslop` skill for any new screen.
10. Plain words, sentence case, no exclamation marks, no hype, no emoji.
11. One primary action per section. For patients it is the phone call.

## Before calling work done
12. Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`.
13. Look at the page at 360, 768, 1024, 1440 and 1920 wide, and use it with the keyboard.
14. Update [PHASES.md](PHASES.md), [MEMORY.md](MEMORY.md) and [PROJECT_MAP.md](PROJECT_MAP.md) if they changed.
