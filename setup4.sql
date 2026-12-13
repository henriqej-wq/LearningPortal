-- Fourth setup script: lets any device with the setup code load the progress saved under that code.
create function public.device_activity(c text) returns setof public.activity
language sql security definer set search_path = public stable
as $$ select * from activity where device = c and public.valid_device(c) order by started_at $$;
grant execute on function public.device_activity(text) to anon, authenticated;
