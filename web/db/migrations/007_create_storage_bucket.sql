-- Create a new private bucket 'maps'
insert into
    storage.buckets (id, name, public)
values ('maps', 'maps', true) on conflict (id) do nothing;

-- Policy: Public can view objects in 'maps'
create policy "Public Maps Images" on storage.objects for
select using (bucket_id = 'maps');

-- Policy: Authenticated users can upload to 'maps'
create policy "Authenticated Uploads" on storage.objects for
insert
with
    check (
        bucket_id = 'maps'
        and auth.role () = 'authenticated'
    );

-- Policy: Admin can delete/update
create policy "Admin Manage Maps" on storage.objects for all using (
    bucket_id = 'maps'
    and (
        select role
        from public.users
        where
            id = auth.uid ()
    ) = 'admin'
);