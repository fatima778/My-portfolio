import "./Github.css";

const GITHUB_USERNAME = "fatima778";

export default function Github() {
  return (
    <section id="github" className="section github">
      <p className="section-eyebrow">Open Source</p>
      <h2 className="section-heading">Built in Public.</h2>
      <p className="section-sub">
        Commits, repositories and contributions — the work behind the
        portfolio.
      </p>

      <div className="github__panel glass">
        <img
          className="github__graph"
          src={`https://ghchart.rshah.org/9b6bff/${GITHUB_USERNAME}`}
          alt={`${GITHUB_USERNAME} GitHub contribution graph`}
          loading="lazy"
        />
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Explore My GitHub →
        </a>
      </div>
    </section>
  );
}
