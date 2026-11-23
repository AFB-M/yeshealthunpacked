import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  LoaderCircle,
  RotateCcw,
  MessageCircle,
  Pencil,
  Square,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pageHead, objectives } from "@/data/strategy";
import {
  pathwayCountries,
  pathwayRoles,
  pathwayInterests,
  pathwayContributions,
} from "@/data/pathway";
import {
  newPathwayProfile,
  pathwayProfileSchema,
  pathwayResultSchema,
  type PathwayProfile,
  type PathwayResult,
} from "@/services/pathway-contract";
export const Route = createFileRoute("/pathway")({
  head: () =>
    pageHead(
      "Discover my pathway",
      "Discover a personalized, source-grounded starting point for your contribution to youth health in Africa.",
    ),
  component: Pathway,
});
const steps = ["Your context", "Your interests", "Your experience", "Your contribution"];
const sessionKey = "yes-health-pathway-session-v1";
function Pathway() {
  const [profile, setProfile] = useState<PathwayProfile>(newPathwayProfile);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<PathwayResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Connecting your interests to possibilities…");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const abort = useRef<AbortController | null>(null);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(sessionKey);
      if (raw) {
        const saved = JSON.parse(raw);
        const p = pathwayProfileSchema.safeParse(saved.profile);
        if (p.success) {
          setProfile(p.data);
          const restored = pathwayResultSchema.safeParse(saved.result);
          if (restored.success) {
            setResult(restored.data);
            setShowResult(true);
          }
        }
      }
    } catch {
      /* Optional session storage. */
    }
    setReady(true);
    return () => abort.current?.abort();
  }, []);
  useEffect(() => {
    if (ready)
      try {
        sessionStorage.setItem(sessionKey, JSON.stringify({ profile, result }));
      } catch {
        /* Continue in memory. */
      }
  }, [profile, result, ready]);
  const toggle = (field: "roles" | "interests" | "contributions", value: string) =>
    setProfile((p) => ({
      ...p,
      [field]: p[field].includes(value)
        ? p[field].filter((v) => v !== value)
        : [...p[field], value],
    }));
  const reset = () => {
    abort.current?.abort();
    setProfile(newPathwayProfile());
    setResult(null);
    setShowResult(false);
    setLoading(false);
    setStep(0);
    setError("");
    try {
      sessionStorage.removeItem(sessionKey);
      localStorage.removeItem("yes-health-profile");
    } catch {
      /* Optional storage. */
    }
  };
  const generate = async () => {
    setError("");
    setLoading(true);
    setStatus("Connecting your profile to verified strategy evidence…");
    const controller = new AbortController();
    abort.current = controller;
    try {
      const response = await fetch("/api/pathway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
        signal: controller.signal,
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message ?? "Pathway generation is temporarily unavailable.");
      }
      if (!response.body) throw new Error("No pathway response was received.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let completed = false;
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.type === "status") setStatus(event.message);
        if (event.type === "error") throw new Error(event.message);
        if (event.type === "result") {
          setResult(pathwayResultSchema.parse(event.data));
          setShowResult(true);
          completed = true;
        }
      };
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) consume(line);
        if (done) break;
      }
      consume(buffer);
      if (!completed)
        throw new Error("Your pathway was interrupted. Your responses are still here.");
    } catch (e) {
      if (!controller.signal.aborted)
        setError(e instanceof Error ? e.message : "Your pathway couldn't be generated.");
    } finally {
      if (abort.current === controller) {
        abort.current = null;
        setLoading(false);
      }
    }
  };
  const choices = (options: string[], field: "roles" | "interests" | "contributions") => (
    <div className="choice-grid">
      {options.map((option) => (
        <Button
          variant="choice"
          key={option}
          aria-pressed={profile[field].includes(option)}
          onClick={() => toggle(field, option)}
        >
          {option}
          {profile[field].includes(option) ? (
            <Check className="size-4 shrink-0" />
          ) : (
            <span className="size-4 border rounded-sm shrink-0" />
          )}
        </Button>
      ))}
    </div>
  );
  if (loading)
    return (
      <main className="pathway-page">
        <div className="container loading-pathway" role="status">
          <LoaderCircle className="size-10 motion-safe:animate-spin" />
          <h2>Your pathway is taking shape.</h2>
          <p>{status}</p>
          <Button variant="outline" onClick={() => abort.current?.abort()}>
            <Square className="size-4" />
            Stop generation
          </Button>
        </div>
      </main>
    );
  if (showResult && result)
    return (
      <main>
        <section className="page-intro">
          <div className="container">
            <div className="eyebrow">Your Pathway · A personal interpretation</div>
            <h1>{result.title}</h1>
            <p>{result.explanation}</p>
            <div className="result-summary">
              {[profile.country, ...profile.roles, ...profile.interests]
                .filter(Boolean)
                .map((v) => (
                  <span className="tag" key={v}>
                    {v}
                  </span>
                ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setShowResult(false);
                  setStep(0);
                }}
              >
                <Pencil />
                Edit my profile
              </Button>
              <Button onClick={generate}>
                <RotateCcw />
                Regenerate pathway
              </Button>
              <Button variant="ghost" onClick={reset}>
                <RotateCcw />
                Start again
              </Button>
            </div>
            {error && (
              <p role="alert" className="notice mt-5">
                {error}
              </p>
            )}
          </div>
        </section>
        <section className="section">
          <div className="container">
            <h2>Where you fit in YES!Health</h2>
            <p className="text-muted-foreground">
              Personalized alignments—not official rankings or assignments.
            </p>
            <div className="results-grid">
              {result.alignments.map((a, i) => {
                const objective = objectives.find((o) => o.id === a.objective);
                return (
                  <article className="result-card" key={a.objective}>
                    <span className="eyebrow">
                      Alignment {i + 1} · Objective {a.objective}
                    </span>
                    {objective && <objective.icon className="size-7 text-primary mt-4" />}
                    <h3>{a.title}</h3>
                    <p>{a.why}</p>
                    <h4 className="text-sm mt-5">Strategy-backed direction</h4>
                    <p>{a.direction}</p>
                    {a.citations.map((c) => (
                      <a
                        key={c.id}
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 text-muted-foreground"
                      >
                        <BookOpen className="size-3 shrink-0 mt-1" />
                        <span>
                          {c.section} · {/^[0-9]/.test(c.page) ? `p. ${c.page}` : c.page}
                        </span>
                      </a>
                    ))}
                    <Button asChild variant="outline">
                      <Link
                        to="/explore/$objective"
                        params={{ objective: `objective-${a.objective}` }}
                      >
                        Explore objective <ArrowUpRight />
                      </Link>
                    </Button>
                  </article>
                );
              })}
            </div>
            <div className="dual-section mt-10">
              <div>
                <h2>Your potential contribution</h2>
                <ul className="list-disc pl-5 space-y-3 text-muted-foreground">
                  {result.contributions.map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Areas you could develop</h2>
                {result.development.map((d, i) => (
                  <div key={i} className="mb-6">
                    <h3 className="text-base">{d.area}</h3>
                    <p>{d.why}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12">
              <div className="eyebrow">Suggested actions</div>
              <h2>Your next steps</h2>
              <ol className="list-decimal pl-5 space-y-4 text-muted-foreground max-w-3xl">
                {result.actions.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ol>
              {result.uncertainty && (
                <p className="text-sm text-muted-foreground mt-6">{result.uncertainty}</p>
              )}
            </div>
            <div className="mt-12 border-t pt-8">
              <h2>Your starting point</h2>
              <p className="max-w-3xl">{result.startingPoint}</p>
              <p className="text-sm text-muted-foreground">
                The Take Action directory currently contains sample listings, not verified
                opportunities.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link
                    to="/ask"
                    search={{ context: `My pathway is ${result.title}. ${result.startingPoint}` }}
                  >
                    <MessageCircle />
                    Explore with the AI Guide
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/opportunities">
                    Take Action directory <ArrowUpRight />
                  </Link>
                </Button>
                <Button variant="ghost" onClick={() => setShowResult(false)}>
                  <ArrowLeft />
                  Back to my profile
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">Discover → Understand → Connect → Act</div>
          <h1>Find your place in YES!Health.</h1>
          <p>
            Connect your background and ambitions with a practical starting point for youth health
            in Africa. Every question is optional.
          </p>
        </div>
      </section>
      <section className="pathway-page">
        <div className="container pathway-layout">
          <aside className="step-list" aria-label="Pathway progress">
            {steps.map((s, i) => (
              <div
                className={`step-item ${step === i ? "current" : ""} ${step > i ? "completed" : ""}`}
                key={s}
              >
                <span className="step-counter">
                  {step > i ? <Check className="size-3" /> : i + 1}
                </span>
                <span className="step-label">{s}</span>
              </div>
            ))}
          </aside>
          <div className="form-content min-w-0">
            <div className="eyebrow">Step {step + 1} of 4 · Optional</div>
            {step === 0 ? (
              <>
                <h2>Where are you starting from?</h2>
                <label className="block text-sm mt-6 mb-2" htmlFor="pathway-country">
                  Where are you based?
                </label>
                <Select
                  value={profile.country || "unspecified"}
                  onValueChange={(v) =>
                    setProfile((p) => ({ ...p, country: v === "unspecified" ? "" : v }))
                  }
                >
                  <SelectTrigger id="pathway-country" className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Prefer not to say</SelectItem>
                    {pathwayCountries.map((c) => (
                      <SelectItem value={c} key={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <h3 className="mt-8 text-lg">What best describes you?</h3>
                <p>Choose all that feel relevant.</p>
                {choices(pathwayRoles, "roles")}
              </>
            ) : step === 1 ? (
              <>
                <h2>What are you interested in?</h2>
                <p>Explore as many connections as you like.</p>
                {choices(pathwayInterests, "interests")}
              </>
            ) : step === 2 ? (
              <>
                <h2>What would you like to bring—or discover?</h2>
                <label htmlFor="experience" className="block text-sm mt-6 mb-2">
                  Skills or experience (optional)
                </label>
                <p>
                  Tell us about skills you've developed, projects you've worked on, organizations
                  you've been involved with, or experiences that might be relevant. You can also
                  leave this blank if you're just starting out.
                </p>
                <Textarea
                  id="experience"
                  maxLength={1500}
                  rows={4}
                  value={profile.experience}
                  onChange={(e) => setProfile((p) => ({ ...p, experience: e.target.value }))}
                />
                <label htmlFor="aspirations" className="block text-sm mt-8 mb-2">
                  What would you like to do or achieve? (optional)
                </label>
                <p>
                  What would you like to contribute to health in Africa, explore, learn, or become
                  involved in?
                </p>
                <Textarea
                  id="aspirations"
                  maxLength={1500}
                  rows={4}
                  value={profile.aspirations}
                  onChange={(e) => setProfile((p) => ({ ...p, aspirations: e.target.value }))}
                />
              </>
            ) : (
              <>
                <h2>How would you prefer to contribute?</h2>
                <p>You can choose several—or keep exploring.</p>
                {choices(pathwayContributions, "contributions")}
              </>
            )}
            {error && (
              <div role="alert" className="notice mt-6">
                <Info className="size-4" />
                <span>{error}</span>
              </div>
            )}
            <div className="form-actions flex-wrap gap-3">
              <Button variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft />
                Previous
              </Button>
              <Button onClick={() => (step === 3 ? generate() : setStep((s) => s + 1))}>
                {step === 3 ? "Discover My Pathway" : "Next"}
                <ArrowRight />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {step < 3 && (
                <Button variant="link" onClick={generate}>
                  Discover My Pathway now
                </Button>
              )}
              {result && (
                <Button variant="link" onClick={() => setShowResult(true)}>
                  Return to my pathway
                </Button>
              )}
              <Button variant="ghost" onClick={reset}>
                <RotateCcw className="size-4" />
                Clear my responses
              </Button>
            </div>
            <p className="text-xs mt-6">
              Your optional answers personalize AI guidance. Kept in this browser session only, not
              saved as a profile. Avoid sensitive information.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
