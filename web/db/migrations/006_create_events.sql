-- Create events table
create table public.events (
    id uuid not null default gen_random_uuid (),
    title text not null,
    description text,
    start_time timestamptz not null,
    end_time timestamptz not null,
    committee_id uuid references public.committees (id) on delete cascade,
    hotspot_id uuid references public.hotspots (id) on delete set null,
    status text default 'pending' check (
        status in (
            'pending',
            'approved',
            'rejected',
            'cancelled'
        )
    ),
    created_by uuid references public.users (id),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint events_pkey primary key (id)
);

-- Enable RLS
alter table public.events enable row level security;

-- Policies
create policy "Public can view approved events." on public.events for
select using (status = 'approved');

create policy "Committee members can view their own events." on public.events for
select using (
        exists (
            select 1
            from public.users
            where
                id = auth.uid ()
                -- logic to check committee membership would go here, assuming distinct relation or role checks
                -- for now, allow creators to see their events
                and public.events.created_by = auth.uid ()
        )
    );

create policy "Committee members can create events." on public.events for
insert
with
    check (
        auth.role () = 'authenticated'
    );
-- simplified, should verify committee membership

create policy "Admins can manage events." on public.events for all using (
    exists (
        select 1
        from public.users
        where
            id = auth.uid ()
            and role = 'admin'
    )
);