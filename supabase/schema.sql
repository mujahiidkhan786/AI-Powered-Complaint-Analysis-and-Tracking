-- Customer Complaint Registration System
create extension if not exists pgcrypto;

create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  subject text not null,
  description text not null,
  product text not null check (product in ('Website','Mobile Application','Payment System','Customer Support','Other')),
  attachment_path text,
  priority text,
  sentiment text,
  ai_summary text,
  status text not null default 'Pending' check (status in ('Pending','Under Review','In Progress','Resolved','Closed')),
  created_at timestamptz not null default now()
);

alter table public.complaints enable row level security;

-- Prototype-only policies: public insert and read. Restrict these before production.
create policy "Prototype public can submit complaints"
on public.complaints for insert to anon, authenticated
with check (true);

create policy "Prototype public can read complaints"
on public.complaints for select to anon, authenticated
using (true);

create policy "Prototype public can update complaint status"
on public.complaints for update to anon, authenticated
using (true) with check (true);
