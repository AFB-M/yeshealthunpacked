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
  if (!o) throw notFound();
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
                Draft explanatory content. The activities and pathways below are illustrative ideas,
                not verified official commitments.
              </span>
            </div>
            <h2>What the strategy says</h2>
            <p>
              This objective focuses on{" "}
              {o.description.charAt(0).toLowerCase() + o.description.slice(1)} This is a
              plain-language overview, not a direct quote. Read the original strategy for its full
              framing, proposed activities and institutional responsibilities.
            </p>
            <h2>Key activities to explore</h2>
            <ul>
              {o.activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h2>Why it matters</h2>
            <p>
              {o.short} means making it easier for young people to contribute their expertise,
              perspectives and energy. Public health benefits when diverse young people can engage
              meaningfully rather than simply being consulted.
            </p>
            <h2>Potential youth participation pathways</h2>
            <ul>
              {o.pathways.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <h2>Relevant stakeholder roles</h2>
            <p>
              Participation in this area may involve {o.stakeholders.join(", ").toLowerCase()}.
              Their exact roles and responsibilities should be checked against the original
              strategy.
            </p>
            <h2 className="flex items-center gap-3">
              <FileText className="size-5" /> Source references
            </h2>
            <p>
              YES!Health: Youth Engagement and Participation in Global Health Strategy 2025–2028,
              Strategic Objective {o.id}. Page reference has not yet been verified.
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
