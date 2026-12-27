# GitHub Pages deployment

The portfolio frontend is built as a static Next.js export and deployed to GitHub Pages by `.github/workflows/deploy-pages.yml`.

## 1. Deploy the email backend

Import this repository into Vercel as a separate project and set its **Root Directory** to `backend`. Add these Vercel environment variables:

- `GMAIL_USER`: `tamilmarantwebdep@gmail.com`
- `GMAIL_APP_PASSWORD`: a current Google App Password
- `CONTACT_EMAIL`: `tamilmarantwebdep@gmail.com`
- `ALLOWED_ORIGINS`: `https://tinojanwebdev.github.io,http://localhost:3000`

After deploying, copy the backend URL and add `/api/contact` to it.

## 2. Connect the frontend to the backend

In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and create:

- Name: `NEXT_PUBLIC_CONTACT_API_URL`
- Value: the full backend URL ending in `/api/contact`

This is a public endpoint URL, not a secret. The Gmail credentials stay in the Vercel backend settings.

## 3. Enable GitHub Pages

In the GitHub repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow deploys every push to `main`.

The site URL will be `https://tinojanwebdev.github.io/portfoliobio/`.
Contact backend configured.
