import type { Dictionary } from "@/messages/id";

export default function HomeAbout({ copy }: { copy: Dictionary["home"] }) {
  return (
    <section id="about" className="home-section home-about" aria-labelledby="about-title">
      <div className="home-section-heading">
        <span className="home-eyebrow">{copy.aboutEyebrow}</span>
        <h2 id="about-title">{copy.aboutTitle}</h2>
        <p>{copy.aboutIntro}</p>
      </div>
      <div className="home-about-grid">
        <div className="home-about-statement"><p>{copy.aboutDirection}</p></div>
        <div className="home-about-details">
          <div>
            <h3>{copy.aboutTrainingLabel}</h3>
            <p>{copy.aboutTraining}</p>
          </div>
          <div>
            <h3>{copy.aboutToolsLabel}</h3>
            <ul>{copy.aboutTools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
