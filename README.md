# MJ Travel & Tours (`https://mjtravelandtours.com`)

Production web application for **MJ Travel & Tours** covering Domestic Tours in Pakistan, Umrah Packages, International Tours, Visa Policy Guidance, Inquiry Capture, and an Agency Content & Inquiry Portal (`/admin`).

## Local Development

```bash
npm install
npm run dev
```

The Express + Vite server runs on `http://localhost:3000`.

## Environment Configuration

Copy `.env.example` to `.env` and configure:

- `ADMIN_PASSCODE`: Passcode for `/admin`. If left blank, the first visitor to `/admin` can claim an admin password via the setup form (`scrypt`-hashed on the server).
- `SESSION_SECRET`: HMAC signing key for admin sessions (defaults to a random 32-byte key on startup).
- `WHATSAPP_NUMBER`: Verified agency WhatsApp number in digits-only international format (e.g. `923001234567`). Direct WhatsApp links appear only after configuring a verified number here or in `/admin`.
- `CONTACT_EMAIL` + `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`: Required to forward submitted customer inquiries via email. Without SMTP credentials, inquiries are still saved securely to `data/inquiries.json` and viewable in `/admin`, and the UI honestly notifies the user that automated email forwarding is not yet configured.

## Production Build & Deployment

```bash
npm run build
npm start
```

- **Full-Stack Hosting (Cloud Run / Node 22+)**: `npm run build` compiles the frontend into `dist/` and `npm start` runs `node server.ts` on port `3000`.
- **Vercel Deployment**: `vercel.json` configures SPA rewrites for all client routes. Connect your repository in Vercel, point your custom domain `mjtravelandtours.com`, and configure backend inquiry forwarding or environment secrets as needed.
