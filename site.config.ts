// Everything project-specific lives here. Edit this file first.

// The road to launch, shown as the status bar at the top of every page.
// Move `current` forward as each milestone is reached (0 = first step).
export const launch = {
  current: 1,
  steps: [
    { label: "Concept", detail: "60-second concept animation shared on LinkedIn" },
    { label: "Feedback", detail: "Collecting input from installers, engineers and EPCs" },
    { label: "Design spec", detail: "Open spec for chassis, suspension and module handling" },
    { label: "Company", detail: "Form the company and the founding team" },
    { label: "Prototype", detail: "Build and test a working carrier" },
    { label: "Field pilot", detail: "First rows installed on a live site with an EPC partner" },
    { label: "Deploy", detail: "Robots installing modules on utility-scale sites" },
  ],
};

// People who've helped shape PanelPaver. Add a LinkedIn profile URL for each.
// Entries marked `placeholder: true` show as "open seat" cards. Replace them with real people.
export const contributors: {
  name: string;
  role: string;
  linkedin?: string;
  placeholder?: boolean;
}[] = [
  { name: "Derek Chase", role: "Founder", linkedin: "" },
  { name: "Your name here", role: "Mechanical & structures", placeholder: true },
  { name: "Your name here", role: "Electrical & controls", placeholder: true },
  { name: "Your name here", role: "Field crews & EPCs", placeholder: true },
];

export const site = {
  name: "PanelPaver",
  url: "https://panelpaver.com",
  tagline: "An open source solar installer that works with gravity, not against it.",
  // Used on the homepage and fed to the site agent as grounding.
  description:
    "Most solar installation robots fight gravity: an arm lifts every module up and over, which adds complexity, and the machines are small for the job. PanelPaver is a concept for a four-wheel carrier that straddles the row, carries an upright pallet of modules and lowers them onto the racking one at a time. Each wheel has its own suspension, so the rig stays level on rough ground. The design is being worked out in the open, and engineers, installers and skeptics are all welcome.",
  founder: "Derek Chase",
  // Concept video on the homepage (the ID from the YouTube link). Set to "" to hide it.
  video: {
    youtubeId: "kZOvzZhiMvE",
    caption: "The 60-second concept animation. Illustrative, not to scale or real timing.",
  },
  // GitHub repo the updates feed and agent read from. Leave owner empty until the repo exists.
  github: {
    owner: "derek848",
    repo: "panelpaver-site",
  },
  links: {
    discussions: "", // e.g. https://github.com/org/repo/discussions
    chat: "", // e.g. Discord invite
  },
  // Extra facts the agent should know (contributing rules, roadmap, FAQs).
  agentNotes: `
- PanelPaver is an early-stage concept, not a product. There are no specs, prices or shipping dates yet. Don't invent any.
- It is aimed at utility-scale ground-mount solar.
- How the current concept works (from the 60-second concept animation, which is illustrative and not to scale or real timing):
  1. A four-wheel carrier drives along the row, straddling the torque tube, carrying an upright pallet of 10 modules.
  2. It takes one module from the pallet and lowers it onto the local rack plane, guiding height and angle.
  3. Each corner has an independent hydraulic strut with a nitrogen gas spring (connected accumulator bank, controlled damping, guided linkage). A wheel can drop into a rut while the opposite one rides up a shoulder, and the chassis corrects its body height for the site grade.
  4. The module carrier then fine-tunes height, pitch and roll against a local reference on the tracker, so the module sits square even when the chassis isn't.
  5. Each placement gets an attachment check, then the rig moves on and repeats down the uneven row.
- The concept was first shared on LinkedIn and drew a lot of feedback from installers, engineers and EPC people. The main open questions are listed below.
- Skeptical feedback is welcome. If someone raises a concern, acknowledge it honestly and point them to where they can add it (GitHub issues or discussions).
- If asked about jobs and automation, be balanced: the goal people raised is safer, faster installs, and the debate is open.
- Road to launch (current stage is "${launch.steps[launch.current].label}"): ${launch.steps.map((s) => s.label).join(" → ")}. Don't give dates for future stages.
`,
};

export const repoUrl = site.github.owner
  ? `https://github.com/${site.github.owner}/${site.github.repo}`
  : "";
