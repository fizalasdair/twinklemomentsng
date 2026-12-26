# Twinkle Moments NG

Kids party booking site for Enugu, Nigeria. Vite + React static site with a Vercel serverless booking endpoint (`api/booking.js`). No external API keys required; booking confirmation continues on WhatsApp (+234 704 978 0829).

## Run locally
```bash
npm install
npm run dev     # site only; /api needs Vercel (see below)
npm run build   # production build to dist/
npx vercel dev  # full local run including /api/booking
```

## Deploy (GitHub → Vercel)
1. Create GitHub repo **twinklemomentsng** (empty, no README), then:
   ```bash
   git remote add origin https://github.com/<your-username>/twinklemomentsng.git
   git push -u origin main
   ```
2. On vercel.com: **Add New → Project → Import** the `twinklemomentsng` repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`. No environment variables needed.
4. Deploy. To get `twinklemomentsng.vercel.app`, name the Vercel project **twinklemomentsng** (Project → Settings → General → Project Name) — availability depends on the name being free.
5. Every future `git push` auto-deploys.

## How booking works
Form validates name, Nigerian phone and future date in the browser and again in `api/booking.js`, returns a booking reference, total and 50% deposit, plus a pre-filled WhatsApp link to the business number. The endpoint also emails the booking details via FormSubmit AJAX to fizyalasdair@hotmail.com and returns `notified: true/false`; the success screen tells the customer honestly whether the email went through or whether they still need to tap WhatsApp to send it. Note: FormSubmit sends a one-time activation email to that inbox on first use — the inbox owner must click its confirmation link before booking emails are delivered. No database is configured.
