-- Checks that one user cannot reach another user's data. Run it in the Supabase SQL Editor
-- after every new table. It creates two fake users, then undoes everything, so nothing is kept.
-- "ALL PASSED" means it worked. Any problem stops it with an error that names the check.

begin;

do $$
declare
  user_a constant uuid := gen_random_uuid();
  user_b constant uuid := gen_random_uuid();
  job_a uuid;
  job_b uuid;
  table_name text;
  found int;
begin
  insert into auth.users (id) values (user_a), (user_b);
  insert into app.profiles (user_id) values (user_a), (user_b);
  insert into app.jobs (user_id, title, company) values (user_a, 'A', 'A') returning id into job_a;
  insert into app.jobs (user_id, title, company) values (user_b, 'B', 'B') returning id into job_b;
  insert into app.job_skills (job_id, user_id, name, must_have, result)
  values (job_a, user_a, 'SQL', true, 'has'), (job_b, user_b, 'SQL', true, 'has');

  insert into app.resume_insights (user_id, insights, ai_consent_at) values (user_a, '[]', now()), (user_b, '[]', now());
  insert into app.ai_uses (user_id) values (user_a), (user_b);
  insert into app.contacts (job_id, user_id, name, source) values (job_a, user_a, 'A', 'user'), (job_b, user_b, 'B', 'user');

  -- Act as the app from here on. The grant is undone at the end too.
  execute format('grant app_user to %I with set true', current_user);
  set local role app_user;

  perform set_config('app.user_id', '', true);
  foreach table_name in array array['profiles', 'jobs', 'job_skills', 'resume_insights', 'ai_uses', 'contacts'] loop
    execute format('select count(*) from app.%I', table_name) into found;
    if found <> 0 then raise exception 'FAILED: % shows rows when nobody is signed in', table_name; end if;
  end loop;

  perform set_config('app.user_id', user_a::text, true);
  foreach table_name in array array['profiles', 'jobs', 'job_skills', 'resume_insights', 'ai_uses', 'contacts'] loop
    execute format('select count(*) from app.%I', table_name) into found;
    if found <> 1 then raise exception 'FAILED: user A sees % rows in %, not 1', found, table_name; end if;
    execute format('select count(*) from app.%I where user_id = $1', table_name) into found using user_b;
    if found <> 0 then raise exception 'FAILED: user A can read % of user B', table_name; end if;
    execute format('update app.%I set user_id = user_id where user_id = $1', table_name) using user_b;
    get diagnostics found = row_count;
    if found <> 0 then raise exception 'FAILED: user A can change % of user B', table_name; end if;
    execute format('delete from app.%I where user_id = $1', table_name) using user_b;
    get diagnostics found = row_count;
    if found <> 0 then raise exception 'FAILED: user A can delete % of user B', table_name; end if;
  end loop;

  begin
    insert into app.jobs (user_id, title, company) values (user_b, 'X', 'X');
    raise exception 'FAILED: user A can create a job for user B';
  exception when insufficient_privilege then null;
  end;

  begin
    update app.resume_insights set user_id = user_b;
    raise exception 'FAILED: user A can give resume insights to user B';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into app.job_skills (job_id, user_id, name, must_have, result) values (job_b, user_a, 'X', true, 'has');
    raise exception 'FAILED: user A can add a skill to a job of user B';
  exception when foreign_key_violation then null;
  end;

  begin
    insert into app.contacts (job_id, user_id, name, source) values (job_b, user_a, 'X', 'user');
    raise exception 'FAILED: user A can add a contact to a job of user B';
  exception when foreign_key_violation then null;
  end;

  set local role none;
end
$$;

rollback;

select 'ALL PASSED' as privacy_test;
