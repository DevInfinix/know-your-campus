-- Create colleges table
create table public.colleges (
    id uuid not null default gen_random_uuid (),
    name text not null,
    domain text,
    logo_url text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint colleges_pkey primary key (id)
);

-- Enable RLS
alter table public.colleges enable row level security;

-- Policies
create policy "Public colleges are viewable by everyone." on public.colleges for
select using (true);

create policy "Only admins can insert/update colleges." on public.colleges for all using (
    auth.jwt () ->> 'email' ilike '%@admin.com'
);
-- simplistic check for now