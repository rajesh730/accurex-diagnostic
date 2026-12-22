# Deployment

Hosted on Vercel. No settings are needed: Vercel detects Next.js and uses Node.js 24 from `package.json`.

## Deploy
**With GitHub (every push goes live):** push this folder to a private GitHub repository, then import it at https://vercel.com/new.

**From this computer:**
1. `npx vercel` creates a preview to check
2. `npx vercel --prod` puts it live

## Own domain
1. Add it in Vercel under Project, Settings, Domains, and create the DNS records shown there.
2. Set the environment variable `SITE_URL`, for example `https://example.com`, for Production.
3. Redeploy. The address is built into the pages.

## After going live
- Open `/sitemap.xml` and check that the addresses are the real domain.
- Try the phone link and the contact form on a phone.
- Add the site to Google Search Console and submit the sitemap.
- Put the address on the lab's Google Business Profile.

## Security headers
Set in `next.config.ts`. The content security policy blocks anything from other websites. An embedded map, analytics or chat needs its domain added there first.
