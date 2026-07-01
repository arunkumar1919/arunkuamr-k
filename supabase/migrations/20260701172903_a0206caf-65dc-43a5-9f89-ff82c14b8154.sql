
create policy "public read projects bucket" on storage.objects
  for select using (bucket_id = 'projects');
create policy "owner upload projects" on storage.objects
  for insert to authenticated with check (bucket_id = 'projects' and public.has_role(auth.uid(), 'owner'));
create policy "owner update projects" on storage.objects
  for update to authenticated using (bucket_id = 'projects' and public.has_role(auth.uid(), 'owner'));
create policy "owner delete projects" on storage.objects
  for delete to authenticated using (bucket_id = 'projects' and public.has_role(auth.uid(), 'owner'));
