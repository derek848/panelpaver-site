// Prototype fundraising tracker shown on the homepage.
// To update: change `raised` (and `backers` / `updated`), then commit.

export const fundraising = {
  title: "Fund the first prototype",
  goal: 60000,
  raised: 0,
  backers: 0,
  currency: "USD",
  updated: "2026-12-02", // YYYY-MM-DD
  // Where "Get in touch" goes: a mailto: link, contact form or payment link. Hidden while empty.
  contactUrl: "",
  contactLabel: "Get in touch",
  // What the money builds (from the product deck's path to the field pilot).
  funds: [
    { title: "Joint and access rig", text: "Bench tests with the actual module, rail and fastener." },
    { title: "Wheel and carrier rigs", text: "Loaded suspension response and safe holds." },
    { title: "Integrated cycle", text: "Capture, turn, place, attach and verify on one machine." },
    { title: "Field pilot prep", text: "A real row, agreed acceptance criteria and a manual baseline." },
  ],
};
