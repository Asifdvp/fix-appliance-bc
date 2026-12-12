import { DIAGNOSTIC_FEE, WARRANTY } from "@/constants";
import type { FaqItem, ServiceDetail } from "@/types";

// Content from the Service Detail design export. Guide cards come from written blog posts (`getWrittenPosts`).

const WARRANTY_FAQ: FaqItem = {
  question: "Is the repair covered by a warranty?",
  answer: WARRANTY.terms,
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  refrigerator: {
    name: "Refrigerator & Freezer",
    aboutTitle: "Reliable Refrigerator & Freezer Repair",
    intro: [
      "A warm refrigerator puts your food at risk within hours. We diagnose cooling, ice and water problems, explain what we find and give you a clear quote before any work begins. Some repairs are finished on the first visit; others need a part to be ordered, and we schedule a return visit to complete them.",
      "We also perform refrigerator sealed-system repairs — refrigerant leaks, compressors, evaporators and condensers. We are EPA Section 608 certified, which is required for this work. We service freezers and built-in models too.",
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
    faqs: [
      {
        question: "How quickly can you repair my refrigerator?",
        answer:
          "Same-day appointments are available when our schedule allows. Some repairs are completed on the first visit; if a part has to be ordered, we schedule a return visit to finish the job.",
      },
      {
        question: "Do you repair built-in and high-end refrigerators?",
        answer: "Yes. We service built-in and premium brands, including Sub-Zero and Thermador.",
      },
      {
        question: "Can you fix sealed-system problems?",
        answer:
          "Yes. We perform refrigerator sealed-system repairs, including refrigerant leaks, compressor, evaporator and condenser work. We are EPA Section 608 certified (Type I and Type II), which is required to handle refrigerant.",
      },
      WARRANTY_FAQ,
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
    faqs: [
      {
        question: "Do you repair both top-load and front-load washers?",
        answer: "Yes. We repair top-load, front-load, high-efficiency and stackable units.",
      },
      {
        question: "My washer shows an error code. Can you fix it?",
        answer: "Yes. We diagnose the fault behind the code and give you an upfront quote before any work begins.",
      },
      {
        question: "Is it worth repairing an older washer?",
        answer:
          "Often, yes. We will tell you honestly whether the repair makes sense for the age and condition of your machine.",
      },
      WARRANTY_FAQ,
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
      { title: "No heat", description: "Failed heating element, igniter or thermal fuse." },
      { title: "Takes too long to dry", description: "Restricted venting or a weak heat source." },
      { title: "Squeaking or thumping", description: "Worn drum rollers, idler pulley or belt." },
      { title: "Won't start", description: "Door switch, start switch or fuse failure." },
      { title: "Shuts off early", description: "Overheating from blocked vents or bad sensors." },
      { title: "Burning smell", description: "Lint build-up near the heater. Stop using and call." },
    ],
    faqs: [
      {
        question: "Do you repair gas dryers?",
        answer: "Yes. We repair both electric and natural gas dryers, including igniters, valves and flame sensors.",
      },
      {
        question: "Why does my dryer take two cycles to dry?",
        answer: "The most common cause is a restricted vent. We check airflow as part of the diagnosis.",
      },
      {
        question: "Is a burning smell dangerous?",
        answer: "It can be. Stop using the dryer, unplug it and call us to inspect it.",
      },
      WARRANTY_FAQ,
    ],
  },
  range: {
    name: "Range",
    aboutTitle: "Gas & Electric Range Repair",
    intro: [
      "We repair gas, electric, induction and dual-fuel ranges, from burners and surface elements to the oven below, including igniters, bake and broil elements, sensors and control boards.",
      "After any gas repair we check the connections for leaks before we leave. If you smell gas, leave the home and call your gas utility or 911 first.",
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
    faqs: [
      {
        question: "Do you repair gas ranges?",
        answer: "Yes. We repair gas, electric, induction and dual-fuel ranges.",
      },
      {
        question: "What should I do if I smell gas near my range?",
        answer:
          "Leave the home right away and call your gas utility or 911 from outside. Do not use switches or appliances. Once the utility has made it safe, we can repair the range.",
      },
      {
        question: "Can you recalibrate my oven temperature?",
        answer: "Yes. We test the actual temperature and replace or recalibrate sensors as needed.",
      },
      WARRANTY_FAQ,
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
    faqs: [
      {
        question: "Do you repair wall ovens?",
        answer: "Yes. We repair single, double and built-in wall ovens, both electric and gas.",
      },
      {
        question: "My oven door is locked after self-clean. What should I do?",
        answer:
          "Let it cool fully and try again. If it stays locked, the lock motor or switch likely needs replacement.",
      },
      {
        question: "Can you recalibrate my oven temperature?",
        answer: "Yes. We test the actual temperature and replace or recalibrate sensors as needed.",
      },
      WARRANTY_FAQ,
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
    faqs: [
      {
        question: "Why is there water in the bottom of my dishwasher?",
        answer: "Usually a clogged filter or drain pump. We clear or replace the part on the same visit when possible.",
      },
      {
        question: "Do you repair panel-ready dishwashers?",
        answer: "Yes. We service built-in, panel-ready and drawer dishwashers from all major brands.",
      },
      {
        question: "Can a leaking dishwasher damage my floors?",
        answer: "Yes. Turn off the water supply and call us so we can stop the leak quickly.",
      },
      WARRANTY_FAQ,
    ],
  },
  disposal: {
    name: "Garbage Disposal",
    aboutTitle: "Garbage Disposal Repair & Replacement",
    intro: [
      "We repair jammed, leaking and humming garbage disposals and install new units when a repair no longer makes sense.",
      "Jams and tripped resets are often fixed on the spot; a seized or leaking disposal is replaced.",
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
    faqs: [
      {
        question: "My disposal hums but doesn’t spin. What’s wrong?",
        answer: "The flywheel is usually jammed. Turn off the power and call us to clear it safely.",
      },
      {
        question: "Do you install new disposals?",
        answer: "Yes. We can replace your unit and connect it to your existing plumbing.",
      },
      {
        question: "Why is my disposal leaking?",
        answer: "Most leaks come from worn seals or loose connections, which we can repair on the spot.",
      },
      WARRANTY_FAQ,
    ],
  },
  cooktop: {
    name: "Cooktop & Stove",
    aboutTitle: "Cooktop & Stove Repair",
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
    faqs: [
      {
        question: "Do you repair induction cooktops?",
        answer: "Yes. We diagnose and repair induction boards, sensors and touch controls.",
      },
      {
        question: "Can you replace a cracked glass top?",
        answer: "Yes. We can source and install replacement glass for most models.",
      },
      {
        question: "Why won’t my gas burner light?",
        answer: "Usually clogged burner ports or a failed igniter, both of which we repair on site.",
      },
      WARRANTY_FAQ,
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
    faqs: [
      {
        question: "Do you repair standalone ice machines?",
        answer:
          "No. We only repair ice makers built into refrigerators, not freestanding, under-counter or commercial units.",
      },
      {
        question: "How often should I change the refrigerator water filter?",
        answer: "Most manufacturers recommend every 6 months. A clogged filter can slow ice production.",
      },
      {
        question: "Can you fix the ice maker inside my refrigerator?",
        answer: "Yes. Ice makers built into refrigerators are the only kind we service.",
      },
      WARRANTY_FAQ,
    ],
  },
};

/**
 * Search titles and descriptions per service (SEO plan, 2026-12-12, keyword map section 4).
 * Titles lead with the main keyword and stay short because the layout template appends " | Fix Appliance".
 * Descriptions open with the homeowner's problem and name one concrete offer (the service call fee policy).
 */
export const SERVICE_SEO: Record<string, { title: string; description: string; serviceType: string }> = {
  refrigerator: {
    title: "Refrigerator Repair in Baltimore County, MD",
    description: `Fridge not cooling, leaking or icing up? Refrigerator and freezer repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Refrigerator repair",
  },
  washer: {
    title: "Washer & Washing Machine Repair in Baltimore County",
    description: `Washer won't drain, spin or stop leaking? Front-load and top-load washer repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward repair.`,
    serviceType: "Washing machine repair",
  },
  dryer: {
    title: "Gas & Electric Dryer Repair in Baltimore County",
    description: `Dryer running but not heating, or clothes still damp? Gas and electric dryer repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Dryer repair",
  },
  dishwasher: {
    title: "Dishwasher Repair in Baltimore County, MD",
    description: `Dishwasher not draining, cleaning or drying? Dishwasher repair for all major brands across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Dishwasher repair",
  },
  range: {
    title: "Stove & Range Repair in Baltimore County",
    description: `Gas burner won't light or electric element out? Gas and electric stove repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Stove repair",
  },
  oven: {
    title: "Oven Repair in Baltimore County, MD",
    description: `Oven not heating evenly or showing an error code? Wall oven and range oven repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward repair.`,
    serviceType: "Oven repair",
  },
  cooktop: {
    title: "Cooktop Repair in Baltimore County, MD",
    description: `Glass, gas or induction cooktop not heating? Cooktop repair across Baltimore County for all major brands. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Cooktop repair",
  },
  disposal: {
    title: "Garbage Disposal Repair in Baltimore County",
    description: `Garbage disposal humming, jammed or leaking? Disposal repair and replacement across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Garbage disposal repair",
  },
  icemaker: {
    title: "Ice Maker Repair in Baltimore County, MD",
    description: `Ice maker not making ice or freezing up? Refrigerator and built-in ice maker repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, credited toward your repair.`,
    serviceType: "Ice maker repair",
  },
};
