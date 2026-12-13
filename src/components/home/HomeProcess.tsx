import type { Dictionary } from "@/messages/id";

export default function HomeProcess({ copy }: { copy: Dictionary["home"] }) {
  return (
    <section id="process" className="home-section home-process" aria-labelledby="process-title">
      <div className="home-section-heading">
        <span className="home-eyebrow">{copy.processEyebrow}</span>
        <h2 id="process-title">{copy.processTitle}</h2>
        <p>{copy.processIntro}</p>
      </div>
      <ol className="home-process-list">
        {copy.processSteps.map((step, index) => (
          <li key={step.title}>
            <span className="home-process-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
      <p className="home-process-note">{copy.processDistinction}</p>
    </section>
  );
}
