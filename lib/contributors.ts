// People who've shaped PanelPaver, mostly from the LinkedIn discussion on the concept post.
// Imported from "PanelPaver Feedback Contributors.xlsx" (rows marked Add? = TRUE).
// To add someone, copy a line. `type` groups them on the homepage.

export type ContributorType = "Founder" | "Design input" | "Critique / question";

export type Contributor = {
  name: string;
  headline: string;
  type: ContributorType;
  contribution: string;
  linkedin: string;
  github?: string;
};

export const contributors: Contributor[] = [
  {"name": "Derek Chase", "headline": "Founder", "type": "Founder", "contribution": "Concept, animation and project lead", "linkedin": ""},
  {"name": "Randy J.", "headline": "Energy Sector", "type": "Design input", "contribution": "High center of gravity concern; add 4-6 modules over the pallet rig for crew shade + onboard power; adjustable spreaders for module size variants; independent column suspension", "linkedin": "https://www.linkedin.com/in/randy-j-a724671ab/"},
  {"name": "Ryan Wallace", "headline": "Husband, Father, Data Geek", "type": "Design input", "contribution": "For NE US/Europe terrain, mount wheels on independently extending/articulating pylons to self-level on up to ~2m of corner-to-corner unevenness", "linkedin": "https://www.linkedin.com/in/ryanbaileywallace/"},
  {"name": "Steve C", "headline": "", "type": "Design input", "contribution": "Plug-and-play connectors so no field wiring; lay main current-carrying cabling in the rails before panels go on; run 3+ install vehicles", "linkedin": "https://www.linkedin.com/in/steve-c-a0728a241/"},
  {"name": "Michael Waggoner", "headline": "Mechanical and project design engineer", "type": "Design input", "contribution": "Frame building is the main labor, so an automated post setter going first may be the real win; connectorizing lowers labor cost", "linkedin": "https://www.linkedin.com/in/mikewagg/"},
  {"name": "David Barnaby", "headline": "Operations / process improvement", "type": "Design input", "contribution": "Continuous-motion placement (from high-speed manufacturing): machine should lay panels while rolling, not stop per panel", "linkedin": "https://www.linkedin.com/in/david-barnaby-56a4648/"},
  {"name": "John Smart", "headline": "Vice General Manager, Head of R&D", "type": "Design input", "contribution": "Load two panel packages, feeding from both ends, to roughly double throughput", "linkedin": "https://www.linkedin.com/in/john-smart-solar-tracker/"},
  {"name": "Robert Dally", "headline": "Founder of Sun and Steel Solar, NV LLC", "type": "Design input", "contribution": "Use the rails and torque tubes as trolley rails during muddy conditions", "linkedin": "https://www.linkedin.com/in/robertdally007/"},
  {"name": "Kai Justice", "headline": "Director of Engineering at Vanair", "type": "Design input", "contribution": "Offered in-wheel hub motors (2000 ft-lb continuous torque) he designed and built to drive the rig", "linkedin": "https://www.linkedin.com/in/kai-justice/"},
  {"name": "Hugo Torres (雨果)", "headline": "Mechanical Engineer, Renewable Energy, Solar PV", "type": "Design input", "contribution": "Terrain handling: complex terrain, mud, structure height/inclination changes; needs wider suspension range and higher ground clearance", "linkedin": "https://www.linkedin.com/in/hugo-machado-torres/"},
  {"name": "Aaron J. Adams", "headline": "Founder/Managing Director, Bonsai Energy Group", "type": "Design input", "contribution": "Compensate for variation in pile top reveal and topography changes", "linkedin": "https://www.linkedin.com/in/aaron-j-adams-6929a37/"},
  {"name": "Donald Prather", "headline": "Unique Zone Control", "type": "Design input", "contribution": "Needs a mechanism to set panels at optimal tilt angles for different locations", "linkedin": "https://www.linkedin.com/in/donald-prather-68612627/"},
  {"name": "Conrad Chase", "headline": "Wiring America", "type": "Design input", "contribution": "Look at PODS' PODZILLA container-handling exoskeleton as an analog for the delivery/placement mechanism", "linkedin": "https://www.linkedin.com/in/wiringamerica/"},
  {"name": "Ulrich Penski", "headline": "CEO X-Soft (Germany); T.R.S.", "type": "Design input", "contribution": "Shared a delivery concept using four transport drones", "linkedin": "https://www.linkedin.com/in/upenski/"},
  {"name": "Chris Bowman", "headline": "VP Software; previously Tesla, GE, Form Energy", "type": "Design input", "contribution": "Take on auto-fastening and wiring too and you'll win", "linkedin": "https://www.linkedin.com/in/chris-bowman-98128715/"},
  {"name": "Khalifa Saber", "headline": "Marketing Manager, BRE", "type": "Critique / question", "contribution": "Lifting was never the bottleneck, clamping is; other install robots still hand final fastening to humans", "linkedin": "https://www.linkedin.com/in/khalifasaber/"},
  {"name": "Zachariya El-ahmad", "headline": "Sydney electrician", "type": "Critique / question", "contribution": "Who wires the panels after they're laid? Laying is the quick part", "linkedin": "https://www.linkedin.com/in/zachariya-el-ahmad/"},
  {"name": "Simon Buchwald", "headline": "Managing Director at Amatek Design", "type": "Critique / question", "contribution": "Clips or screws? Who finishes and checks mounting, connects and tests?", "linkedin": "https://www.linkedin.com/in/simon-buchwald-7885064/"},
  {"name": "Scott Peters", "headline": "CEO and Co-Founder at Construction Robotics", "type": "Critique / question", "contribution": "Great concept, but flexibility is the key hurdle: varying panels, racking, connections and site conditions", "linkedin": "https://www.linkedin.com/in/scott-peters-994a8a1/"},
  {"name": "Kellie Macpherson", "headline": "COO, Radian Generation; SEIA Board Member", "type": "Critique / question", "contribution": "Working with gravity makes sense; how will it handle uneven terrain?", "linkedin": "https://www.linkedin.com/in/kelliemacpherson/"},
  {"name": "Ahmad Abdullah, PhD, PE", "headline": "Rethinking How We Build and Operate The Grid", "type": "Critique / question", "contribution": "Value depends on module install as a % of EPC cost; asks why EPCs haven't adopted install robots since 2020 and for an ROI on risk exposure", "linkedin": "https://www.linkedin.com/in/ahmadmabdullah/"},
  {"name": "Matthew Breyfogle", "headline": "Renewable Energy Project Leader", "type": "Critique / question", "contribution": "Argued the ROI case: replacing labor with robots lowers risk exposure (injury, per diem, insurance), not just labor cost", "linkedin": "https://www.linkedin.com/in/matthew-b-557516214/"},
  {"name": "Alfredo Cosson", "headline": "Project Director, Large-Scale Solar & HV Transmission", "type": "Critique / question", "contribution": "Suggests automating pile driving (picking/positioning piles) would add more value; module install is already fast", "linkedin": "https://www.linkedin.com/in/alfredo-cosson/"},
  {"name": "Olivia Cooper", "headline": "Senior Supply Chain Manager, Arise Solar", "type": "Critique / question", "contribution": "Value hinges on throughput and total installed cost, plus continuous install with precision and safety", "linkedin": "https://www.linkedin.com/in/olivia-cooper-74980a249/"},
  {"name": "Junio S.", "headline": "Solar Energy Professional", "type": "Critique / question", "contribution": "Automation should reduce complexity; reliability, setup time and site adaptability matter beyond panel handling", "linkedin": "https://www.linkedin.com/in/junio-souza-/"},
  {"name": "Paul Morrison", "headline": "Architecture, Urban Design", "type": "Critique / question", "contribution": "Could it also clean panels? Cites robotic dry cleaning at a large desert solar park", "linkedin": "https://www.linkedin.com/in/paul-morrison-b89320403/"},
  {"name": "Joe Northfield", "headline": "Solar PV Construction & Commissioning Supervisor", "type": "Critique / question", "contribution": "Site constraint: they build on marshland", "linkedin": "https://www.linkedin.com/in/joe-northfield-654306146/"},
  {"name": "Nicholas Park", "headline": "Power Plant Professional", "type": "Critique / question", "contribution": "Supportive; argues there's more to the case than ROI and other factors belong in it", "linkedin": "https://www.linkedin.com/in/nicholas-park-46207356/"},
];

export const contributorGroups: { type: ContributorType; title: string; blurb: string }[] = [
  { type: "Founder", title: "Founder", blurb: "" },
  { type: "Design input", title: "Design input", blurb: "Ideas that shaped the concept." },
  { type: "Critique / question", title: "Critiques & questions", blurb: "The hard questions that set the open design problems." },
];
