They Krave For Me Radio — GitHub + Netlify Starter
================================================

What's included:
- Vite + React app skeleton
- Stripe price IDs wired (client redirect)
- Cart, store pages, downloadable mixtape placeholders
- Netlify Function template for creating Stripe Checkout Sessions (server-side)
- Netlify deploy config

Important:
- THIS REPO DOES NOT CONTAIN SECRET KEYS. Add STRIPE_SECRET in Netlify env vars to enable server-side Checkout Sessions.
- For digital downloads (mixtapes) configure Stripe Checkout success_url to point to a secure hosted download page or implement a webhook.

Quick start:
1. npm install
2. npm run dev
3. Deploy to Netlify: connect repo, set build command and environment variables.

Files of interest:
- src/App.jsx -> main React app
- src/storeData.js -> product price IDs you provided
- netlify/functions/create-checkout-session.js -> serverless function template (needs STRIPE_SECRET)
