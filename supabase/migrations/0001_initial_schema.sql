-- Britacore AutoBill initial schema.
-- Apply to a fresh Supabase project after enabling pgcrypto.
create extension if not exists pgcrypto;

create type public.record_status as enum ('active', 'archived');
create type public.billing_interval as enum ('monthly', 'quarterly', 'semi_annual', 'yearly', 'custom');
create type public.invoice_status as enum ('draft', 'issued', 'partially_paid', 'paid', 'overdue', 'void');
create type public.payment_method as enum ('mpesa_paybill', 'bank_transfer', 'cash', 'card', 'other');
create type public.expense_status as enum ('recorded', 'verified', 'rejected');

create table public.business_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  legal_name text not null default 'Britacore Solutions',
  trading_name text,
  kra_pin text,
  business_email text,
  business_phone text,
  address text,
  currency char(3) not null default 'KES',
  paybill_number text,
  paybill_account_label text default 'Account reference',
  invoice_prefix text not null default 'BR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id)
);

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  contact_person text,
  billing_email text not null,
  phone text,
  kra_pin text,
  billing_address text,
  notes text,
  status public.record_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  default_amount numeric(14,2) not null default 0 check (default_amount >= 0),
  currency char(3) not null default 'KES',
  default_interval public.billing_interval,
  status public.record_status not null default 'active',
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null references public.clients(id),
  service_id uuid references public.services(id) on delete set null,
  description text not null,
  amount numeric(14,2) not null check (amount > 0),
  currency char(3) not null default 'KES',
  interval public.billing_interval not null,
  custom_interval_days integer check (custom_interval_days is null or custom_interval_days > 0),
  starts_on date not null,
  next_billing_on date not null,
  ends_on date,
  due_days integer not null default 7 check (due_days between 0 and 90),
  reminder_days integer[] not null default array[5,1],
  auto_renew boolean not null default true,
  status public.record_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null references public.clients(id),
  subscription_id uuid references public.subscriptions(id) on delete set null,
  invoice_number text not null,
  issue_date date not null default current_date,
  due_date date not null,
  currency char(3) not null default 'KES',
  subtotal numeric(14,2) not null default 0 check (subtotal >= 0),
  tax_amount numeric(14,2) not null default 0 check (tax_amount >= 0),
  total numeric(14,2) not null check (total >= 0),
  amount_paid numeric(14,2) not null default 0 check (amount_paid >= 0),
  status public.invoice_status not null default 'draft',
  notes text,
  billing_document_url text,
  etims_invoice_number text,
  etims_status text,
  etims_issued_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id, invoice_number),
  check (amount_paid <= total)
);

create table public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  description text not null,
  quantity numeric(12,2) not null default 1 check (quantity > 0),
  unit_amount numeric(14,2) not null check (unit_amount >= 0),
  line_total numeric(14,2) not null check (line_total >= 0),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null references public.clients(id),
  method public.payment_method not null,
  amount numeric(14,2) not null check (amount > 0),
  currency char(3) not null default 'KES',
  transaction_reference text,
  paid_at timestamptz not null,
  notes text,
  recorded_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create unique index payments_owner_reference_unique
  on public.payments(owner_id, transaction_reference)
  where transaction_reference is not null;

create table public.payment_allocations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  payment_id uuid not null references public.payments(id) on delete cascade,
  invoice_id uuid not null references public.invoices(id),
  amount numeric(14,2) not null check (amount > 0),
  created_at timestamptz not null default now(),
  unique(payment_id, invoice_id)
);

create table public.email_logs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  invoice_id uuid references public.invoices(id) on delete set null,
  recipient text not null,
  subject text not null,
  template_key text not null,
  provider_message_id text,
  status text not null default 'queued',
  scheduled_for timestamptz,
  sent_at timestamptz,
  error_message text,
  idempotency_key text not null,
  created_at timestamptz not null default now(),
  unique(owner_id, idempotency_key)
);

create table public.business_expenses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  supplier_name text not null,
  description text not null,
  category text,
  amount numeric(14,2) not null check (amount > 0),
  currency char(3) not null default 'KES',
  incurred_on date not null,
  payment_reference text,
  evidence_url text,
  supplier_etims_reference text,
  status public.expense_status not null default 'recorded',
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  actor_id uuid references auth.users(id),
  entity_type text not null,
  entity_id uuid,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable RLS on all owner-scoped tables.
do $$
declare t text;
begin
  foreach t in array array['business_profiles','clients','services','subscriptions','invoices','payments','payment_allocations','email_logs','business_expenses','audit_logs']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for all using (owner_id = auth.uid()) with check (owner_id = auth.uid())', t || '_owner_all', t);
  end loop;
end $$;

alter table public.invoice_items enable row level security;
create policy invoice_items_owner_all on public.invoice_items
  for all
  using (exists (
    select 1 from public.invoices i
    where i.id = invoice_id and i.owner_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.invoices i
    where i.id = invoice_id and i.owner_id = auth.uid()
  ));

create index clients_owner_idx on public.clients(owner_id);
create index subscriptions_due_idx on public.subscriptions(owner_id, next_billing_on) where status = 'active';
create index invoices_due_idx on public.invoices(owner_id, due_date, status);
create index payments_owner_paid_at_idx on public.payments(owner_id, paid_at);
create index email_logs_schedule_idx on public.email_logs(owner_id, scheduled_for, status);
