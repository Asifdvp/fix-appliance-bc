import { DIAGNOSTIC_FEE } from "@/constants";
import type { FaqItem } from "@/types";

/**
 * FAQ of each brand page, keyed by brand slug (spec 028). Questions come from the brand's "People also ask" results
 * and support keywords in the SEO plan (2026-12-23); answers use our own jobs and the brand facts on the page. No price
 * ranges: the owner publishes only the diagnostic fee.
 */
export const BRAND_PAGE_FAQS: Readonly<Record<string, readonly FaqItem[]>> = {
  "sub-zero": [
    {
      question: "Is it worth repairing a Sub-Zero refrigerator?",
      answer:
        "Usually, yes. A Sub-Zero is made to be serviced rather than replaced, so even sealed-system work often costs far less than a new built-in unit.",
    },
    {
      question: "Do you repair Wolf ranges and ovens too?",
      answer:
        "Yes, Wolf ranges, wall ovens and cooktops. If a Wolf burner keeps clicking after you clean the cooktop, check that its burner cap sits flat and centered on the base before you call; a cap knocked out of place during cleaning can keep the igniter sparking.",
    },
  ],
  thermador: [
    {
      question: "Is Thermador higher end than Bosch?",
      answer:
        "Yes. Thermador and Bosch both belong to BSH Home Appliances, and Thermador is the luxury brand of the two.",
    },
    {
      question: "Is it worth repairing a Thermador appliance?",
      answer:
        "In most cases, yes. A built-in Thermador costs far more to replace than to repair, and a new one has to fit the same opening in your cabinetry. Repair is harder to justify on an older refrigerator that needs sealed-system work; if a repair would not make sense, we tell you before any work starts.",
    },
  ],
  bosch: [
    {
      question: "What is the most common problem with a Bosch dishwasher?",
      answer:
        "The E15 code. Water has reached the base, the leak protection has switched the dishwasher off, and it will not run. Drying the base clears the code only until the water comes back, so we find the leaking hose, seal or pump and fix it. Hand dish soap used in place of dishwasher detergent can cause it too, because the suds overflow into the base.",
    },
    {
      question: "Is it worth repairing a Bosch dishwasher?",
      answer:
        "Usually, yes. Most Bosch dishwasher faults come down to one part, so a repair costs far less than a new dishwasher. Replacement can be the better choice when an older machine needs a new control board or the tub itself is leaking.",
    },
  ],
  viking: [
    {
      question: "Who owns Viking appliances?",
      answer:
        "Viking Range has been part of the Middleby Corporation since the end of 2012 and is still based in Greenwood, Mississippi. The owner makes no difference to your repair: we match your model and serial number to the genuine Viking part.",
    },
    {
      question: "Is it worth repairing a Viking range?",
      answer:
        "Almost always. The parts that usually wear out on a Viking range are modest repairs next to the price of a new pro-style range. Replacement is worth weighing only when an older range needs several major parts at the same time.",
    },
  ],
  whirlpool: [
    {
      question: "What is the most common problem with Whirlpool refrigerators?",
      answer:
        "A fresh food section that warms up while the freezer stays cold, usually from a failed evaporator fan, a dirty condenser or a defrost fault. Ice makers that stop are next, most often from a frozen fill line or a water inlet valve.",
    },
    {
      question: "Is it worth repairing a Whirlpool dryer?",
      answer:
        "Almost always. Most dryer faults come down to one part, so the repair costs a fraction of a new dryer. Replacement is worth weighing only when an older dryer needs several parts at once. Never let anyone bypass a safety cutoff to get the heat back: the cutoff is what stops an overheating dryer from starting a fire.",
    },
  ],
  samsung: [
    {
      question: "What is the most common problem with Samsung refrigerator ice makers?",
      answer:
        "Ice building up in the ice maker compartment on the door. The frost blocks the ice maker and the chute, so ice stops coming out. On a recent job in Reisterstown, we cleared the buildup and left the compartment clear so it could make ice again. If yours stops, look for ice packed at the bottom of the compartment, and do not chip at it with a knife, which can crack the plastic.",
    },
    {
      question: "How much does a Samsung service call cost?",
      answer: `We are an independent local repair company, not Samsung. Our service call and diagnostic is ${DIAGNOSTIC_FEE}, and it is credited toward the repair when you go ahead.`,
    },
  ],
  lg: [
    {
      question: "Why is my LG gas dryer taking so long to dry?",
      answer:
        "Most often lint. It gets past the screen and packs around the burner and under the drum, which cuts airflow and heat. On an LG gas dryer in Severna Park, we found lint packed around the burner during a service visit and cleared it. If that is not the cause, we test the igniter and gas valve coils.",
    },
    {
      question: "Do you repair LG refrigerator ice makers?",
      answer:
        "Yes. An LG ice maker usually stops because of ice buildup in the ice maker compartment, a frozen fill line, a water inlet valve or the ice maker itself. We test each before replacing anything.",
    },
  ],
  ge: [
    {
      question: "What are common problems with GE refrigerators?",
      answer:
        "The most common is a refrigerator that gets warm inside. On our recent GE jobs, the cause was a failed condenser fan motor in Westminster, a defrost fault and a failed evaporator fan on a top-freezer model, and low refrigerant in a Monogram built-in in Towson.",
    },
    {
      question: "Do you repair GE ovens and ranges?",
      answer:
        "Yes, gas and electric ranges, wall ovens and cooktops. If the display shows an F code, write it down before you call: on a GE oven the code tells us which part to test first, such as the temperature sensor or the control keypad.",
    },
  ],
  electrolux: [
    {
      question: "Is Electrolux expensive to repair?",
      answer:
        "Not usually. Electrolux owns Frigidaire, and many parts are shared between the two brands, so most are easy to get.",
    },
    {
      question: "Why is my Electrolux refrigerator not cooling?",
      answer:
        "Usually a failed fan, dirty condenser coils or a defrost fault. Before you call, make sure food is not blocking the air vents inside and the coils are not packed with dust. We test the sealed system only after those causes are ruled out, and any refrigerant work is done under our EPA 608 certification.",
    },
  ],
  kitchenaid: [
    {
      question: "Why is my KitchenAid dishwasher not cleaning or draining?",
      answer:
        "Usually one blockage causes both: food in the filter or the chopper slows the water that sprays the dishes and the water that drains. Clean the filter first; if it still drains slowly, the chopper or the drain pump needs testing.",
    },
    {
      question: "Why won't my KitchenAid oven heat?",
      answer:
        "Usually a failed bake element on an electric model or a weak igniter on a gas one. A gas oven igniter can glow and still be too weak to open the gas valve, so the oven stays cold.",
    },
  ],
  maytag: [
    {
      question: "What is the most common problem with Maytag washers?",
      answer:
        "A washer that will not drain or spin. The usual causes are a clogged drain pump, a lid switch or lid lock that no longer tells the washer the lid is shut, or a worn drive part. Before you call, check that the drain hose behind the washer is not kinked or crushed.",
    },
    {
      question: "Do you repair Maytag dishwashers?",
      answer:
        "Yes. We fix poor cleaning, water left in the tub, leaks and dishes that stay wet, and we check the filter, pumps, door seal, heater and control board before quoting.",
    },
  ],
  frigidaire: [
    {
      question: "What is the most common problem with Frigidaire refrigerators?",
      answer:
        "A warm fresh food section while the freezer stays cold. A failed evaporator fan or a defrost fault stops cold air from reaching the food, and a thick layer of frost on the back wall of the freezer points to the defrost system.",
    },
    {
      question: "Do you repair Frigidaire ovens and ranges?",
      answer:
        "Yes, gas and electric, including Frigidaire Gallery and Professional models, and the cooktop as well as the oven. If one burner or element stops while the others work, the fault is in that burner’s own parts, not the whole cooktop.",
    },
  ],
  amana: [
    {
      question: "What is the most common problem with Amana washers?",
      answer:
        "A top-load washer that fills but will not spin or agitate. It is usually a lid switch or lid lock fault, or a worn drive part such as a coupler.",
    },
    {
      question: "Is it worth fixing an Amana washer?",
      answer:
        "Usually. The parts that fail most often cost little next to a new washer. If the tub bearings or the transmission have failed on an older machine, replacement is often the better buy, and we tell you that before any work.",
    },
  ],
  kenmore: [
    {
      question: "Do I need Sears to repair a Kenmore?",
      answer:
        "No. Any qualified appliance technician can repair a Kenmore, and genuine parts are still available for most models. If a protection plan covers your Kenmore, check it before you book, since the plan may pay for the repair.",
    },
    {
      question: "Is it worth repairing a Kenmore refrigerator?",
      answer:
        "Usually, yes. If the freezer still gets cold while the fresh food side warms up, the sealed system is working, and the fault is most likely a fan or a defrost part, which costs little to replace. Replacement makes more sense when the compressor has failed on an older unit.",
    },
  ],
  insinkerator: [
    {
      question: "Should I call a plumber or an appliance technician for an InSinkErator?",
      answer:
        "It depends on the problem. Jams, a dead motor, a reset that keeps tripping and leaks from the unit are disposal problems, and we handle them. If the disposal runs but the sink still drains slowly, the clog is in the drain line below it, which is plumbing work. Those clogs often start with grease, rice, pasta or coffee grounds, so keep them out, run plenty of cold water while grinding and never pour chemical drain cleaners into a disposal.",
    },
    {
      question: "Can an InSinkErator be repaired, or does it need replacing?",
      answer:
        "Most problems can be repaired, but two call for a new unit: a leak from the disposal body, where an internal seal has failed, and a grinding plate seized by corrosion. On a recent job in Cockeysville, corrosion had locked a disposal’s grinding plate, so we replaced the disposal. Before paying for a new InSinkErator, check whether yours is still under its in-home warranty, which runs from 1 or 2 years on basic models to as long as 10 years on premium ones.",
    },
  ],
};
