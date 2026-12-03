import { site } from "@/site.config";

const API = "https://api.github.com";
const REVALIDATE = 3600; // refresh GitHub data at most once an hour

export type UpdateItem = {
  kind: "release" | "pr";
  title: string;
  url: string;
  date: string;
  author?: string;
  body?: string;
};

async function gh<T>(path: string): Promise<T | null> {
  if (!site.github.owner || !site.github.repo) return null;
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const res = await fetch(`${API}/repos/${site.github.owner}/${site.github.repo}${path}`, {
      headers,
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getUpdates(limit = 30): Promise<UpdateItem[]> {
  type Release = { name: string; tag_name: string; html_url: string; published_at: string; body: string; author?: { login: string } };
  type PR = { title: string; html_url: string; merged_at: string | null; user?: { login: string } };

  const [releases, prs] = await Promise.all([
    gh<Release[]>("/releases?per_page=10"),
    gh<PR[]>("/pulls?state=closed&sort=updated&direction=desc&per_page=50"),
  ]);

  const items: UpdateItem[] = [
    ...(releases ?? []).map((r) => ({
      kind: "release" as const,
      title: r.name || r.tag_name,
      url: r.html_url,
      date: r.published_at,
      author: r.author?.login,
      body: r.body?.slice(0, 400),
    })),
    ...(prs ?? [])
      .filter((p) => p.merged_at)
      .map((p) => ({
        kind: "pr" as const,
        title: p.title,
        url: p.html_url,
        date: p.merged_at as string,
        author: p.user?.login,
      })),
  ];

  return items.sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, limit);
}

export async function getReadme(): Promise<string> {
  const data = await gh<{ content: string }>("/readme");
  if (!data?.content) return "";
  return Buffer.from(data.content, "base64").toString("utf8").slice(0, 12000);
}

export async function getOpenIssues(): Promise<string> {
  type Issue = { number: number; title: string; labels: { name: string }[]; pull_request?: unknown };
  const issues = await gh<Issue[]>("/issues?state=open&per_page=30");
  if (!issues) return "";
  return issues
    .filter((i) => !i.pull_request)
    .map((i) => `#${i.number} ${i.title}${i.labels.length ? ` [${i.labels.map((l) => l.name).join(", ")}]` : ""}`)
    .join("\n");
}
