import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Search,
  Globe2,
  CalendarDays,
  Users,
  Info,
  FolderSearch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, filterOpportunities, pageHead } from "@/data/strategy";
export const Route = createFileRoute("/opportunities")({
  head: () =>
    pageHead(
      "Take action",
      "Explore sample public health learning, network and youth participation resources with transparent verification labels.",
    ),
  component: Opportunities,
});
function Opportunities() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const shown = filterOpportunities(search, category);
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">From possibility to participation</div>
          <h1>Your next step starts somewhere.</h1>
          <p>
            Explore programmes, networks, learning opportunities and initiatives connected to public
            health and youth engagement.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="notice mb-8">
            <Info className="size-4" />
            <span>
              Sample content only. These listings illustrate future resource categories; they are
              not active opportunities. No deadlines or application links are being advertised.
              External links lead only to official informational resources.
            </span>
          </div>
          <div className="search-bar">
            <Search className="size-5 text-muted-foreground" />
            <Input
              aria-label="Search opportunities"
              placeholder="Search by interest, resource or location…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-list" aria-label="Opportunity categories">
            {categories.map((c) => (
              <Button
                key={c}
                variant={c === category ? "default" : "outline"}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
          <div className="flex justify-between items-center mb-6">
            <p className="text-xs text-muted-foreground m-0">
              {shown.length} sample {shown.length === 1 ? "resource" : "resources"}
            </p>
            <span className="text-xs text-muted-foreground">A starting point, not a promise.</span>
          </div>
          {shown.length ? (
            <div className="opportunity-grid">
              {shown.map((o) => (
                <article className="opportunity-card" key={o.id}>
                  <div className="flex justify-between items-center gap-3">
                    <span className="tag">{o.category}</span>
                    <span className="text-xs text-muted-foreground">Sample</span>
                  </div>
                  <h3>{o.title}</h3>
                  <p>{o.description}</p>
                  <div className="opportunity-meta">
                    <span>
                      <Globe2 className="size-3.5" />
                      {o.coverage}
                    </span>
                    <span>
                      <Users className="size-3.5" />
                      {o.eligibility}
                    </span>
                    <span>
                      <CalendarDays className="size-3.5" />
                      Deadline: Not applicable — sample
                    </span>
                  </div>
                  <div className="verification">
                    Unverified sample · Last verified: Not verified
                  </div>
                  {o.url ? (
                    <Button asChild variant="outline">
                      <a href={o.url} target="_blank" rel="noreferrer">
                        {o.linkLabel}
                        <ArrowUpRight />
                      </a>
                    </Button>
                  ) : (
                    <Button variant="outline" disabled>
                      No application available
                    </Button>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FolderSearch className="size-10 mx-auto mb-5" />
              <h2>No matching resources.</h2>
              <p>Try another search or explore a different category.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
