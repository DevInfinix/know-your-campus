-- Create hotspots table
create table public.hotspots (
    id uuid not null default gen_random_uuid (),
    map_id uuid references public.maps (id) on delete cascade,
    title text not null,
    description text,
    type text not null check (
        type in (
            'building',
            'room',
            'facility',
            'point_of_interest'
        )
    ),
    polygon jsonb not null, -- Array of {x, y} coordinates
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint hotspots_pkey primary key (id)
);

-- Enable RLS
alter table public.hotspots enable row level security;

-- Policies
create policy "Public can view hotspots for published maps." on public.hotspots for
select using (
        exists (
            select 1
            from public.maps
            where
                public.maps.id = public.hotspots.map_id
                and public.maps.status = 'published'
        )
    );

create policy "Admins can manage hotspots." on public.hotspots for all using (
    exists (
        select 1
        from public.users
        where
            id = auth.uid ()
            and role = 'admin'
    )
);