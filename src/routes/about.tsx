import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { pageHead, strategyUrl } from "@/data/strategy";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About the platform",
      "Learn about the independent YES!Health Unpacked platform, its youth-focused purpose and source-grounded AI guidance.",
    ),
  component: About,
});
function About() {
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">A shared future. An independent perspective.</div>
          <h1>
            Making the strategy
            <br />
            more human. More accessible.
          </h1>
          <p>
            YES!Health Unpacked connects a continental vision with individual curiosity, talent and
            ambition.
          </p>
        </div>
      </section>
      <section className="section">
        <article className="container prose-page">
          <div className="notice">
            <ShieldCheck className="size-5" />
            <span>
              This is an independent exploratory platform. It is not affiliated with, commissioned
              by or endorsed by Africa CDC.
            </span>
          </div>
          <h2>What is YES!Health Unpacked?</h2>
          <p>
            An independent digital engagement prototype designed to help young Africans discover,
            understand and engage with the Africa CDC Strategy for Youth Engagement and
            Participation in Global Health (YES!Health 2025–2028). It turns a lengthy strategic
            document into a more accessible exploration—not just a chatbot.
          </p>
          <h2>Why we’re developing it</h2>
          <p>
            A strategy can open possibilities. But young people need ways to understand those
            possibilities and connect them with their own lives. This platform explores how clear
            content, interactive experiences and personal guidance can help bridge that gap.
          </p>
          <h2>Who it is for</h2>
          <p>
            Young Africans from diverse backgrounds: health students, technology professionals,
            researchers, entrepreneurs, youth advocates, community volunteers and anyone curious
            about contributing to public health. Nigeria is the initial pilot context; the vision
            and interface are continental.
          </p>
          <h2>How we use the strategy</h2>
          <p>
            The five strategic objectives are starting points for exploration. The detailed
            summaries, activities and participation ideas in this prototype are draft illustrative
            content, not verified quotations or official commitments. The original Africa CDC
            strategy remains the authoritative source.
          </p>
          <a className="section-link" href={strategyUrl} target="_blank" rel="noreferrer">
            Read the official Africa CDC YES!Health strategy <ArrowUpRight className="size-4" />
          </a>
          <h2>A transparent approach to AI</h2>
          <p>
            The AI Guide retrieves verified passages from the official strategy and generates
            source-grounded explanations. Its clickable references preserve the document's printed
            page labels. The pathway still uses simple matching rules, not an AI model.
          </p>
          <p>
            When the strategy does not provide enough evidence, the Guide says so. AI-generated
            recommendations remain exploratory guidance, not official recruitment, appointments,
            endorsements or medical advice.
          </p>
          <h2>Your information stays with you</h2>
          <p>
            No account is required. Personalisation is optional. Pathway responses are saved only in
            your browser where storage is available. Conversations last for the current page
            session; a limited recent history is sent securely for AI processing, not saved as a
            conversation record. Avoid sharing sensitive personal information. Contact details are
            removed before processing where recognisable.
          </p>
          <h2>No invented opportunities</h2>
          <p>
            Resource listings are clearly labelled sample content. They do not advertise active
            deadlines or applications. Links point only to genuine official information pages, and
            no sample listing is represented as verified or open.
          </p>
        </article>
      </section>
    </main>
  );
}
