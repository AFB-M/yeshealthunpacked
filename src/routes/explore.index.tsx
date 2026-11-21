import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Info } from "lucide-react";
import { ObjectiveGrid } from "@/components/platform/objective-grid";
import { pageHead, strategyUrl } from "@/data/strategy";
export const Route = createFileRoute("/explore/")({
  head: () =>
    pageHead(
      "Explore the strategy",
      "Understand the five YES!Health strategic objectives and explore their possible connections to youth participation.",
    ),
  component: Explore,
});
function Explore() {
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">The big picture, unpacked</div>
          <h1>
            Understand the strategy.
            <br />
            Explore what it makes possible.
          </h1>
          <p>
            Explore the five objectives of Africa CDC’s YES!Health strategy and discover the ideas,
            commitments and opportunities behind them.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Five objectives. One shared future.</h2>
            <a className="section-link" href={strategyUrl} target="_blank" rel="noreferrer">
              Read the official strategy <ArrowUpRight className="size-4" />
            </a>
          </div>
          <ObjectiveGrid />
          <div className="notice mt-8">
            <Info className="size-4" />
            <span>
              These plain-language summaries are exploratory draft content. Participation ideas are
              illustrative, not official programmes or commitments. Consult the original strategy
              for authoritative information.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
