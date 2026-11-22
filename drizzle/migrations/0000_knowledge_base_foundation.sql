create extension if not exists vector with schema extensions;

create type public.source_category as enum ('official_africa_cdc','official_institutional','verified_external','unverified');
create type public.verification_status as enum ('pending','verified','rejected');

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organisation text not null,
  source_type text not null,
  category public.source_category not null default 'unverified',
  collection text not null default 'yes_health_strategy',
  description text,
  official_url text,
  file_path text,
  publication_date date,
  retrieved_at timestamptz,
  version text,
  is_official boolean not null default false,
  verification_status public.verification_status not null default 'pending',
  created_at timestamptz not null default now()
);
grant select on public.sources to anon, authenticated;
grant all on public.sources to service_role;
alter table public.sources enable row level security;
create policy "Verified sources are public" on public.sources for select to anon, authenticated using (verification_status = 'verified');

create table public.knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.sources(id) on delete cascade,
  content text not null,
  section_title text,
  page_number text,
  chunk_index integer not null,
  objective_number smallint check (objective_number between 1 and 5),
  metadata jsonb not null default '{}'::jsonb,
  embedding extensions.vector(3072),
  embedding_model text,
  created_at timestamptz not null default now(),
  unique (source_id, chunk_index)
);
create index knowledge_chunks_source_idx on public.knowledge_chunks(source_id);
create index knowledge_chunks_objective_idx on public.knowledge_chunks(objective_number);
create index knowledge_chunks_embedding_idx on public.knowledge_chunks using hnsw ((embedding::extensions.halfvec(3072)) extensions.halfvec_cosine_ops);
grant select on public.knowledge_chunks to anon, authenticated;
grant all on public.knowledge_chunks to service_role;
alter table public.knowledge_chunks enable row level security;
create policy "Chunks of verified sources are public" on public.knowledge_chunks for select to anon, authenticated
  using (exists (select 1 from public.sources s where s.id = source_id and s.verification_status = 'verified'));

create table public.strategic_objectives (
  id uuid primary key default gen_random_uuid(),
  objective_number smallint not null unique check (objective_number between 1 and 5),
  title text not null,
  description text,
  official_content text,
  source_id uuid references public.sources(id) on delete set null,
  page_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.strategic_objectives to anon, authenticated;
grant all on public.strategic_objectives to service_role;
alter table public.strategic_objectives enable row level security;
create policy "Objectives are public" on public.strategic_objectives for select to anon, authenticated using (true);

create or replace function public.match_knowledge_chunks(
  query_embedding extensions.vector(3072),
  match_count int default 5,
  filter_source_id uuid default null,
  filter_objective smallint default null,
  filter_source_type text default null
) returns table (id uuid, content text, section_title text, page_number text, objective_number smallint,
  source_id uuid, source_title text, source_url text, similarity float)
language sql stable security invoker set search_path = public, extensions as $$
  select c.id, c.content, c.section_title, c.page_number, c.objective_number,
    s.id, s.title, s.official_url,
    1 - (c.embedding::halfvec(3072) <=> query_embedding::halfvec(3072))
  from public.knowledge_chunks c join public.sources s on s.id = c.source_id
  where c.embedding is not null and s.verification_status = 'verified'
    and (filter_source_id is null or c.source_id = filter_source_id)
    and (filter_objective is null or c.objective_number = filter_objective)
    and (filter_source_type is null or s.source_type = filter_source_type)
  order by c.embedding::halfvec(3072) <=> query_embedding::halfvec(3072)
  limit least(greatest(match_count, 1), 20);
$$;
grant execute on function public.match_knowledge_chunks to anon, authenticated, service_role;