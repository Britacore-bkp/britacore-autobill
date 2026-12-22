# AutoBill implementation roadmap

## Stage 1 — UI foundation
- [x] Next.js App Router and TypeScript scaffold
- [x] Dashboard, client directory and invoice list
- [x] Client and invoice entry form shells
- [x] Navigation for subscriptions, payments, reminders, tax and settings
- [x] Demo data clearly labelled as illustrative

## Stage 2 — Core data (next)
- [x] Supabase schema, migrations and row-level security
- [x] Owner authentication and protected routes
- [x] Client CRUD
- [ ] Service catalogue
- [ ] Subscription schedules and idempotent billing-cycle generation
- [ ] Invoice numbering and immutable invoice snapshots
- [ ] Payment ledger and partial allocations

## Stage 3 — Delivery
- [ ] PDF billing documents
- [x] Zoho Mail SMTP transport helper (Nodemailer; credentials from server environment)
- [ ] Configure and test Zoho SMTP credentials and verified sender
- [ ] Email templates and delivery logs
- [ ] Scheduled reminders with retry and deduplication
- [ ] Client-facing payment instructions

## Stage 4 — Compliance and reconciliation
- [ ] eTIMS reference capture and status
- [ ] Revenue and expense evidence register
- [ ] M-Pesa statement import and manual matching
- [ ] Daraja C2B callback integration after credentials and testing
- [ ] Tax-period exports; no automatic tax filing or unsupported tax advice

## Production requirements
- Secrets only in server-side environment variables
- Supabase RLS and least-privilege access
- Audit trail for invoice/payment status changes
- Idempotency keys for scheduled jobs and callbacks
- Backups, error monitoring and email suppression handling
- Test payment reconciliation and reminder schedules before live use
