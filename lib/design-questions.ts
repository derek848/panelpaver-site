// Open design questions, drawn from community feedback on the first concept post.
// Edit freely — these show on the homepage and are given to the site agent.
export type DesignQuestion = { area: string; question: string; ideas: string[] };

export const designQuestions: DesignQuestion[] = [
  {
    area: "Terrain",
    question: "How does it handle uneven ground, mud, slopes and soft sites like marshland?",
    ideas: [
      "Current concept: an independent hydraulic strut with a nitrogen gas spring at each corner, plus height, pitch and roll correction on the module carrier",
      "Open: how much travel is enough? Some sites see about 2 m of height difference corner to corner",
      "Placing modules on a surface that isn't level in either direction",
      "Crossing over torque tubes and purlins without damaging them in a ditch or pothole",
    ],
  },
  {
    area: "Fastening & wiring",
    question: "Lifting was never the slow part. Who clamps and wires each module?",
    ideas: [
      "Fasten modules automatically as they are lowered into place",
      "Plug-and-play connectors so no field wiring is needed, with an electrician only for inspection",
      "Run the same process in reverse to swap out a failed module",
    ],
  },
  {
    area: "Flexibility",
    question: "Can one machine handle different module sizes, racking systems and connectors?",
    ideas: [
      "Adjustable spreaders for different module sizes",
      "Start with one focused market: known racking, known modules, known site conditions",
    ],
  },
  {
    area: "Throughput",
    question: "How fast can it go, and does it need to stop for each module?",
    ideas: [
      "Place modules while moving, like a continuous production line",
      "Load pallets from both ends to roughly double throughput",
    ],
  },
  {
    area: "Drivetrain & structure",
    question: "What drives it, and how do we keep it stable?",
    ideas: [
      "High-torque in-wheel hub motors, or hydraulic drive borrowed from container-handling gantries",
      "Keep the center of gravity low",
      "Mount a few modules on top to power the rig and shade crews working below",
    ],
  },
  {
    area: "Economics",
    question: "Is it worth it? What share of EPC cost is module installation?",
    ideas: [
      "Measure ROI against total installed cost, not just machine speed",
      "Include safety and crew wellbeing, which are hard to price",
      "Compare with automating pile driving or post setting, which some see as the bigger prize",
    ],
  },
];

export function designQuestionsText() {
  return designQuestions
    .map((q) => `${q.area}: ${q.question}\n${q.ideas.map((i) => `  - ${i}`).join("\n")}`)
    .join("\n");
}
