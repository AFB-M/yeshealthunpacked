import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight, FileText, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { objectives, pageHead, strategyUrl } from "@/data/strategy";
import { objectiveContent, sharedStakeholderRoles } from "@/data/objective-content";
export const Route = createFileRoute("/explore/$objective")({
  beforeLoad: ({ params }) => {
    if (!objectives.some((o) => `objective-${o.id}` === params.objective)) throw notFound();
  },
  head: ({ params }) => {
    const objective = objectives.find((o) => `objective-${o.id}` === params.objective);
    return pageHead(
      objective?.title ?? "Objective unavailable",
      objective?.description ?? "Explore the YES!Health strategy.",
    );
  },
  component: ObjectiveDetail,
});
function ObjectiveDetail() {
  const { objective } = Route.useParams();
  const o = objectives.find((item) => `objective-${item.id}` === objective);
  const content = objectiveContent.find((item) => item.id === o?.id);
  if (!o || !content) throw notFound();
  const context = `I'm exploring Objective ${o.id}: ${o.title}.`;
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/explore">Explore the strategy</Link>
            <ChevronRight className="size-3" />
            <span>Objective {o.id}</span>
          </div>
          <div className="eyebrow">
            Objective 0{o.id} · {o.short}
          </div>
          <h1>{o.title}</h1>
          <p>{o.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <article className="detail-content">
            <h2>What the strategy says</h2>
            <p>
              <strong>From the strategy: </strong>
              {content.overview.text}
            </p>
            <p>
              <strong>In plain language: </strong>
              {content.plainLanguage.text}
            </p>
            <h2>What the strategy proposes</h2>
            {content.activitiesAndCommitments.status === "verified" ? (
              <>
                <p>
                  <strong>From the strategy: </strong>Proposed actions on printed page{" "}
                  {content.activitiesAndCommitments.pages.join(", ")}.
                </p>
                <ul>
                  {content.activitiesAndCommitments.statements.map((statement) => (
                    <li key={statement}>{statement}</li>
                  ))}
                </ul>
                <p>
                  These are strategy proposals, not confirmation that every programme is operating
                  or accepting applications.
                </p>
              </>
            ) : (
              <p>{content.activitiesAndCommitments.placeholder}</p>
            )}
            <h2>Why it matters</h2>
            <p>
              <strong>In plain language: </strong>
              {content.whyItMatters.text}
            </p>
            <h2>Where young people could contribute</h2>
            <p>
              <strong>Ways to contribute: </strong>Illustrative suggestions to explore, not official
              appointments, endorsed programmes or guaranteed opportunities.
            </p>
            <ul>
              {content.participation.suggestions.map((suggestion) => (
                <li key={suggestion}>{suggestion}</li>
              ))}
            </ul>
            <h2>Who has a role</h2>
            <p>
              <strong>In plain language: </strong>
              {content.stakeholderMapping.text}
            </p>
            <p>
              <strong>From the strategy: </strong>The implementation chapter sets out these
              cross-cutting responsibilities on printed pages 43–44. They apply across the strategy,
              not as additional objective-specific assignments.
            </p>
            <ul>
              {sharedStakeholderRoles.actors.map((actor) => (
                <li key={actor.name}>
                  <strong>{actor.name}: </strong>
                  {actor.responsibility} (printed p. {actor.page})
                </li>
              ))}
            </ul>
            <h2 className="flex items-center gap-3">
              <FileText className="size-5" /> Source and further reading
            </h2>
            <p>
              <strong>From the strategy: </strong>YES!Health: Youth Engagement and Participation in
              Global Health Strategy 2025–2028. {content.reference.section}, printed p.{" "}
              {content.reference.pages.join(", ")}. {content.reference.note}
            </p>
            <p>
              Printed page references follow the page numbers shown in the document. Interpretations
              and contribution suggestions are written for this independent platform, not quoted
              from Africa CDC.
            </p>
            <a
              href={content.reference.url}
              target="_blank"
              rel="noreferrer"
              className="section-link"
            >
              Open the original strategy PDF <ArrowUpRight className="size-4" />
            </a>
          </article>
          <aside className="detail-aside">
            <o.icon className="size-9 text-primary mb-5" strokeWidth={1.5} />
            <h3>What could this mean for you?</h3>
            <p>Bring your background and interests into the conversation.</p>
            <Button asChild className="w-full">
              <Link to="/pathway">
                Find how you can contribute <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/ask" search={{ context }}>
                <MessageCircle />
                Ask AI about this objective
              </Link>
            </Button>
            <div className="mt-10 border-t pt-6">
              <h3>Keep exploring</h3>
              {objectives
                .filter((x) => x.id !== o.id)
                .map((x) => (
                  <Link
                    className="block text-xs text-muted-foreground leading-relaxed"
                    key={x.id}
                    to="/explore/$objective"
                    params={{ objective: `objective-${x.id}` }}
                  >
                    0{x.id} · {x.title}
                  </Link>
                ))}
            </div>
            <a className="section-link mt-8" href={strategyUrl} target="_blank" rel="noreferrer">
              Official strategy <ArrowUpRight className="size-4" />
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
