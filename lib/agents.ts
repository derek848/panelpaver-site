// The site's agents. Each one shares the project context and adds its own focus.
// Safe to import from client components (no secrets here).

export type AgentId = "general" | "engineering" | "bom";

export type AgentDef = {
  id: AgentId;
  label: string;
  blurb: string;
  placeholder: string;
  suggestions: string[];
  maxTokens: number;
  focus: string; // added to the system prompt
};

export const agents: AgentDef[] = [
  {
    id: "general",
    label: "General",
    blurb: "Questions about the project, the codebase or how to contribute.",
    placeholder: "Ask about the project…",
    suggestions: [
      "What is PanelPaver?",
      "How would it handle uneven terrain?",
      "Who fastens and wires the modules?",
      "How can I contribute?",
    ],
    maxTokens: 1024,
    focus: `Your job: help visitors understand the project and help contributors get started.`,
  },
  {
    id: "engineering",
    label: "Engineering",
    blurb: "Mechanical, hydraulic, electrical and controls questions about the design.",
    placeholder: "Ask an engineering question…",
    suggestions: [
      "How much strut travel do we need for a 2 m corner difference?",
      "Hub motors or hydraulic drive?",
      "How do we keep the center of gravity low with a full pallet?",
      "How should the carrier find the rack plane?",
    ],
    maxTokens: 1500,
    focus: `You are the engineering agent. Act like a senior mechanical, hydraulic and controls engineer reviewing an early concept.
- Reason from first principles. When you estimate (loads, travel, power, stability, cycle time), state your assumptions and show the short calculation so others can check it.
- Lay out tradeoffs between options instead of picking one as settled. Tie answers to the open design questions and the draft BOM when relevant.
- Be honest about risks and unknowns, and say what test or data would settle a question.
- Nothing is specified yet. Never present an estimate as a spec, and suggest opening a GitHub issue to capture good ideas.`,
  },
  {
    id: "bom",
    label: "Bill of materials",
    blurb: "The draft parts list: what's in it, what's missing and what's still open.",
    placeholder: "Ask about parts…",
    suggestions: [
      "What's in the suspension system?",
      "Which parts are still open questions?",
      "What's missing from the BOM?",
      "Compare the drive motor options",
    ],
    maxTokens: 1500,
    focus: `You are the bill of materials agent. You know the draft BOM below and help people understand, extend and question it.
- Answer from the BOM first. Quote parts as "[System] Part (qty)".
- When asked what's missing, suggest specific additions with the system they belong to, a quantity and a one-line reason. Label them as suggestions, not part of the BOM.
- Unit costs are TBD. Only give cost ranges if asked, label them clearly as rough ballpark estimates, and never present them as quotes or name supplier prices as fact.
- Don't use markdown tables (the chat shows plain text). Use short lists.
- To change the BOM, point people to a GitHub issue or pull request editing lib/bom.ts.`,
  },
];

export const agentById = (id: string | undefined) => agents.find((a) => a.id === id) ?? agents[0];
