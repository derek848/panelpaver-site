import type { Metadata } from "next";
import { getUpdates } from "@/lib/github";
import { repoUrl } from "@/site.config";

export const metadata: Metadata = { title: "Updates" };
export const revalidate = 3600;

export default async function UpdatesPage() {
  const updates = await getUpdates(40);

  return (
    <>
      <h1>Updates</h1>
      <p className="lede">
        Releases and merged pull requests, pulled from GitHub every hour.{" "}
        <a href="/updates/rss.xml">Subscribe via RSS</a>.
      </p>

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
              {u.body && <p className="meta">{u.body}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          No updates yet. {repoUrl ? "Check back after the first merged PR." : "Set github.owner and github.repo in site.config.ts."}
        </div>
      )}
    </>
  );
}
