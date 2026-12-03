import type { Metadata } from "next";
import AgentChat from "@/components/AgentChat";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "Ask the agent" };

export default function AgentPage() {
  return (
    <>
      <h1>Ask the agent</h1>
      <p className="lede">
        Questions about {site.name}, the codebase or how to contribute. Answers come from the project README and open issues.
      </p>
      <AgentChat />
    </>
  );
}
