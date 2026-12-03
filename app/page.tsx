import Link from "next/link";
import { site, repoUrl, contributors } from "@/site.config";
import AgentChat from "@/components/AgentChat";
import { getUpdates } from "@/lib/github";
import { designQuestions } from "@/lib/design-questions";

export const revalidate = 3600;

const STEPS = [
  { title: "Straddle the row", text: "A four-wheel carrier drives along the row over the torque tube, with an upright pallet of modules on board." },
  { title: "Each corner adjusts", text: "Independent hydraulic struts with nitrogen gas springs let one wheel drop into a rut while another climbs a shoulder." },
  { title: "Find the rack", text: "The carrier tunes its height, pitch and roll against the tracker, so the module sits square even when the chassis isn't." },
  { title: "Lower, check, repeat", text: "One module is lowered into place, its attachment is checked, and the rig moves on to the next." },
];

const ROLES = [
  { title: "Mechanical & structures", text: "Chassis, suspension, gantry, module handling and spreaders." },
  { title: "Electrical & controls", text: "Drive systems, connectors, auto-fastening, autonomy and safety." },
  { title: "Field crews & EPCs", text: "Real site conditions, racking quirks and what actually slows installs down." },
  { title: "Economics", text: "Install costs, ROI models and where automation pays off." },
];

export default async function Home() {
  const updates = await getUpdates(5);

  return (
    <>
      <p className="eyebrow">Open source · early concept</p>
      <h1>{site.name}</h1>
      <p className="lede">{site.tagline}</p>
      <p>{site.description}</p>

      <div className="btns">
        {repoUrl && <a className="btn primary" href={repoUrl}>Contribute on GitHub</a>}
        <a className={repoUrl ? "btn" : "btn primary"} href="#agent">Ask the agent</a>
        <Link className="btn" href="/updates">Latest updates</Link>
      </div>

      {site.video.youtubeId && (
        <figure className="video">
          <div className="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${site.video.youtubeId}?rel=0`}
              title={`${site.name} concept video`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          {site.video.caption && <figcaption>{site.video.caption}</figcaption>}
        </figure>
      )}

      <section id="agent" className="agent-section">
        <h2>Ask the agent</h2>
        <p className="muted">
          Questions about {site.name}, the codebase or how to contribute. Answers come from the project README and open issues.
        </p>
        <AgentChat />
      </section>

      <h2>How it works</h2>
      <ol className="steps">
        {STEPS.map((s) => (
          <li key={s.title}>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>

      <h2>Open design questions</h2>
      <p className="muted">
        These came straight from the first round of feedback and heckling. Each one needs people who know the problem.
      </p>
      <div className="cards">
        {designQuestions.map((q) => (
          <div className="card" key={q.area}>
            <span className="tag">{q.area}</span>
            <h3>{q.question}</h3>
            <ul>
              {q.ideas.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>Who we need</h2>
      <div className="cards four">
        {ROLES.map((r) => (
          <div className="card" key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </div>
        ))}
      </div>

      <h2>Contributors</h2>
      <p className="muted">The people shaping {site.name}, many of them from the LinkedIn discussion.</p>
      <div className="cards four">
        {contributors.map((c, i) => (
          <div className={`card person${c.placeholder ? " open" : ""}`} key={`${c.name}-${i}`}>
            <span className="avatar" aria-hidden="true">
              {c.placeholder ? "+" : c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <h3>{c.placeholder ? "Open seat" : c.name}</h3>
            <p>{c.role}</p>
            {c.linkedin ? (
              <a href={c.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            ) : c.placeholder && repoUrl ? (
              <a href={repoUrl}>Get involved</a>
            ) : null}
          </div>
        ))}
      </div>

      <h2>Recent activity</h2>
      {updates.length ? (
        <ul className="feed">
          {updates.map((u) => (
            <li key={u.url}>
              <span className={`tag ${u.kind}`}>{u.kind === "release" ? "Release" : "Merged"}</span>
              <a href={u.url}>{u.title}</a>
              <div className="meta">
                {new Date(u.date).toLocaleDateString("en-US", { dateStyle: "medium" })}
                {u.author && ` · @${u.author}`}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">Design updates will show up here once the GitHub repo is live.</div>
      )}
    </>
  );
}
