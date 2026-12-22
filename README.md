# Britacore AutoBill

Internal billing, recurring-invoice and payment-reconciliation workspace for Britacore Solutions.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth and Postgres.

## Supabase setup
1. Create a Supabase project.
2. In the SQL Editor, run migrations in order: `supabase/migrations/0001_initial_schema.sql`, then `supabase/migrations/0002_client_integrity.sql`.
3. In Project Settings → API, copy the Project URL and anon/public key.
4. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. In Supabase Authentication → URL Configuration, set the Site URL to your app URL and add local/preview/production redirect URLs.
6. Start the app with `npm install` and `npm run dev`.
7. Open `/login`, register your business name, email and password, then confirm your email. Add `http://localhost:3000/auth/callback` and your deployed `/auth/callback` URL to Supabase Authentication → URL Configuration → Redirect URLs.
8. Sign in. Unauthenticated visitors are redirected to `/login`; successful sign-in opens the live dashboard.

## Environment
Never commit credentials. The Supabase anon key is designed for client use when Row Level Security is enabled. The service-role key must remain server-only and is not needed for this client-management milestone.

## Current functionality
- Supabase email/password sign-up and sign-in.
- Session refresh middleware.
- Authenticated client directory backed by Postgres.
- Create, edit and archive client records (archive retains billing history).
- Row Level Security scopes client records to the authenticated owner.


## Zoho Mail SMTP
AutoBill uses Zoho Mail SMTP through Nodemailer for outgoing application email. It does not use Resend.

Set these server-side values in your deployment environment (and locally in `.env.local`):
- `SMTP_HOST`: use the exact outgoing server shown in Zoho Mail. Paid organisation mailboxes with a custom domain commonly use `smtppro.zoho.com`; personal/free organisation accounts commonly use `smtp.zoho.com`.
- `SMTP_PORT`: `587` (STARTTLS) or `465` (SSL).
- `SMTP_SECURE`: `false` for port 587; `true` for port 465.
- `SMTP_USER`: full Zoho mailbox address.
- `SMTP_PASSWORD`: Zoho password or application-specific password when required.
- `SMTP_FROM_EMAIL`: sender address associated with the authenticated Zoho mailbox.
- `SMTP_FROM_NAME`: sender display name, e.g. Britacore Solutions.

Zoho's server hostname can vary by account type and data centre. Confirm the exact value in Zoho Mail → Settings / Server Configurations Details. Keep SMTP credentials out of Git and browser bundles. The server-side mail helper is `lib/email.ts`; actual invoice/reminder sending workflows are still to be implemented and tested.

## Accounting boundary
AutoBill is an operational billing and recordkeeping tool, not tax advice or a substitute for KRA eTIMS. A billing/proforma document is not represented as an eTIMS tax invoice. Record every business receipt and expense, regardless of payment account.

## Not yet implemented
Invoice generation, subscriptions, PDF output, email delivery, scheduled reminders, M-Pesa reconciliation and eTIMS integration. This milestone has not yet been installed, built or runtime-tested.
