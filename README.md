# Md. Zain Shaikh — Portfolio

A Next.js portfolio adapted from the supplied reference. It includes career history, project links, LinkedIn updates, and a downloadable résumé.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To test the production build, run `npm run build`, then `npm start`.

Project details and social links live in `src/data/portfolio.ts`. The contact form opens a draft in the visitor's email app. GitHub stats use the public GitHub API.

The supplied résumé is served from `public/resume.pdf` and includes the phone number on the original PDF. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL if you publish the site and want a sitemap.

## Live feeds

The portfolio checks GitHub and LinkedIn when opened and every five minutes while visible. GitHub uses public account data and totals stars and forks across all pages of public repositories.

To connect a personal LinkedIn feed, set these server-side variables in `.env.local` or your hosting environment and restart the server:

- `LINKEDIN_ACCESS_TOKEN` — a member OAuth token with approved `r_member_social` access. Renew the token when it expires.
- `LINKEDIN_PERSON_URN` — the authenticated member's person URN, in the form `urn:li:person:<id>`.
- `LINKEDIN_API_VERSION` — a supported LinkedIn API version in YYYYMM format.

The feed selects the four newest public posts by creation date. Without a connected account, visitors can open the LinkedIn activity page. See [LinkedIn Posts API](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api).
