# Plainledger

Next.js + TypeScript + Tailwind. Articles are Markdown files in `content/articles/`. No database, no paid services.

## Run it

Needs Node 22 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # content checks, calculator tests, production build

## Put it on GitHub

1. Create a new empty repository at github.com.
2. In this folder:

        git init
        git add .
        git commit -m "Initial site"
        git branch -M main
        git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
        git push -u origin main

3. After the first `npm install`, commit `package-lock.json` too.

## Deploy on Vercel

Import the repository at vercel.com, keep the Next.js defaults, add the variables from `.env.example`, and deploy. Redeploy after changing variables.
Check Vercel's current plan terms: its free Hobby plan has been limited to non-commercial use, so a site with ads or affiliate links may need a paid plan.

## Publish an article

1. Copy `content/articles/_template.md` to `content/articles/your-url-slug.md`.
2. Fill in every field. Verify each figure against its source.
3. Set `draft: false`. Run `npm run build` (or let Vercel run it) and fix anything it reports.
4. Commit and push. Vercel redeploys automatically. You can also do this in GitHub's web editor.

Optional image: put it in `public/images/`, then set `image: /images/name.jpg` and `imageAlt`.
`featured` and `popular` are your editorial picks. When changing an article materially, set `updated`.

## Edit the brand

Name, author and categories are in `lib/site.ts`; policy pages in `lib/pages.ts`; colors in `app/globals.css`.

## Before launch

- [ ] Replace the working name and confirm domain and trademark availability
- [ ] Name a real author, or keep the organization byline
- [ ] Have a lawyer review the privacy, terms and disclaimer pages
- [ ] Connect both forms and send a test through each
- [ ] Publish approved articles
- [ ] Check all external links, mobile layouts and Lighthouse scores
- [ ] Set `NEXT_PUBLIC_SITE_URL` and `SITE_INDEXABLE=true`, then submit the sitemap in Google Search Console
