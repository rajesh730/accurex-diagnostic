# Project map

```
Logo.png                    original logo from the owner
docs/                       project knowledge, start at README.md
tests/                      tests for src/lib
next.config.ts              Next.js settings and security headers
src/
  app/                      routes only
    layout.tsx              font, metadata, header and footer
    globals.css             brand tokens
    page.tsx                /
    about/page.tsx          /about
    clinics/page.tsx        /clinics
    patients/page.tsx       /patients (#tests is the test guide)
    contact/page.tsx        /contact (?topic=clinic preselects clinic)
    not-found.tsx           404
    error.tsx               shown when a page fails
    sitemap.ts, robots.ts   search engines
    icon, apple-icon, opengraph-image
  content/                  facts and copy as data
    site.ts                 name, phone, email, address, hours, navigation
    sample-route.ts         the four stops of a sample
    common-tests.ts         general test guide, not the lab's menu
    preparation.ts          advice for patients, parts of a tube
    clinics.ts              first call topics, sample checklist
    faq.ts                  questions and answers
    example-report.ts       made-up report values and explanations
  components/
    layout/                 brand, header, navigation, footer
    sections/               hero, sample route, two ways, read report, tests preview, new lab, faq, visit band, enquiry form
    ui/                     button link, sweep curve, email text
  lib/enquiry.ts            form validation and mailto builder
  lib/site-url.ts           public address of the site
  assets/                   images imported by components
```

| To change | Edit |
| --- | --- |
| Phone, email, address, hours | `src/content/site.ts` |
| Colours, type sizes | `src/app/globals.css` |
| Menu links and sitemap | `navigation` in `src/content/site.ts` |
| Order of Home sections | `src/app/page.tsx` |
