# Md. Zain Shaikh — Portfolio

A Next.js portfolio adapted from the supplied reference. It includes career history, project links, LinkedIn updates, and a downloadable résumé.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To test the production build, run `npm run build`, then `npm start`.

Project details and social links live in `src/data/portfolio.ts`. The contact form opens a prefilled Gmail draft in a new tab for the visitor to review and send. Visitors can also download the same draft as an .eml file. GitHub stats use the public GitHub API.

The supplied résumé is served from `public/resume.pdf` and includes the phone number on the original PDF. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL if you publish the site and want a sitemap.

## Featured LinkedIn posts

Edit the four URLs in `src/data/linkedin.ts` in newest-first order. Paste a LinkedIn post URL, an embed URL, or a `https://lnkd.in/p/...` share link. LinkedIn supplies the content for each embeddable public post. Every card also links directly to the post. Redeploy after updating the list on a hosted site.

## GitHub activity

GitHub data refreshes when the portfolio opens and every five minutes while visible. Stars and forks are totaled across all pages of public repositories.
