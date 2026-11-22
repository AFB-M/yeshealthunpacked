create index if not exists knowledge_chunks_search_idx on public.knowledge_chunks using gin ((setweight(to_tsvector('english', coalesce(section_title, '')), 'A') || setweight(to_tsvector('english', content), 'B')));

create or replace function public.match_knowledge_chunks_hybrid(
  query_embedding extensions.vector(3072),
  query_keywords text,
  match_count int default 5,
  filter_source_id uuid default null,
  filter_objective smallint default null,
  filter_source_type text default null
) returns table (id uuid, content text, section_title text, page_number text, objective_number smallint,
  source_id uuid, source_title text, source_url text, similarity float,
  semantic_rank bigint, keyword_rank bigint, retrieval_score float)
language sql stable security invoker set search_path = public, extensions as $$
  with query_terms as (
    select coalesce(string_agg(quote_literal(term), ' | '), '')::tsquery as keywords
    from unnest(tsvector_to_array(to_tsvector('english', left(query_keywords, 2000)))) term
  ), eligible as materialized (
    select c.*, s.title as source_title, s.official_url as source_url,
      setweight(to_tsvector('english', coalesce(c.section_title, '')), 'A') || setweight(to_tsvector('english', c.content), 'B') as document
    from public.knowledge_chunks c join public.sources s on s.id = c.source_id
    where c.embedding is not null and s.verification_status = 'verified'
      and (filter_source_id is null or c.source_id = filter_source_id)
      and (filter_objective is null or c.objective_number = filter_objective)
      and (filter_source_type is null or s.source_type = filter_source_type)
      and coalesce(c.metadata->>'kind', '') <> 'reference'
      and coalesce(c.section_title, '') not in ('Contents', 'List of Abbreviations', 'Acknowledgements', 'Youth Engagement and Participation in Global Health Strategy')
  ), semantic as (
    select e.id, row_number() over (order by e.embedding::halfvec(3072) <=> query_embedding::halfvec(3072), e.id) as rank
    from eligible e
    order by e.embedding::halfvec(3072) <=> query_embedding::halfvec(3072), e.id
    limit 40
  ), lexical as (
    select e.id, row_number() over (order by ts_rank_cd(e.document, q.keywords, 2) desc, e.id) as rank
    from eligible e cross join query_terms q
    where e.document @@ q.keywords
    order by ts_rank_cd(e.document, q.keywords, 2) desc, e.id
    limit 40
  ), fused as (
    select coalesce(s.id, l.id) as id, s.rank as semantic_rank, l.rank as keyword_rank,
      coalesce(1.0 / (20 + s.rank), 0) + coalesce(1.5 / (20 + l.rank), 0) as score
    from semantic s full join lexical l on l.id = s.id
  )
  select e.id, e.content, e.section_title, e.page_number, e.objective_number,
    e.source_id, e.source_title, e.source_url,
    (1 - (e.embedding::halfvec(3072) <=> query_embedding::halfvec(3072)))::float,
    f.semantic_rank, f.keyword_rank, f.score::float
  from fused f join eligible e on e.id = f.id
  order by f.score desc, f.semantic_rank nulls last, e.id
  limit least(greatest(match_count, 1), 20);
$$;
revoke all on function public.match_knowledge_chunks_hybrid from public;
grant execute on function public.match_knowledge_chunks_hybrid to anon, authenticated, service_role;
comment on function public.match_knowledge_chunks_hybrid is 'Read-only verified evidence retrieval; weighted reciprocal rank fusion, original source text and vectors unchanged. Explicit objective filters remain strict; shared stakeholder duties are not assigned inferred objectives.';