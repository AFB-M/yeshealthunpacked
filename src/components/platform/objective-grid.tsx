import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { objectives } from "@/data/strategy";
export function ObjectiveGrid() {
  return (
    <div className="objective-grid">
      {objectives.map((o) => (
        <Link
          to="/explore/$objective"
          params={{ objective: `objective-${o.id}` }}
          className={`objective-card tone-${o.theme}`}
          key={o.id}
        >
          <div className="flex items-center justify-between">
            <span className="objective-number">0{o.id}</span>
            <o.icon className="size-6" strokeWidth={1.5} />
          </div>
          <div>
            <h3>{o.title}</h3>
            <p>{o.description}</p>
          </div>
          <span className="card-link">
            Explore objective <ArrowUpRight className="size-4" />
          </span>
        </Link>
      ))}
    </div>
  );
}
