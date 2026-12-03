import type { Metadata } from "next";
import Link from "next/link";
import { site, repoUrl } from "@/site.config";
import LaunchBar from "@/components/LaunchBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.tagline,
  alternates: { types: { "application/rss+xml": "/rss" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LaunchBar />
        <header className="nav">
          <div className="wrap nav-inner">
            <Link href="/" className="brand">{site.name}</Link>
            <nav>
              <Link href="/updates">Updates</Link>
              <Link href="/#model">3D</Link>
              <Link href="/#deck">Deck</Link>
              <Link href="/#agent">Ask the agent</Link>
              {repoUrl && <a href={repoUrl}>GitHub</a>}
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="wrap footer">
          <span>{site.name} is open source.</span>
          {repoUrl && <a href={repoUrl}>Contribute on GitHub</a>}
        </footer>
      </body>
    </html>
  );
}
