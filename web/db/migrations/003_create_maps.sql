-- Create maps table
create table public.maps (
    id uuid not null default gen_random_uuid (),
    name text not null,
    college_id uuid references public.colleges (id) on delete cascade,
    image_url text not null,
    status text default 'draft' check (
        status in (
            'draft',
            'published',
            'archived'
        )
    ),
    created_by uuid references public.users (id),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint maps_pkey primary key (id)
);

-- Enable RLS
alter table public.maps enable row level security;

-- Policies
create policy "Public maps are viewable by everyone." on public.maps for
select using (status = 'published');

create policy "Admins can view all maps." on public.maps for
select using (
        exists (
            select 1
            from public.users
            where
                id = auth.uid ()
                and role = 'admin'
        )
    );

create policy "Admins can insert/update maps." on public.maps for all using (
    exists (
        select 1
        from public.users
        where
            id = auth.uid ()
            and role = 'admin'
    )
);