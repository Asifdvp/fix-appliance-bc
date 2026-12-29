import { DIAGNOSTIC_FEE, SITE_NAME } from "@/constants";
import type { ServiceDetail } from "@/types";
import { JOB_LOG } from "./jobs";

// Content from the Service Detail design export. Guide cards come from written blog posts (`getWrittenPosts`).

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  refrigerator: {
    name: "Refrigerator & Freezer",
    aboutTitle: "Reliable Refrigerator & Freezer Repair",
    intro: [
      "A warm refrigerator puts your food at risk within hours. We diagnose cooling, ice and water problems, explain what we find and give you a clear quote before any work begins. Some repairs are finished on the first visit; others need a part to be ordered, and we schedule a return visit to complete them.",
      "We also service freezers, built-in and counter-depth models, and the sealed system itself.",
    ],
    types: ["French-door", "Side-by-side", "Top & bottom freezer", "Built-in", "Counter-depth", "Wine & beverage"],
    problems: [
      { title: "Not cooling", description: "Cabinet warm while the compressor runs or stays silent." },
      { title: "Freezer frost build-up", description: "Defrost heater, timer or sensor failures." },
      { title: "Water leaking", description: "Clogged drain line, cracked tubing or a bad inlet valve." },
      { title: "Ice maker not working", description: "No ice, small cubes or a jammed ejector." },
      { title: "Sealed-system problems", description: "Refrigerant leaks, a failed compressor or a blocked system." },
      { title: "Constantly running", description: "Dirty coils, failing thermostat or door seal gaps." },
    ],
  },
  washer: {
    name: "Washer",
    aboutTitle: "Washer Repair Done Right",
    intro: [
      "When your washer stops mid-cycle, laundry piles up fast. We repair top-load and front-load machines, from drain and spin problems to control board faults and error codes.",
      "Common repairs include pumps, belts, lid switches, door locks and door seals; model-specific parts are ordered when needed.",
    ],
    types: ["Top-load", "Front-load", "High-efficiency", "Stackable", "Washer-dryer combo"],
    problems: [
      { title: "Won't spin", description: "Broken belt, lid switch or motor coupling." },
      { title: "Won't drain", description: "Clogged pump or blocked drain hose." },
      { title: "Water leaking", description: "Worn door boot, loose hoses or a cracked tub." },
      { title: "Error codes", description: "Sensor, control board and communication faults." },
      { title: "Shaking or loud noise", description: "Worn bearings, shocks or suspension springs." },
      { title: "Door won't unlock", description: "Faulty door lock assembly or control signal." },
    ],
  },
  dryer: {
    name: "Dryer",
    aboutTitle: "Dryer Repair for Electric & Gas Models",
    intro: [
      "A dryer that runs without heat wastes energy and time. We repair heating elements, gas igniters, thermal fuses, belts and rollers on electric and natural gas dryers.",
      "We also check vent airflow, since restricted vents are a leading cause of dryer failures and fires.",
    ],
    types: ["Electric", "Natural gas", "Front-load", "Stackable", "Ventless"],
    problems: [
      { title: "No heat", description: "Failed heating element, igniter, thermal cutoff or thermostat." },
      { title: "Takes too long to dry", description: "Restricted venting or a weak heat source." },
      { title: "Squeaking or thumping", description: "Worn drum rollers, idler pulley or belt." },
      { title: "Won't start", description: "Door switch, start switch or fuse failure." },
      { title: "Shuts off early", description: "Overheating from blocked vents or bad sensors." },
      { title: "Burning smell", description: "Lint build-up near the heater. Stop using and call." },
    ],
  },
  range: {
    name: "Stove & Range",
    aboutTitle: "Gas, Electric & Dual-Fuel Ranges",
    intro: [
      "We repair gas, electric, induction and dual-fuel ranges, from burners and surface elements to the oven below, including igniters, bake and broil elements, sensors and control boards.",
      "Before you call, note whether the range is gas, electric or induction, and write down any error code on the display; it helps us bring the right part.",
    ],
    types: ["Gas range", "Electric range", "Induction range", "Dual fuel", "Slide-in", "Freestanding"],
    problems: [
      { title: "Uneven heating", description: "Failing element, sensor or convection fan." },
      { title: "Oven won't heat", description: "Bad igniter, element or control board." },
      { title: "Igniter keeps clicking", description: "Moisture, a worn switch or a faulty spark module." },
      { title: "Burner won’t light", description: "Clogged burner ports or a worn igniter." },
      { title: "Surface element not heating", description: "Failed element, switch or wiring." },
      { title: "Error codes on display", description: "Control board and sensor faults." },
    ],
  },
  oven: {
    name: "Oven",
    aboutTitle: "Oven Repair You Can Count On",
    intro: [
      "We repair wall ovens, double ovens and built-in ovens, including bake and broil elements, igniters, temperature sensors, convection fans, control boards and door locks.",
      "For a range with burners on top, see our gas and electric range repair.",
    ],
    types: ["Wall oven", "Double oven", "Built-in", "Convection", "Steam", "Speed oven"],
    problems: [
      { title: "Uneven heating", description: "Failing element, sensor or convection fan." },
      { title: "Oven won't heat", description: "Bad igniter, element or control board." },
      { title: "Igniter keeps clicking", description: "Moisture, a worn switch or a faulty spark module." },
      { title: "Door locked after cleaning", description: "Stuck lock motor or latch switch." },
      { title: "Temperature is off", description: "Sensor drift or calibration issues." },
      { title: "Error codes on display", description: "Control board and sensor faults." },
    ],
  },
  dishwasher: {
    name: "Dishwasher",
    aboutTitle: "Dishwasher Repair Without the Mess",
    intro: [
      "We fix dishwashers that won’t drain, leak, or leave dishes dirty. We repair pumps, spray arms, inlet valves, door latches and control boards on built-in and panel-ready models.",
      "We protect your floors and cabinets during every repair.",
    ],
    types: ["Built-in", "Panel-ready", "Stainless tub", "Drawer", "Portable"],
    problems: [
      { title: "Not draining", description: "Clogged filter, drain pump or air gap." },
      { title: "Leaking from the door", description: "Worn door gasket or a loose spray arm." },
      { title: "Dishes not clean", description: "Blocked spray arms or a weak circulation pump." },
      { title: "Won't start", description: "Door latch, control board or power issue." },
      { title: "Not filling with water", description: "Faulty inlet valve or float switch." },
      { title: "Not drying", description: "Failed heating element or vent fan." },
    ],
  },
  disposal: {
    name: "Garbage Disposal",
    aboutTitle: "Garbage Disposal Repair & Replacement",
    intro: [
      "We repair jammed, leaking and humming garbage disposals and install new units when a repair no longer makes sense.",
      "Jams and tripped resets are often fixed on the spot.",
    ],
    types: ["Continuous feed", "Batch feed", "Under-sink"],
    problems: [
      { title: "Humming or jammed", description: "Stuck flywheel or foreign object." },
      { title: "Leaking under sink", description: "Worn seals or loose flange connections." },
      { title: "Won't power on", description: "Tripped reset button or wiring fault." },
      { title: "Slow draining", description: "Clogged drain line or worn grinding parts." },
      { title: "Loud grinding noise", description: "Loose parts or damaged impellers." },
      { title: "Bad odors", description: "Food build-up in the grinding chamber." },
    ],
  },
  cooktop: {
    name: "Cooktop",
    aboutTitle: "Glass, Induction & Gas Cooktops",
    intro: [
      "We repair ceramic glass, induction and gas cooktops, including surface elements, burners, spark modules, touch controls and infinite switches.",
      "After any gas repair we check the connections for leaks before we leave.",
    ],
    types: ["Ceramic glass", "Induction", "Gas", "Coil electric", "Rangetop"],
    problems: [
      { title: "Surface won't heat", description: "Failed element, switch or induction board." },
      { title: "Burner clicking", description: "Moisture or a faulty spark switch." },
      { title: "Touch control error", description: "Control panel or sensor fault." },
      { title: "Burner won't light", description: "Clogged ports or a failed igniter." },
      { title: "Element stays on high", description: "Stuck infinite switch or relay." },
      { title: "Pan not detected", description: "Induction sensor or cookware issue." },
    ],
  },
  icemaker: {
    name: "Ice Maker",
    aboutTitle: "Ice Maker Repair",
    intro: [
      "We repair ice makers built into refrigerators, including fill valves, fill tubes, ice maker modules, sensors and dispensers.",
      "We do not service freestanding, under-counter or commercial ice machines.",
    ],
    types: ["Freezer ice maker", "Door dispenser", "French-door", "Side-by-side"],
    problems: [
      { title: "No ice production", description: "Water valve, sensor or harvest failure." },
      { title: "Water leaking", description: "Cracked lines, drain issues or overflow." },
      { title: "Dispenser not working", description: "Frozen chute, actuator or dispenser switch." },
      { title: "Small or hollow cubes", description: "Low water flow or a clogged filter." },
      { title: "Ice tastes bad", description: "Old filter or scale build-up." },
      { title: "Fill tube freezes", description: "Low water pressure or a failing inlet valve." },
    ],
  },
};

/**
 * Search titles and descriptions per service (SEO plan, 2026-12-12, keyword map section 4).
 * Titles lead with the main keyword and stay short because the layout template appends " | Fix Appliance".
 * Descriptions open with the homeowner's problem and name one concrete offer (the service call fee policy).
 */
const jobsFor = (appliance: string) => JOB_LOG.filter((job) => job.appliance === appliance);
const washerJobs = jobsFor("washer");
const washerDrainJobs = washerJobs.filter((job) => job.slug.includes("drain"));

/**
 * Title, description and schema type per service page. The title and H1 lead with the plan's primary keyword
 * (SEO plan, "Açar söz strategiyası", 2026-12-23); `heading` replaces the default H1 "{name} Repair in Baltimore
 * County" where that keyword needs other words.
 *
 * `lead` is the paragraph under the H1 (pre-deploy audit, 2026-12-27): who repairs it, where, one real job and the fee,
 * so search snippets and AI answers that quote the first lines of the page get the whole answer. Each lead is written
 * for its own page, with its own facts: one shared template would repeat the same block at the top of nine pages.
 * Counts come from `JOB_LOG`, so they stay true as jobs are added; towns and jobs named here are in `jobs.ts`.
 */
export const SERVICE_SEO: Record<
  string,
  { title: string; heading?: string; lead: string; description: string; serviceType: string }
> = {
  refrigerator: {
    title: "Refrigerator Repair in Baltimore County, MD",
    lead: `${SITE_NAME} repairs refrigerators and freezers from its base in Reisterstown, including built-in Sub-Zero and Viking units that need EPA 608 sealed-system work. Refrigerators make up ${jobsFor("refrigerator").length} of its ${JOB_LOG.length} published repairs. The ${DIAGNOSTIC_FEE} diagnostic is credited toward the repair you approve.`,
    description: `Fridge not cooling, leaking or icing up? Refrigerator and freezer repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Refrigerator repair",
  },
  washer: {
    title: "Washer & Washing Machine Repair in Baltimore County",
    lead: `Drain problems are the most common washer call: ${washerDrainJobs.length} of the ${washerJobs.length} washer repairs ${SITE_NAME} has published, in Parkville, Owings Mills and Cockeysville, were failed pumps or clogged filters. Front-load or top-load, the ${DIAGNOSTIC_FEE} service call is credited toward the repair once you approve it.`,
    description: `Washer won't drain, spin or stop leaking? Front-load and top-load washer repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward repair.`,
    serviceType: "Washing machine repair",
  },
  dryer: {
    title: "Gas & Electric Dryer Repair in Baltimore County",
    lead: `No heat and lint packed inside the cabinet are the two dryer problems ${SITE_NAME} finds most often, on gas and electric models alike, from Towson and Reisterstown to Severna Park. The ${DIAGNOSTIC_FEE} visit is credited toward the repair when you approve it.`,
    description: `Dryer running but not heating, or clothes still damp? Gas and electric dryer repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Dryer repair",
  },
  dishwasher: {
    title: "Dishwasher Repair in Baltimore County, MD",
    lead: `${SITE_NAME}, based in Reisterstown, repairs built-in and panel-ready dishwashers that won’t drain, wash or dry, like a Whirlpool in Owings Mills whose control board had stopped powering the heater. Every visit starts with a ${DIAGNOSTIC_FEE} diagnosis, credited toward the repair if you approve it.`,
    description: `Dishwasher not draining, cleaning or drying? Dishwasher repair for all major brands across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Dishwasher repair",
  },
  range: {
    title: "Gas Stove Repair in Baltimore County, MD",
    heading: "Gas & Electric Stove Repair in Baltimore County",
    lead: `${SITE_NAME}, a Reisterstown business, repairs gas, electric and induction stoves in your kitchen: recently a cracked Samsung glass top in Parkville and a failed GE surface element in White Marsh. The ${DIAGNOSTIC_FEE} call fee is credited toward the repair you approve.`,
    description: `Gas burner won't light or electric element out? Gas and electric stove repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Stove repair",
  },
  oven: {
    title: "Oven Repair in Baltimore County, MD",
    lead: `For wall, double and range ovens, ${SITE_NAME} tracks down the failed element, igniter or sensor and quotes the repair before any work; a Maytag in Pikesville needed a bake element hidden under its oven floor. Diagnosis is ${DIAGNOSTIC_FEE}, credited toward the repair you approve.`,
    description: `Oven not heating evenly or showing an error code? Wall oven and range oven repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward repair.`,
    serviceType: "Oven repair",
  },
  cooktop: {
    title: "Gas Cooktop Repair in Baltimore County, MD",
    heading: "Gas, Electric & Induction Cooktop Repair in Baltimore County",
    lead: `${SITE_NAME} repairs gas, radiant glass and induction cooktops from its base in Reisterstown, from a burner that clicks without lighting to an element that stays cold. A cracked glass top needs replacing rather than patching, and the ${DIAGNOSTIC_FEE} service call is credited toward an approved repair.`,
    description: `Gas burner clicking or glass top not heating? Gas, electric and induction cooktop repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward repair.`,
    serviceType: "Cooktop repair",
  },
  disposal: {
    title: "Garbage Disposal Repair in Baltimore County",
    lead: `Reisterstown-based ${SITE_NAME} clears jammed, humming and leaking garbage disposals, and replaces units that are past saving, like one in Cockeysville where corrosion had stopped the grinding plate from turning. If you go ahead with the work, the ${DIAGNOSTIC_FEE} service call is credited toward it.`,
    description: `Garbage disposal humming, jammed or leaking? Disposal repair and replacement across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Garbage disposal repair",
  },
  icemaker: {
    title: "Refrigerator Ice Maker Repair in Baltimore County",
    heading: "Refrigerator Ice Maker Repair in Baltimore County",
    lead: `${SITE_NAME} repairs ice makers built into refrigerators, not freestanding machines: a Samsung door unit in Reisterstown had iced up, and a Maytag in Westminster needed a new water inlet valve. The ${DIAGNOSTIC_FEE} diagnosis counts toward the repair if you go ahead.`,
    description: `Refrigerator ice maker not making ice or freezing up? Built-in ice maker repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Ice maker repair",
  },
};
