import Link from "next/link";
import { site, repoUrl } from "@/site.config";
import { contributors, contributorGroups } from "@/lib/contributors";
import AgentChat from "@/components/AgentChat";
import DeckViewer from "@/components/DeckViewer";
import Fundraising from "@/components/Fundraising";
import { bom, bomSystems } from "@/lib/bom";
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

function initials(name: string) {
  return name
    .split(/[(,]/)[0]
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .filter((ch) => /[A-Za-z]/.test(ch))
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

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
        <a className="btn" href="#fund">Fund the prototype</a>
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

      <section id="model" className="model-section">
        <h2>Explore the robot in 3D</h2>
        <p className="muted">Drag to rotate, scroll or pinch to zoom, and jump to the suspension or module-handling views. Concept model, not engineering CAD.</p>
        <iframe
          className="model-frame"
          src="/3d/panelpaver/index.html"
          title="Explore the PanelPaver robot in 3D"
          loading="lazy"
          allow="fullscreen"
        />
      </section>

      <Fundraising />

      <section id="agent" className="agent-section">
        <h2>Ask the agent</h2>
        <p className="muted">
          Pick an agent: General for the project and contributing, Engineering for design questions, or Bill of materials for the parts list.
        </p>
        <AgentChat />
      </section>

      <section id="deck" className="deck-section">
        <h2>Product deck</h2>
        <p className="muted">The current engineering concept, slide by slide. Use the arrows, swipe, or pick a slide below.</p>
        <DeckViewer />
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

      <h2>Bill of materials (draft)</h2>
      <p className="muted">
        A concept-level parts list, not a spec. Costs are TBD. Ask the Bill of materials agent about it, or suggest changes on GitHub.
      </p>
      <div className="bom">
        {bomSystems.map((sys) => {
          const items = bom.filter((b) => b.system === sys);
          return (
            <details key={sys}>
              <summary>
                <strong>{sys}</strong>
                <span className="meta">{items.length} parts{items.some((b) => b.status === "open") ? " · has open questions" : ""}</span>
              </summary>
              <ul>
                {items.map((b) => (
                  <li key={b.part}>
                    <div className="bom-row">
                      <span>{b.part}</span>
                      <span className="qty">{/^\d/.test(b.qty) ? `×${b.qty}` : `qty ${b.qty}`}</span>
                    </div>
                    {(b.status === "open" || b.notes) && (
                      <div className="meta">
                        {b.status === "open" && <span className="tag">Open</span>}
                        {b.notes}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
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
      <p className="muted">
        The people shaping {site.name}, most of them from the LinkedIn discussion on the concept post.
        {repoUrl && <> Want to be on this list? <a href={repoUrl}>Get involved on GitHub</a>.</>}
      </p>
      {contributorGroups.map((g) => {
        const people = contributors.filter((c) => c.type === g.type);
        if (!people.length) return null;
        return (
          <div key={g.type} className="people-group">
            {g.type !== "Founder" && (
              <h3 className="group-title">
                {g.title} <span className="count">{people.length}</span>
                {g.blurb && <span className="group-blurb">{g.blurb}</span>}
              </h3>
            )}
            <div className="cards people">
              {people.map((c) => (
                <div className="card person" key={c.name}>
                  <div className="person-head">
                    <span className="avatar" aria-hidden="true">{initials(c.name)}</span>
                    <div>
                      <h3>
                        {c.linkedin ? (
                          <a href={c.linkedin} target="_blank" rel="noopener noreferrer">{c.name}</a>
                        ) : (
                          c.name
                        )}
                      </h3>
                      {c.headline && <div className="headline">{c.headline}</div>}
                    </div>
                  </div>
                  <p>{c.contribution}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}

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
