import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  HeartPulse,
  Code2,
  Microscope,
  Megaphone,
  Radio,
  Users,
  Lightbulb,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ObjectiveGrid } from "@/components/platform/objective-grid";
import { pageHead, strategyUrl } from "@/data/strategy";
import heroAsset from "@/assets/yes-health-collaboration.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your place in Africa’s health future",
      "Discover YES!Health, explore its five objectives and find your own participation pathway in Africa’s public health future.",
    ),
  component: Home,
});
const talents = [
  { icon: HeartPulse, label: "Health & medicine" },
  { icon: Code2, label: "Technology & innovation" },
  { icon: Microscope, label: "Research & data" },
  { icon: Megaphone, label: "Policy & advocacy" },
  { icon: Radio, label: "Communication & media" },
  { icon: Users, label: "Community leadership" },
  { icon: Lightbulb, label: "Entrepreneurship" },
];
function Home() {
  return (
    <main>
      <section className="home-hero">
        <img
          className="hero-image"
          src={heroAsset.url}
          alt="Young African innovators collaborating on research and technology in a sunlit studio"
          fetchPriority="high"
        />
        <div className="container hero-inner">
          <div className="eyebrow">Africa’s youth. Africa’s health future.</div>
          <h1>
            Your place in Africa’s
            <br className="hidden lg:block" /> public health future
            <br className="hidden lg:block" /> <em>starts here.</em>
          </h1>
          <p>
            Discover the Africa CDC YES!Health strategy, understand what it means and explore how
            you can contribute to shaping a healthier Africa.
          </p>
          <div className="hero-actions">
            <Button variant="hero" asChild>
              <Link to="/explore">
                Explore YES!Health <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="heroOutline" asChild>
              <Link to="/pathway">
                Find your place <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hero-footnote">
            <ShieldCheck className="size-3.5" /> An independent platform. Inspired by a shared
            ambition.
          </div>
        </div>
        <div className="hero-caption">
          <span className="dot" /> Different talents. One healthier Africa.
        </div>
      </section>
      <section className="strategy-strip">
        <div className="container">
          <span className="strip-label">THE STRATEGY BEHIND THE POSSIBILITIES</span>
          <span className="strip-title">
            Africa CDC Youth Engagement & Participation in Global Health
          </span>
          <span className="strip-date">2025 — 2028</span>
        </div>
      </section>
      <section className="section">
        <div className="container intro-grid">
          <div>
            <div className="eyebrow">Let’s start with the big picture</div>
            <h2>
              A strategy. A movement.
              <br />
              An opportunity to participate.
            </h2>
          </div>
          <div>
            <p>
              Young people are not just the future of Africa’s health. They are part of its present.
              YES!Health sets out a vision to mobilise, engage and empower young Africans to help
              shape public health.
            </p>
            <p>
              We’re unpacking that vision—so you can understand the strategy, see where you fit and
              take a meaningful next step.
            </p>
            <a className="section-link" href={strategyUrl} target="_blank" rel="noreferrer">
              Read the official strategy <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
      <section className="section pt-0">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Five objectives. Many ways to contribute.</div>
              <h2>Explore what’s possible.</h2>
            </div>
            <Link className="section-link" to="/explore">
              Explore the strategy <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <ObjectiveGrid />
        </div>
      </section>
      <section className="section talent-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">There’s a place for your perspective</div>
              <h2>
                Public health needs more
                <br />
                than one kind of talent.
              </h2>
            </div>
            <p>
              You don’t need to be a doctor to contribute. A healthier Africa needs different
              skills, fresh perspectives and people like you.
            </p>
          </div>
          <div className="talent-list">
            {talents.map((t) => (
              <span className="talent-item" key={t.label}>
                <t.icon className="size-4" strokeWidth={1.5} />
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="pathway-band">
        <div className="container">
          <div>
            <div className="eyebrow">Make it personal</div>
            <h2>
              Your background. Your interests.
              <br />
              Your contribution.
            </h2>
            <p>
              Connect what you care about with the strategy. Discover a participation pathway that
              starts with who you are.
            </p>
          </div>
          <Button asChild variant="hero">
            <Link to="/pathway">
              Discover my pathway <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section">
        <div className="container dual-section">
          <div>
            <div className="eyebrow">
              <MessageCircle className="size-4" /> A little curiosity goes a long way
            </div>
            <h2>
              Curious about YES!Health?
              <br />
              Ask anything.
            </h2>
            <p>
              Unpack an objective, explore a new idea or ask where to begin. The YES!Health Guide is
              a space for your questions.
            </p>
            <Button asChild variant="outline">
              <Link to="/ask" search={{ context: undefined }}>
                Ask the YES!Health Guide <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div>
            <div className="eyebrow">
              <Globe2 className="size-4" /> Turn understanding into action
            </div>
            <h2>
              Your next step
              <br />
              starts somewhere.
            </h2>
            <p>
              Explore sample pathways to programmes, learning resources and networks. Find a
              starting point for your public health journey.
            </p>
            <Button asChild variant="outline">
              <Link to="/opportunities">
                Explore opportunities <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
