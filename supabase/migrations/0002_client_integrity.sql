-- Client ownership and relationship integrity hardening.
-- Apply after 0001_initial_schema.sql.
create unique index if not exists clients_owner_id_id_unique on public.clients(owner_id, id);

-- Keep archived clients for audit history; never hard-delete billing relationships.
create index if not exists clients_owner_status_created_idx
  on public.clients(owner_id, status, created_at desc);

-- Ensure a client row can only be referenced by records belonging to the same owner.
alter table public.subscriptions
  add constraint subscriptions_client_owner_fk
  foreign key (owner_id, client_id) references public.clients(owner_id, id);

alter table public.invoices
  add constraint invoices_client_owner_fk
  foreign key (owner_id, client_id) references public.clients(owner_id, id);

alter table public.payments
  add constraint payments_client_owner_fk
  foreign key (owner_id, client_id) references public.clients(owner_id, id);
