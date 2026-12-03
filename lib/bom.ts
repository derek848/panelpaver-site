// Starter bill of materials for the PanelPaver concept.
// This is a concept-level draft: nothing here is a spec, quote or final choice.
// Edit freely. Rows show on the homepage and are given to the BOM agent.
// Use "TBD" for anything not decided yet. `status` is "concept" (in the current design)
// or "open" (an open question with options listed in notes).

export type BomItem = {
  system: string;
  part: string;
  qty: string;
  status: "concept" | "open";
  notes: string;
  unitCost?: string; // leave empty until there's a real quote
};

export const bom: BomItem[] = [
  // Chassis & structure
  { system: "Chassis", part: "Straddle portal frame (clears the torque tube)", qty: "1", status: "concept", notes: "Steel or aluminum weldment. Width set by row pitch and tube height." },
  { system: "Chassis", part: "Corner legs / uprights", qty: "4", status: "concept", notes: "Carry the suspension struts and wheel assemblies." },

  // Suspension
  { system: "Suspension", part: "Independent hydraulic strut", qty: "4", status: "concept", notes: "One per corner. Travel TBD; some sites see about 2 m corner-to-corner height difference." },
  { system: "Suspension", part: "Nitrogen gas spring / accumulator", qty: "4", status: "concept", notes: "Connected accumulator bank." },
  { system: "Suspension", part: "Accumulator bank manifold", qty: "1", status: "concept", notes: "Links corners so one wheel can drop while another climbs." },
  { system: "Suspension", part: "Controlled damping valve", qty: "4", status: "concept", notes: "Active or semi-active TBD." },
  { system: "Suspension", part: "Guided linkage", qty: "4", status: "concept", notes: "Keeps strut motion vertical under side load." },
  { system: "Suspension", part: "Strut position sensor", qty: "4", status: "concept", notes: "Feeds body height and leveling control." },

  // Drivetrain
  { system: "Drivetrain", part: "Wheel and flotation tire", qty: "4", status: "concept", notes: "Sized for soft ground and mud." },
  { system: "Drivetrain", part: "Drive motor", qty: "4", status: "open", notes: "Options: high-torque in-wheel electric hub motor, or hydraulic drive like container-handling gantries." },
  { system: "Drivetrain", part: "Steering actuator", qty: "TBD", status: "open", notes: "2-wheel vs 4-wheel steer TBD." },
  { system: "Drivetrain", part: "Brake (service + parking)", qty: "4", status: "concept", notes: "Parking brake must hold on site grade during placement." },

  // Power
  { system: "Power", part: "Battery pack", qty: "1", status: "concept", notes: "Capacity TBD from duty cycle (modules per shift)." },
  { system: "Power", part: "Hydraulic power unit (pump, reservoir, filter, cooler)", qty: "1", status: "concept", notes: "Electric-driven." },
  { system: "Power", part: "Charger / DC-DC converters", qty: "TBD", status: "concept", notes: "" },
  { system: "Power", part: "Onboard PV modules", qty: "TBD", status: "open", notes: "Community idea: a few modules on top to top up power and shade crews below." },

  // Module handling
  { system: "Module handling", part: "Upright pallet bay", qty: "1", status: "concept", notes: "Holds a pallet of 10 modules upright." },
  { system: "Module handling", part: "Pallet loading interface", qty: "1-2", status: "open", notes: "Loading from both ends could roughly double throughput." },
  { system: "Module handling", part: "Vertical lowering axis (gantry)", qty: "1", status: "concept", notes: "Lowers each module onto the rack plane." },
  { system: "Module handling", part: "Module carrier with height, pitch and roll adjust", qty: "1", status: "concept", notes: "Fine-tunes against a local reference on the tracker." },
  { system: "Module handling", part: "Adjustable spreader / gripper", qty: "1", status: "open", notes: "Vacuum vs edge grip TBD. Must fit several module sizes." },

  // Fastening
  { system: "Fastening", part: "Auto-fastening tool (clamp driver)", qty: "TBD", status: "open", notes: "Depends on racking clamp type. Fastening, not lifting, is the slow part today." },
  { system: "Fastening", part: "Attachment check sensor", qty: "1", status: "concept", notes: "Confirms each module is secured before moving on." },
  { system: "Fastening", part: "Connector mating mechanism", qty: "TBD", status: "open", notes: "Only needed if plug-and-play module connectors are adopted." },

  // Sensing & controls
  { system: "Sensing & controls", part: "Rack/tracker reference sensor (lidar or camera)", qty: "TBD", status: "open", notes: "Finds the local rack plane for each placement." },
  { system: "Sensing & controls", part: "IMU", qty: "1", status: "concept", notes: "Chassis pitch and roll." },
  { system: "Sensing & controls", part: "RTK GNSS receiver", qty: "1", status: "concept", notes: "Row and site positioning." },
  { system: "Sensing & controls", part: "Row-following cameras", qty: "TBD", status: "concept", notes: "" },
  { system: "Sensing & controls", part: "Main controller (industrial compute)", qty: "1", status: "concept", notes: "" },
  { system: "Sensing & controls", part: "Motor and valve controllers", qty: "TBD", status: "concept", notes: "" },
  { system: "Sensing & controls", part: "Wiring harness and connectors", qty: "1 set", status: "concept", notes: "" },

  // Safety
  { system: "Safety", part: "Emergency stop buttons", qty: "4+", status: "concept", notes: "At least one per side." },
  { system: "Safety", part: "Safety-rated area scanner", qty: "2+", status: "concept", notes: "Slows or stops near crews." },
  { system: "Safety", part: "Wireless remote pendant", qty: "1", status: "concept", notes: "" },
  { system: "Safety", part: "Warning lights and horn", qty: "1 set", status: "concept", notes: "" },
];

export const bomSystems = Array.from(new Set(bom.map((b) => b.system)));

export function bomText() {
  return bom
    .map((b) => `- [${b.system}] ${b.part} | qty: ${b.qty} | ${b.status === "open" ? "OPEN QUESTION" : "in concept"} | unit cost: ${b.unitCost || "TBD"}${b.notes ? ` | ${b.notes}` : ""}`)
    .join("\n");
}
