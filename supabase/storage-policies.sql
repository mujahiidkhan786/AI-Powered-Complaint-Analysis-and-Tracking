-- Create a private Storage bucket named complaint-attachments in Supabase Storage first.
-- Prototype policies permit uploads, reads, and deletes from public/anonymous clients.
-- For production, authenticate users and tighten policies; complaint attachments may contain sensitive information.
create policy "Prototype uploads to complaint bucket"
on storage.objects for insert to anon, authenticated
with check (bucket_id = 'complaint-attachments');

create policy "Prototype reads complaint bucket"
on storage.objects for select to anon, authenticated
using (bucket_id = 'complaint-attachments');
