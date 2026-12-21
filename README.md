# Britacore AutoBill

Internal billing, recurring-invoice and payment-reconciliation workspace for Britacore Solutions.

## MVP foundation
- Client and service billing workspace
- Recurring billing configuration
- Invoice and payment tracking
- Email reminder workflow foundation
- Expense and tax-record preparation
- Kenyan Shilling (KES) defaults; configurable business identity

## Stack
Next.js App Router, TypeScript, Tailwind CSS. Supabase, Resend, scheduled jobs, Daraja C2B and eTIMS integrations are planned behind server-side adapters.

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment
See `.env.example`. Never commit credentials. Supabase service-role keys and email/API secrets must only be used server-side.

## Important accounting boundary
AutoBill is an operational billing and recordkeeping tool, not tax advice or a substitute for KRA eTIMS. A billing/proforma document is not represented as an eTIMS tax invoice. Record every business receipt and expense, regardless of payment account. Tax calculations are estimates pending review and annual filing.

## Initial build status
UI foundation and navigation are in place. Persistent database, authentication, PDF generation, email delivery, scheduled reminders, payment integrations and eTIMS integration remain to be implemented and tested before production use.
