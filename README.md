# FindIt – Full-stack Campus Lost & Found

## Included
- Express/Node.js API and responsive web UI
- MongoDB persistence via Mongoose (single state document; suitable for student demo scale)
- Email OTP registration (10-minute expiry, hashed OTP, verified account required to log in)
- Cloudinary image hosting (images are uploaded to hosted storage, not local disk)
- JWT authentication, bcrypt password hashing, rate-limited auth endpoints, Helmet security headers
- Lost/found reporting, keyword/college/type search, transparent rule-based matching, QR links
- Student dashboard, claims and owner approval, notifications, admin moderation endpoints/UI

## Required external services (you must create accounts and supply credentials)
This project is integration-ready, not pre-connected to your accounts:
1. MongoDB Atlas: create a free cluster and database user; copy the Node.js connection string into `MONGODB_URI`.
2. Cloudinary: copy cloud name, API key and secret into the three `CLOUDINARY_*` variables.
3. Email SMTP: configure a provider SMTP credential. For Gmail, use 2-step verification and an App Password; do not use your normal Gmail password. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`.
4. Create a strong random `JWT_SECRET` of at least 32 characters.
5. Copy `.env.example` to `.env`, fill every value, and never share or commit `.env`.

## Local setup
- Install Node.js LTS.
- Run `npm install`
- Copy `.env.example` to `.env` and fill credentials.
- Run `npm start`
- Open `http://localhost:5000`
- Check `http://localhost:5000/api/health`; it reports MongoDB, Cloudinary configuration and SMTP configuration status.

On first start, the app seeds the three demo colleges into MongoDB if no state document exists. Existing `data.json` is used only as a one-time seed when MongoDB has no app state. Once MongoDB has been initialized, MongoDB is the source of truth.

## Important deployment steps
- Deploy the Node app to a Node-compatible host (Render/Railway/Fly.io or equivalent).
- Set all `.env` values in the host's secret/environment settings. Do not upload `.env`.
- Set `NODE_ENV=production`, `PORT` is supplied by most hosts.
- Configure the host's health check as `/api/health`.
- Add your production domain to Cloudinary allowed settings if you restrict uploads.
- Use HTTPS and test OTP delivery, image upload, restart persistence, claims and admin flows before public launch.
- Provision the first admin securely. Do not expose public admin signup. Register and verify an account, then run `npm run promote-admin -- your-verified-email@example.com` from a trusted local terminal with the production `MONGODB_URI` configured in `.env`. Sign out and sign in again so the admin token is refreshed.

## Recent reliability fixes
- OTPs use cryptographically secure random generation, expire after 10 minutes, and are limited to five verification attempts.
- OTP resend has a one-minute cooldown.
- Duplicate pending claims are blocked; a claim decision can only be applied once, preventing duplicate reward points.
- Shared QR links now open the matching report details.
- Added sign-out control and aligned the registration password minimum with backend validation.

## Known limitations / truth in presentation
- Matching is rule-based similarity scoring, not trained AI/ML.
- Email OTP is implemented, but email delivery depends on valid SMTP credentials and provider deliverability.
- Cloudinary permanent image storage depends on valid Cloudinary credentials and account limits.
- This version uses a single MongoDB document for application collections. This is simple for a college demo, not a large-scale production schema.
- No real-time push notifications, full Hindi translation, password reset, audit trail, or independent security audit.
- Admin role must be provisioned securely by the project owner; never make a public admin registration form.
- Do not upload sensitive identity documents or expose private claim proof publicly.

## Demo flow
1. Register with an email address you can access; enter the emailed OTP.
2. Sign in and create Lost and Found reports.
3. Search and inspect possible matches / QR.
4. Use a second account to submit a claim; item owner approves/rejects in dashboard.
5. Use the separately provisioned admin account to show moderation.

## Before claiming it is live
A ZIP is not a live website. You must configure real service credentials and deploy the server. Run the health endpoint and end-to-end tests after deployment. Never put database passwords, SMTP passwords, Cloudinary secrets or JWT secrets in screenshots or source control.


See `DEPLOYMENT-CHECKLIST.md` for the exact MongoDB Atlas, Cloudinary, SMTP, Render and admin setup steps.
