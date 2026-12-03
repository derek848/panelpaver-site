import { getUpdates } from "@/lib/github";
import { site } from "@/site.config";

export const revalidate = 3600;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const updates = await getUpdates(40);
  const items = updates
    .map(
      (u) => `    <item>
      <title>${esc((u.kind === "release" ? "Release: " : "Merged: ") + u.title)}</title>
      <link>${esc(u.url)}</link>
      <guid>${esc(u.url)}</guid>
      <pubDate>${new Date(u.date).toUTCString()}</pubDate>
      ${u.body ? `<description>${esc(u.body)}</description>` : ""}
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(site.name)} updates</title>
    <link>${site.url}/updates</link>
    <description>${esc(site.tagline)}</description>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
