import { redirect } from "next/navigation";

// The agent now lives on the homepage. Keep old /agent links working.
export default function AgentPage() {
  redirect("/#agent");
}
