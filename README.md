# Md. Zain Shaikh — Portfolio

A Next.js portfolio adapted from the supplied reference. It includes career history, project links, LinkedIn updates, and a downloadable résumé.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To test the production build, run `npm run build`, then `npm start`.

Project details and social links live in `src/data/portfolio.ts`. LinkedIn cards use text links into the public profile because individual post URLs were unavailable. The contact form opens a draft in the visitor's email app. GitHub stats use the public GitHub API.

The supplied résumé is served from `public/resume.pdf` and includes the phone number on the original PDF. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL if you publish the site and want a sitemap.
