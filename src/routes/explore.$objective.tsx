import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  FileText,
  Info,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { objectives, pageHead, strategyUrl, strategyPdf } from "@/data/strategy";
import { objectiveContent } from "@/data/objective-content";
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
            <div className="notice">
              <Info className="size-4" />
              <span>
                Source transparency: explanations below are editorial interpretations. Participation
                suggestions are illustrative, not official opportunities. Official activities,
                commitments and stakeholder roles remain clearly labelled until verified.
              </span>
            </div>
            <h2>Objective overview</h2>
            <p>
              <strong>Editorial interpretation — </strong>
              {content.overview.text}
            </p>
            <h2>What the strategy means in plain language</h2>
            <p>
              <strong>Plain-language interpretation — </strong>
              {content.plainLanguage.text}
            </p>
            <h2>Key strategic activities and commitments</h2>
            {content.activitiesAndCommitments.status === "unverified" ? (
              <p>{content.activitiesAndCommitments.placeholder}</p>
            ) : (
              <>
                <p>
                  <strong>Verified official strategy content</strong>
                </p>
                <ul>
                  {content.activitiesAndCommitments.statements.map((statement) => (
                    <li key={statement}>{statement}</li>
                  ))}
                </ul>
                <a
                  href={content.activitiesAndCommitments.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="section-link"
                >
                  Official source · pp. {content.activitiesAndCommitments.pages.join(", ")}
                </a>
              </>
            )}
            <h2>Why this objective matters</h2>
            <p>
              <strong>Editorial interpretation — </strong>
              {content.whyItMatters.text}
            </p>
            <h2>Potential ways young Africans can contribute</h2>
            <p>
              <strong>Illustrative suggestions — </strong>These are ideas to explore, not official
              activities, recruitment or endorsed programmes.
            </p>
            <ul>
              {content.participation.suggestions.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <h2>Relevant stakeholder roles</h2>
            {content.stakeholderRoles.status === "unverified" ? (
              <p>{content.stakeholderRoles.placeholder}</p>
            ) : (
              <>
                <p>
                  <strong>Verified official stakeholder roles</strong>
                </p>
                <ul>
                  {content.stakeholderRoles.statements.map((statement) => (
                    <li key={statement}>{statement}</li>
                  ))}
                </ul>
                <a
                  href={content.stakeholderRoles.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="section-link"
                >
                  Official source · pp. {content.stakeholderRoles.pages.join(", ")}
                </a>
              </>
            )}
            <h2 className="flex items-center gap-3">
              <FileText className="size-5" /> Official strategy references
            </h2>
            <p>
              YES!Health: Youth Engagement and Participation in Global Health Strategy 2025–2028,
              {content.reference.section}. {content.reference.note}
            </p>
            <a href={strategyPdf} target="_blank" rel="noreferrer" className="section-link">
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
