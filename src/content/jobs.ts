import type { Job, JobLogEntry } from "@/types";
import { TECHNICIANS } from "./team";

export const RECENT_JOBS: Job[] = [
  {
    slug: "fridge-not-cooling",
    town: "Reisterstown, MD",
    title: "Refrigerator Not Cooling",
    symptom: "Ice melted, cabinet warm",
    before: "/images/jobs/fridge-not-cooling-before.jpg",
    after: "/images/jobs/fridge-not-cooling-after.jpg",
  },
  {
    slug: "washer-not-spinning",
    town: "Owings Mills, MD",
    title: "Washer Not Spinning",
    symptom: "Not spinning, loud error tone",
    before: "/images/jobs/washer-not-spinning-before.jpg",
    after: "/images/jobs/washer-not-spinning-after.jpg",
  },
  {
    slug: "dryer-not-heating",
    town: "Pikesville, MD",
    title: "Dryer Not Heating",
    symptom: "Drum spins, zero heat output",
    before: "/images/jobs/dryer-not-heating-before.jpg",
    after: "/images/jobs/dryer-not-heating-after.jpg",
  },
];

/** Finished jobs (design data) — Recent Jobs, Job Detail and brand pages. Newest first. */
export const JOB_LOG: JobLogEntry[] = [
  {
    slug: "fridge-not-cooling",
    title: "Refrigerator Not Cooling",
    appliance: "refrigerator",
    brand: "whirlpool",
    town: "Reisterstown, MD",
    date: "Oct 09, 2026",
    symptom: "Ice melted, cabinet warm",
    model: "French-door refrigerator",
    timeOnSite: "1 hr 40 min",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem:
      "The fresh food section had climbed to 54°F and the freezer was soft. The compressor clicked on and off every few minutes.",
    diagnosis:
      "Dust-packed condenser coils had overheated the compressor, and the start relay had failed, so the compressor could not stay running.",
    repair:
      "Replaced the start relay, cleaned the condenser coils and fan, and confirmed the cabinet held 37°F before we left.",
    parts: ["Compressor start relay"],
    photos: [
      { src: "/images/work/tech-fridge-coils.jpg", tag: "During", caption: "Testing the start relay and compressor" },
      { src: "/images/work/fridge-organized.jpg", tag: "After", caption: "Back to 37°F the same afternoon" },
    ],
  },
  {
    slug: "washer-not-spinning",
    title: "Washer Not Spinning",
    appliance: "washer",
    brand: "samsung",
    town: "Owings Mills, MD",
    date: "Oct 07, 2026",
    symptom: "Not spinning, loud error tone",
    model: "Front-load washer",
    timeOnSite: "1 hr 15 min",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem:
      "The washer filled and washed but stopped before the spin cycle with an error tone, leaving clothes soaking wet.",
    diagnosis:
      "The drain pump filter was clogged with a sock and lint, and the motor hall sensor was giving false readings.",
    repair:
      "Cleared the filter and pump housing, replaced the hall sensor and ran a full spin test with a balanced load.",
    parts: ["Motor hall sensor"],
    photos: [
      { src: "/images/work/washer-laundry.jpg", tag: "Before", caption: "Drum full of water, cycle stopped" },
      { src: "/images/work/tech-washer-checklist.jpg", tag: "During", caption: "Pump filter cleared, sensor replaced" },
      { src: "/images/work/washer-dryer-pair.jpg", tag: "After" },
    ],
  },
  {
    slug: "dryer-not-heating",
    title: "Dryer Not Heating",
    appliance: "dryer",
    brand: "electrolux",
    town: "Pikesville, MD",
    date: "Oct 05, 2026",
    symptom: "Drum spins, zero heat output",
    model: "Electric dryer",
    timeOnSite: "1 hr 30 min",
    visit: "Next-day",
    technician: TECHNICIANS.team,
    problem: "The drum turned normally but clothes came out cold and damp after two full cycles.",
    diagnosis:
      "The heating element had burned open and the thermal fuse had blown, caused by a lint-blocked vent line.",
    repair:
      "Replaced the element and thermal fuse, cleaned the vent run to the outside wall and checked exhaust temperature.",
    parts: ["Heating element", "Thermal fuse"],
    photos: [
      { src: "/images/work/washer-laundry.jpg", tag: "Before" },
      { src: "/images/work/loading-washer.jpg", tag: "After", caption: "Full heat on the first test load" },
    ],
  },
  {
    slug: "dishwasher-leaking",
    title: "Dishwasher Leaking",
    appliance: "dishwasher",
    brand: "bosch",
    town: "Towson, MD",
    date: "Oct 02, 2026",
    symptom: "Water pooling on wood floor",
    model: "Built-in dishwasher",
    timeOnSite: "1 hr 10 min",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem: "Water was pooling under the kickplate and onto the hardwood floor after every cycle.",
    diagnosis: "The drain hose had split at the pump connection and the leak-protection float had tripped.",
    repair: "Replaced the drain hose, dried the base pan, reset the float and ran a test cycle with the kickplate off.",
    parts: ["Drain hose", "Hose clamp"],
    photos: [
      { src: "/images/work/dishwasher-removed.jpg", tag: "Before", caption: "Unit pulled out to reach the split hose" },
      { src: "/images/work/dishwasher-loaded.jpg", tag: "After" },
    ],
  },
  {
    slug: "oven-not-heating",
    title: "Oven Not Reaching Temperature",
    appliance: "oven",
    brand: "thermador",
    town: "Cockeysville, MD",
    date: "Sep 30, 2026",
    symptom: "Bake element burnt out",
    model: "Built-in wall oven",
    timeOnSite: "2 hr",
    visit: "Next-day",
    technician: TECHNICIANS.team,
    problem: "The oven took over an hour to preheat and never got past 250°F, burning the bottoms of everything.",
    diagnosis: "The hidden bake element under the oven floor had burned out, and the temperature sensor read 30°F low.",
    repair:
      "Replaced the bake element and temperature sensor, then calibrated the oven against a reference thermometer.",
    parts: ["Bake element", "Temperature sensor"],
    photos: [{ src: "/images/work/kitchen-dark.jpg", tag: "After", caption: "Calibrated to within 5°F" }],
  },
  {
    slug: "ice-maker-no-ice",
    title: "Ice Maker Not Producing Ice",
    appliance: "icemaker",
    brand: "sub-zero",
    town: "Timonium, MD",
    date: "Sep 26, 2026",
    symptom: "Frozen fill tube, no water flow",
    model: "Built-in refrigerator ice maker",
    timeOnSite: "1 hr 20 min",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem: "The ice bin had been empty for a week even though the freezer was cold.",
    diagnosis: "Low water pressure from a failing inlet valve let the fill tube freeze solid.",
    repair: "Thawed the fill tube, replaced the water inlet valve and confirmed a full harvest cycle.",
    parts: ["Water inlet valve"],
    photos: [{ src: "/images/work/tech-fridge-coils.jpg", tag: "During" }],
  },
  {
    slug: "cooktop-burner",
    title: "Cooktop Burner Won’t Light",
    appliance: "cooktop",
    brand: "ge",
    town: "Lutherville, MD",
    date: "Sep 24, 2026",
    symptom: "Constant clicking, no flame",
    model: "Gas cooktop",
    timeOnSite: "1 hr",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem: "One burner clicked nonstop and would not light; the others clicked whenever it was turned on.",
    diagnosis: "The igniter was cracked and moisture from a boil-over had shorted the spark module.",
    repair: "Replaced the igniter and spark module, cleaned the burner ports and tested every burner on high and low.",
    parts: ["Burner igniter", "Spark module"],
    photos: [{ src: "/images/work/kitchen-bright.jpg", tag: "After" }],
  },
  {
    slug: "disposal-jammed",
    title: "Disposal Jammed",
    appliance: "disposal",
    brand: "insinkerator",
    town: "Glyndon, MD",
    date: "Sep 17, 2026",
    symptom: "Humming, blades not turning",
    model: "Under-sink disposal",
    timeOnSite: "35 min",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem: "The disposal hummed when switched on but the blades would not turn, and the sink was backing up.",
    diagnosis: "A fruit pit had wedged the flywheel and tripped the motor overload.",
    repair:
      "Freed the flywheel from below, removed the pit, reset the overload and checked the drain and seals for leaks.",
    parts: ["No parts needed"],
    photos: [],
  },
  {
    slug: "freezer-frost",
    title: "Freezer Frost Build-Up",
    appliance: "refrigerator",
    brand: "sub-zero",
    town: "Hunt Valley, MD",
    date: "Sep 12, 2026",
    symptom: "Defrost heater failed",
    model: "Built-in refrigerator",
    timeOnSite: "2 hr",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem: "Thick frost covered the back wall of the freezer and the fresh food side was getting warmer each day.",
    diagnosis: "The defrost heater had failed, so ice built up on the evaporator and blocked airflow.",
    repair:
      "Melted the ice off the evaporator, replaced the defrost heater and thermostat, and ran a forced defrost test.",
    parts: ["Defrost heater", "Defrost thermostat"],
    photos: [
      { src: "/images/work/tech-fridge-coils.jpg", tag: "Before", caption: "Frost covering the evaporator" },
      { src: "/images/work/fridge-organized.jpg", tag: "After" },
    ],
  },
  {
    slug: "washer-leaking",
    title: "Washer Leaking During Cycle",
    appliance: "washer",
    brand: "whirlpool",
    town: "Catonsville, MD",
    date: "Sep 09, 2026",
    symptom: "Worn door boot seal",
    model: "Front-load washer",
    timeOnSite: "1 hr 30 min",
    visit: "Next-day",
    technician: TECHNICIANS.team,
    problem: "Water dripped from the bottom of the door during every wash and spin.",
    diagnosis: "The door boot seal had a tear at the bottom fold and the drain pump filter was partly clogged.",
    repair: "Replaced the door boot seal, cleaned the pump filter and ran a full cycle with no leaks.",
    parts: ["Door boot seal"],
    photos: [
      { src: "/images/work/washer-laundry.jpg", tag: "Before" },
      { src: "/images/work/tech-washer-checklist.jpg", tag: "During", caption: "New door boot seal fitted" },
      { src: "/images/work/loading-washer.jpg", tag: "After" },
    ],
  },
  {
    slug: "dryer-squeaking",
    title: "Dryer Squeaking Loudly",
    appliance: "dryer",
    brand: "maytag",
    town: "Parkville, MD",
    date: "Sep 05, 2026",
    symptom: "Worn drum rollers and belt",
    model: "Electric dryer",
    timeOnSite: "1 hr 20 min",
    visit: "Same-day",
    technician: TECHNICIANS.team,
    problem: "A loud squeal started a few seconds into every cycle and kept getting worse.",
    diagnosis: "Both drum rollers were worn flat and the belt and idler pulley were glazed.",
    repair:
      "Replaced the rollers, drive belt and idler pulley, then ran a full cycle to confirm the drum turned quietly.",
    parts: ["Drum rollers", "Drive belt", "Idler pulley"],
    photos: [
      { src: "/images/work/tech-washer-checklist.jpg", tag: "During", caption: "Rollers, belt and idler replaced" },
    ],
  },
];

export const getJob = (slug: string) => JOB_LOG.find((job) => job.slug === slug);

/** Wide photo for cards and the hero: the first "After" shot, else the last photo. */
export const jobCover = (job: JobLogEntry) =>
  (job.photos.find((p) => p.tag === "After") ?? job.photos[job.photos.length - 1])?.src;

/** Same brand or appliance first, then the newest of the rest. */
export function getRelatedJobs(job: JobLogEntry, count = 3) {
  const others = JOB_LOG.filter((j) => j.slug !== job.slug);
  const close = others.filter((j) => j.brand === job.brand || j.appliance === job.appliance);
  return [...close, ...others.filter((j) => !close.includes(j))].slice(0, count);
}
