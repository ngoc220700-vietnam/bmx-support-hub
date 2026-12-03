-- ============================================================================
-- bMX Clinical & Field Support Hub — Supabase Cloud Schema
-- Copy toàn bộ file này và chạy 1 lần trong Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Kho Troubleshooting
create table if not exists public.troubleshooting_cases (
  id text primary key,
  product_id text not null,
  code text default '',
  title text not null,
  subsystem text default '',
  severity text default 'warning',
  symptoms text default '',
  causes text default '',
  steps jsonb default '[]'::jsonb,
  manual_ref text default '',
  manual_id text default '',
  manual_page integer default 0,
  tags jsonb default '[]'::jsonb,
  images jsonb default '[]'::jsonb,
  updated_at timestamptz default now()
);

-- 2. Danh mục tài liệu Manual PDF (file nhị phân lưu ở Storage bucket 'manuals')
create table if not exists public.manuals (
  id text primary key,
  title text not null,
  product_id text not null,
  category text not null,
  version text default '',
  year text default '',
  file_name text not null,
  file_size bigint default 0,
  page_count integer default 0,
  storage_path text default '',
  notes text default '',
  uploaded_at timestamptz default now()
);

-- 3. Nhật ký ca xử lý (Service Logs)
create table if not exists public.service_logs (
  id text primary key,
  date text not null,
  customer text not null,
  product_id text not null,
  serial_number text default '',
  job_type text default 'Troubleshooting',
  status text default 'resolved',
  summary text not null,
  details text default '',
  parts_used text default '',
  duration_hours numeric default 1,
  images jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

-- 4. Bảng tra cứu CLSI & EUCAST Breakpoints
create table if not exists public.breakpoints (
  id text primary key,
  standard text not null,
  version text default '',
  organism text not null,
  antibiotic text not null,
  "group" text default '',
  mic_s text default '-',
  mic_i text default '-',
  mic_r text default '-',
  disk_s text default '-',
  disk_i text default '-',
  disk_r text default '-',
  notes text default ''
);

-- 5. Bảng Intrinsic Resistance & AES Expert Rules
create table if not exists public.intrinsic_rules (
  id text primary key,
  organism text not null,
  intrinsic_agents text not null,
  mechanism text default '',
  vitek_aes_note text default '',
  source text default ''
);

-- 5b. Bảng Thông báo an toàn FSCA / CSN / FCA
create table if not exists public.safety_notices (
  id text primary key,
  type text not null,
  ref_number text not null,
  secondary_ref text default '',
  product_id text not null,
  title text not null,
  issue_date text default '',
  due_date text default '',
  milestones text default '',
  status text default 'active',
  severity text default 'warning',
  summary text default '',
  clinical_impact text default '',
  required_actions jsonb default '[]'::jsonb,
  bioart_rule text default '',
  affected_items jsonb default '[]'::jsonb,
  attachments jsonb default '[]'::jsonb,
  customer_tracking jsonb default '[]'::jsonb,
  resource_url text default '',
  updated_at timestamptz default now()
);

-- 6. Tạo Storage Bucket cho file PDF Manual (User Manual, Service Manual, CLSI/EUCAST)
insert into storage.buckets (id, name, public)
values ('manuals', 'manuals', false)
on conflict (id) do nothing;

-- ============================================================================
-- BẢO MẬT (Row Level Security - RLS)
-- Khuyến nghị: Bật Authentication (Email/Password) trong Supabase Auth để bảo vệ
-- tài liệu Service Manual nội bộ của bạn chỉ cho tài khoản đã đăng nhập.
-- ============================================================================

alter table public.troubleshooting_cases enable row level security;
alter table public.manuals enable row level security;
alter table public.service_logs enable row level security;
alter table public.breakpoints enable row level security;
alter table public.intrinsic_rules enable row level security;
alter table public.safety_notices enable row level security;

-- Chính sách cho người dùng đã đăng nhập (Authenticated users)
create policy "Authenticated full access troubleshooting" on public.troubleshooting_cases
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access manuals" on public.manuals
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access logs" on public.service_logs
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access breakpoints" on public.breakpoints
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access intrinsic" on public.intrinsic_rules
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access safety_notices" on public.safety_notices
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access manual files" on storage.objects
  for all to authenticated using (bucket_id = 'manuals') with check (bucket_id = 'manuals');

-- (Tùy chọn) Nếu bạn chỉ dùng nội bộ nhanh chưa bật đăng nhập Auth, hãy bỏ comment các dòng bên dưới:
-- create policy "Anon access troubleshooting" on public.troubleshooting_cases for all to anon using (true) with check (true);
-- create policy "Anon access manuals" on public.manuals for all to anon using (true) with check (true);
-- create policy "Anon access logs" on public.service_logs for all to anon using (true) with check (true);
-- create policy "Anon access breakpoints" on public.breakpoints for all to anon using (true) with check (true);
-- create policy "Anon access intrinsic" on public.intrinsic_rules for all to anon using (true) with check (true);
-- create policy "Anon access manual files" on storage.objects for all to anon using (bucket_id = 'manuals') with check (bucket_id = 'manuals');
