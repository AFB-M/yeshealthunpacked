create table public.guide_safety_state (key text primary key, status integer, message text, updated_at timestamptz not null default now());
grant all on public.guide_safety_state to service_role;
alter table public.guide_safety_state enable row level security;
create table public.guide_request_limits (key text primary key, window_start timestamptz not null default now(), requests integer not null default 1);
grant all on public.guide_request_limits to service_role;
alter table public.guide_request_limits enable row level security;
create or replace function public.claim_guide_request(bucket text) returns boolean language plpgsql security invoker set search_path=public as $$
declare total integer;
begin
 insert into public.guide_request_limits(key) values(bucket)
 on conflict(key) do update set
 requests=case when guide_request_limits.window_start < now()-interval '10 minutes' then 1 else guide_request_limits.requests+1 end,
 window_start=case when guide_request_limits.window_start < now()-interval '10 minutes' then now() else guide_request_limits.window_start end
 returning requests into total;
 return total<=20;
end; $$;
revoke all on function public.claim_guide_request from public,anon,authenticated;
grant execute on function public.claim_guide_request to service_role;