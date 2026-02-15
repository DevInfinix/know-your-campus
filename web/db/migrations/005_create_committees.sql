-- Create committees table
create table public.committees (
    id uuid not null default gen_random_uuid (),
    name text not null unique,
    description text,
    logo_url text,
    college_id uuid references public.colleges (id) on delete cascade,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint committees_pkey primary key (id)
);

-- Enable RLS
alter table public.committees enable row level security;

-- Policies
create policy "Committees are viewable by everyone." on public.committees for
select using (true);

create policy "Admins can manage committees." on public.committees for all using (
    exists (
        select 1
        from public.users
        where
            id = auth.uid ()
            and role = 'admin'
    )
);