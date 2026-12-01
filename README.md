# iToolPro site

Next.js + TypeScript + Sanity, hosted on Netlify.

## Local
    npm install
    cp .env.example .env.local   # add your Sanity project ID
    npm run dev                  # site at :3000, CMS studio at :3000/studio

## Deploy (Netlify)
1. Push this repo to GitHub.
2. Netlify > Add new project > Import from Git > pick the repo (build settings are in netlify.toml).
3. Site settings > Environment variables: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET=production, NEXT_PUBLIC_SITE_URL.
4. In Sanity (sanity.io/manage > API > CORS origins) add the Netlify URL and your domain, with credentials allowed, so /studio works.
5. Add the itoolpro.com domain under Netlify > Domain management.
