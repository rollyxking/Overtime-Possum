create table admins(user_id uuid primary key references auth.users);
alter table admins enable row level security;
create function is_admin() returns boolean language sql security definer set search_path=public as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;
create table drafts(key text primary key, data jsonb not null, updated_at timestamptz default now());
create table published(key text primary key, data jsonb not null, updated_at timestamptz default now());
create table audit(id bigint generated always as identity primary key, key text, old jsonb, new jsonb, actor uuid, at timestamptz default now());
create function log_publish() returns trigger language plpgsql security definer set search_path=public as
$$ begin insert into audit(key,old,new,actor) values(new.key, case when tg_op='UPDATE' then old.data end, new.data, auth.uid()); return new; end $$;
create trigger published_log after insert or update on published for each row execute function log_publish();
alter table drafts enable row level security;
alter table published enable row level security;
alter table audit enable row level security;
create policy a on drafts for all using(is_admin()) with check(is_admin());
create policy r on published for select using(true);
create policy w on published for all using(is_admin()) with check(is_admin());
create policy l on audit for select using(is_admin());
insert into storage.buckets(id,name,public) values('gallery','gallery',true);
create policy g on storage.objects for all using(bucket_id='gallery' and is_admin()) with check(bucket_id='gallery' and is_admin());
