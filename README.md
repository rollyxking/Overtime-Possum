# Overtime Possum
1. Create a Supabase project and run supabase/schema.sql in the SQL editor.
2. Authentication: turn OFF "Allow new users to sign up". Add your user, then run
   `insert into admins select id from auth.users where email='YOU@EXAMPLE.COM';`
3. Authentication > URL configuration: add https://YOUR-SITE/admin (and http://localhost:3000/admin) as redirect URLs.
4. Copy .env.example to .env.local and add the project URL and anon key (never the service-role key).
5. `npm install && npm run dev`. Admin is at /admin.
6. Deploy: push to GitHub, import in Vercel, add the same two variables. Add your domain under Settings > Domains.

Not included yet: Framer Motion, smoke/dust effects, separate announcement pages, scheduling, in-admin preview,
dashboard overview counts, account settings page, sitemap/robots, deleting unused files from storage.
