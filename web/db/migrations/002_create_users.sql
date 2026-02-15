-- Create users table (extends auth.users)
create table public.users (
    id uuid not null references auth.users on delete cascade,
    email text not null,
    full_name text,
    avatar_url text,
    role text default 'student' check (
        role in (
            'student',
            'admin',
            'committee_member'
        )
    ),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint users_pkey primary key (id)
);

-- Enable RLS
alter table public.users enable row level security;

-- Policies
create policy "Users can view their own profile." on public.users for
select using (auth.uid () = id);

create policy "Users can update their own profile." on public.users for
update using (auth.uid () = id);

-- Trigger to handle updated_at
create function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger handle_users_updated_at
  before update on public.users
  for each row execute procedure public.handle_updated_at();