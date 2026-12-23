import { DIAGNOSTIC_FEE, HOURS } from "@/constants";
import type { FaqItem, ServiceGuideSection } from "@/types";

/**
 * Long-form copy for each service page (2026-12-13). Written against the per-page keyword map
 * (`/home/claude/audit/keyword-map.csv`, SearchAtlas Baltimore County volumes): each page answers its own keyword
 * cluster in plain sentences, no stuffing. Examples come only from the real jobs in `jobs.ts`.
 */

/** A spread of main towns across the whole area (owner list, 2026-12-23); the full list is on /service-area. */
const TOWNS =
  "Reisterstown, Owings Mills, Towson, Catonsville, Baltimore City, Westminster, Columbia, Bel Air and Annapolis";
const FEE = `Our ${DIAGNOSTIC_FEE} service call covers the trip and the diagnosis, and it is credited toward the repair if you go ahead with it.`;

export const SERVICE_GUIDES: Record<string, ServiceGuideSection[]> = {
  refrigerator: [
    {
      heading: "Refrigerator Repair Near You in Baltimore County",
      paragraphs: [
        `If you searched for fridge repair near me or refrigerator repair near me from ${TOWNS}, you are in our regular service area. We are based in Reisterstown and work ${HOURS.long}, with same-day appointments when our schedule allows.`,
        `Every refrigerator repair service visit starts with a diagnosis, not a guess. We check temperatures, fans, coils, the defrost system and the controls, then explain what failed and what it will cost before any work begins. ${FEE}`,
      ],
    },
    {
      heading: "Freezer Repair and Sealed-System Work",
      paragraphs: [
        "We repair freezers in side-by-side, French-door, top-freezer and bottom-freezer refrigerators,. A freezer that will not freeze, builds up frost or runs nonstop usually has a fan, defrost or sealed-system problem.",
        "Sealed-system repairs, such as refrigerant leaks, evaporators and compressors, require EPA Section 608 certification, which we have. On a GE Monogram in Towson and a Viking in Severna Park, both refrigerators were low on refrigerant; we restored the charge and added a certified leak sealant.",
      ],
    },
    {
      heading: "Samsung, LG, Whirlpool, GE and Sub-Zero Refrigerator Repair",
      paragraphs: ["We repair every major refrigerator brand. Recent jobs show what usually fails:"],
      list: [
        "Samsung refrigerator repair: ice blocking the evaporator fan in a French-door model in Westminster",
        "LG refrigerator repair: a failed evaporator fan motor in a side-by-side in Owings Mills",
        "GE refrigerator repair: a failed condenser fan motor, and a defrost repair with a new fan motor, both in Westminster",
        "Sub-Zero refrigerator repair: a corrosion leak in Towson, fixed with a genuine Sub-Zero evaporator",
        "Whirlpool refrigerator repair: fans, defrost parts, ice makers and water valves, with parts shared across Whirlpool, Maytag, KitchenAid and Amana",
      ],
    },
    {
      heading: "Repair or Replace Your Fridge?",
      paragraphs: [
        "Fans, defrost heaters, sensors, valves and ice makers are usually worth repairing. Sealed-system work costs more, and on an older standard refrigerator it can come close to the price of a new one. Built-in refrigerators are different: replacing one often means changing the cabinetry, so repair usually makes sense. We tell you honestly which side of the line your fridge is on.",
      ],
    },
  ],
  washer: [
    {
      heading: "Washer Repair Near You",
      paragraphs: [
        `Looking for washer repair near me or washing machine repair near me? We cover ${TOWNS}, working ${HOURS.long}. Same-day appointments are available when our schedule allows.`,
        `We repair top-load, front-load, high-efficiency and stackable washers. Every washing machine repair starts with finding the cause: a drain that is clogged is a different repair from a pump that has failed, even when the symptom looks the same. ${FEE}`,
      ],
    },
    {
      heading: "Front Load Washer Repair",
      paragraphs: [
        "Front-load washers have a drain filter, a door boot seal and a door lock that top-loaders do not, and most of our front-load calls involve one of them. On an LG in Cockeysville and a Samsung FlexWash in Parkville, socks and small items had packed the drain filter. On a GE in Owings Mills, water leaked from the door boot seal, which we replaced with a genuine GE part.",
      ],
    },
    {
      heading: "Whirlpool, Maytag, Samsung, GE and LG Washer Repair",
      paragraphs: ["We repair every washer brand. Here is what we look for on the most searched ones:"],
      list: [
        "Whirlpool washer repair and Maytag washer repair: the two brands share many designs and parts; top-loaders often need lid locks, drain pumps or drive parts",
        "Samsung washer repair: 5E or 5C drain errors from a clogged filter or a weak pump, as on a washer in Parkville",
        "GE washer repair: door boot seals on front-loaders, drain pumps and lid switches",
        "LG washer repair: OE drain errors, drain pumps and filters; we replaced a failed pump on an LG in Owings Mills",
      ],
    },
    {
      heading: "Repair or Replace Your Washing Machine?",
      paragraphs: [
        "Pumps, belts, lid locks, door seals and filters are usually worth repairing. A failed transmission or a cracked outer tub on an older machine can cost close to a new washer. We give you the quote and our honest opinion, and the choice is yours.",
      ],
    },
  ],
  dryer: [
    {
      heading: "Dryer Repair Near You",
      paragraphs: [
        `If you are searching for dryer repair near me in ${TOWNS}, we can usually help. Our dryer repair service covers electric and gas dryers, ${HOURS.long}, with same-day appointments when the schedule allows.`,
        `Most dryer calls are about heat: the drum turns, but clothes stay damp. We test the heating circuit or the gas system to find the failed part, and we check the airflow, because a blocked vent will make a new part fail too. ${FEE}`,
      ],
    },
    {
      heading: "Gas Dryer Repair",
      paragraphs: [
        "Gas dryers use an igniter, a flame sensor and gas valve coils instead of a heating element. When the igniter does not glow or the burner never lights, one of these parts has usually failed. We also clean lint from around the burner: on an LG gas dryer in Severna Park, lint had collected right around it, which is a fire risk. If you smell gas, leave the house and call your gas utility or 911 from outside.",
      ],
    },
    {
      heading: "Whirlpool, Samsung, LG and Maytag Dryer Repair",
      list: [
        "Whirlpool dryer repair: the brand in most of our recent dryer jobs; two in Towson needed new heating elements, and one in Reisterstown had a thermal cutoff bypassed in an earlier repair",
        "Samsung dryer repair: no heat from a blown thermal fuse or failed element, usually after a restricted vent",
        "LG dryer repair: gas and electric models, including lint cleaning inside the cabinet",
        "Maytag dryer repair: a Whirlpool-family design, so parts and repairs are much the same as Whirlpool",
      ],
      paragraphs: ["We repair every major dryer brand. What we see most:"],
    },
    {
      heading: "Lint, Vents and Safety",
      paragraphs: [
        "Lint that gets past the screen builds up inside the cabinet, around the blower and under the drum. It slows drying and can catch fire. When we work on a dryer, we clean out the lint we find, and we never bypass a thermal fuse or safety cutoff to get heat back.",
      ],
    },
  ],
  dishwasher: [
    {
      heading: "Dishwasher Repair Near You",
      paragraphs: [
        `Looking for dishwasher repair near me in ${TOWNS}? We repair built-in and panel-ready dishwashers, ${HOURS.long}, with same-day appointments when our schedule allows.`,
        `Most dishwasher repairs come down to draining, washing, drying or leaking. We find which part is responsible before replacing anything. ${FEE}`,
      ],
    },
    {
      heading: "Bosch, GE, Whirlpool, LG, Samsung and KitchenAid Dishwasher Repair",
      paragraphs: ["We repair all of these brands. What we look for on each:"],
      list: [
        "Bosch dishwasher repair: E15 leak protection, E24 and E25 drain codes, and drying on condensation-dry models",
        "GE dishwasher repair: drain pumps, inlet valves and door latches",
        "Whirlpool dishwasher repair: heating and drying problems; on one in Owings Mills, the heater relay on the control board had failed",
        "LG dishwasher repair: wash problems from the circulation pump, as on a dishwasher in Westminster",
        "Samsung dishwasher repair: drain and fill problems, door latches and leak sensors",
        "KitchenAid dishwasher repair: filters, chopper assemblies and drain pumps, with parts shared with Whirlpool",
      ],
    },
    {
      heading: "What You Can Check First",
      paragraphs: [
        "If water stays in the bottom, clean the filter under the lower spray arm and run the garbage disposal, since most dishwashers drain into it. If dishes come out wet, check the rinse aid. Both are worth doing before you book. If they do not, the pump, the heater or the control usually needs testing.",
      ],
    },
    {
      heading: "Dishwasher Leaking?",
      paragraphs: [
        "Where the water shows up tells us where to look. A leak at the front of the door is usually the door gasket or overfilling. A puddle under the middle often comes from the drain pump seal, a loose hose clamp or the water inlet valve. A slow leak inside the cabinet can also trip the leak protection on brands like Bosch, which stops the dishwasher from running at all.",
        "Turn the water off under the sink if the leak is steady, and do not run the dishwasher again until it is fixed. Water under a dishwasher can damage the floor and cabinets without being seen.",
      ],
    },
    {
      heading: "Repair or Replace?",
      paragraphs: [
        "Pumps, valves, latches and heaters are usually good repairs. A rusted-out tub or a dishwasher that needs a control board and a pump at the same time may not be worth it. We give you the numbers and our honest opinion.",
      ],
    },
  ],
  range: [
    {
      heading: "Stove Repair Near You",
      paragraphs: [
        `Looking for stove repair near me? We repair gas and electric stoves and ranges across ${TOWNS}, ${HOURS.long}. Same-day appointments are available when our schedule allows.`,
        `A range is two appliances in one: burners or elements on top, an oven below. We diagnose the part that failed, quote it and fix it with genuine OEM parts. ${FEE}`,
      ],
    },
    {
      heading: "Gas Stove Repair and Gas Range Repair",
      paragraphs: [
        "On a gas stove, burners that click without lighting usually have a wet or dirty igniter, a cracked igniter or a spark module fault. An oven that will not light usually has a weak igniter that glows but never gets hot enough to open the gas valve. After any gas range repair we check the connections for leaks before we leave.",
        "If you smell gas, do not touch any switches. Leave the house and call your gas utility or 911 from outside.",
      ],
    },
    {
      heading: "Electric Stove Repair",
      paragraphs: [
        "On electric stoves, a dead burner is usually a failed surface element or the switch that controls it. On a GE glass-top range in White Marsh, we raised the glass top and replaced a radiant element. On a Samsung in Parkville, the glass top itself was cracked, and we replaced it. Oven problems on electric ranges are usually bake or broil elements and temperature sensors.",
      ],
    },
    {
      heading: "Samsung, GE, Viking and Wolf Range Repair",
      list: [
        "Samsung stove repair: cracked glass tops, surface elements, oven sensors and controls",
        "GE stove repair: radiant elements, infinite switches and oven igniters",
        "Viking range repair: igniters, spark modules and oven igniters on pro-style ranges",
        "Wolf range repair: burner ignition, dual-fuel ovens and convection fans",
      ],
      paragraphs: ["We repair every major range brand, from everyday models to pro-style:"],
    },
    {
      heading: "Induction and Dual-Fuel Ranges",
      paragraphs: [
        "Induction ranges heat the pan with coils and electronics instead of a hot element, so diagnosis means testing boards, coils and sensors. On a premium induction range in Towson, the oven needed a new temperature sensor; we pulled the range out, removed the rear panel and replaced it.",
        "Dual-fuel ranges combine gas burners with an electric oven, so they can have problems from both sides: ignition on top, elements and sensors below. We repair both, and we check every gas connection before we leave.",
      ],
    },
  ],
  oven: [
    {
      heading: "Oven Repair Near You",
      paragraphs: [
        `Looking for oven repair near me? We repair wall ovens, double ovens and range ovens across ${TOWNS}, ${HOURS.long}, with same-day appointments when our schedule allows.`,
        `Ovens fail in a small number of ways: no heat, the wrong temperature, an error code or a door that will not unlock. We test the parts, quote the repair and use genuine OEM parts. ${FEE}`,
      ],
    },
    {
      heading: "Gas Oven Repair",
      paragraphs: [
        "In a gas oven, the igniter has to get hot enough before the gas valve opens. A weak igniter glows but does not get there, so the oven takes a long time to light or never does. It is one of the most common gas oven repairs we see. Gas valves and safety thermostats can fail too, and after any gas oven repair we check for leaks before we leave.",
      ],
    },
    {
      heading: "Electric Oven and Wall Oven Repair",
      paragraphs: [
        "Electric oven repair is usually a bake element, a broil element or a temperature sensor. On a Maytag in Pikesville, the bake element was hidden under the oven floor, so the oven simply stopped heating with nothing visible; we removed the floor and replaced it. On a premium induction range in Towson, the oven needed a new temperature sensor.",
        "Wall oven repair often means pulling the oven out of the cabinet to reach the parts. We do this carefully and check the mounting when it goes back in.",
      ],
    },
    {
      heading: "Whirlpool, GE and Samsung Oven Repair",
      list: [
        "Whirlpool oven repair: bake elements, igniters, sensors and control boards, with parts shared across Whirlpool, Maytag and KitchenAid",
        "GE oven repair: igniters, elements and sensors on GE, Profile, Café and Monogram ovens",
        "Samsung oven repair: sensors, elements, convection fans and error codes",
      ],
      paragraphs: ["We repair every major oven brand. What we see most:"],
    },
    {
      heading: "Error Codes and Self-Clean Problems",
      paragraphs: [
        "An error code tells us which circuit the oven thinks has a problem, usually the temperature sensor, the door lock or the control. Write the code down before you call; it helps us bring the right part.",
        "Some ovens stop working right after a self-clean cycle, because the very high heat can blow a thermal fuse or damage a control. A door that stays locked after self-cleaning usually has a failed lock motor or switch. Both are repairable.",
      ],
    },
  ],
  cooktop: [
    {
      heading: "Cooktop and Stove Top Repair Near You",
      paragraphs: [
        `We repair gas, electric glass, and induction cooktops across ${TOWNS}, ${HOURS.long}. Same-day appointments are available when our schedule allows.`,
        `A cooktop or stove top that will not heat usually has one failed burner, element or control, and the rest still work. We find that part, quote it and replace it with a genuine OEM part. ${FEE}`,
      ],
    },
    {
      heading: "Gas Cooktop Repair",
      paragraphs: [
        "On a gas cooktop, burners that click nonstop, click without lighting or light unevenly usually have a wet or dirty igniter, a worn igniter, a stuck switch or a spark module fault. Cleaning sometimes fixes it; otherwise we replace the part. After any gas repair we check for leaks before we leave.",
      ],
    },
    {
      heading: "Electric Cooktop Repair and Glass Cooktop Repair",
      paragraphs: [
        "On electric cooktops, a dead burner is usually a failed radiant element or the switch that controls it. On a GE glass-top range in White Marsh, we raised the glass and replaced a radiant element. A cracked glass cooktop can be replaced too, as we did on a Samsung in Parkville. Stop using a cracked glass top until it is replaced.",
      ],
    },
    {
      heading: "Induction Cooktop Repair",
      paragraphs: [
        "Induction cooktops use electronics instead of a hot element: coils, power boards and touch controls. When one zone stops working or the controls do not respond, we test the board and coil for that zone before ordering a part. Make sure your cookware is induction-compatible first; a magnet should stick to the bottom.",
      ],
    },
    {
      heading: "Is a Cooktop Worth Repairing?",
      paragraphs: [
        "Usually, yes. A single element, burner, switch or igniter is a straightforward repair, and the rest of the cooktop keeps working for years. A cracked glass top costs more, and on an older cooktop the price of the glass can come close to a new unit, so we quote it first and let you decide.",
        "While you wait for the repair, use the burners that still work, and do not use a cracked glass top or a gas burner that will not stay lit.",
      ],
    },
    {
      heading: "Cooktop Brands We Repair",
      paragraphs: ["We repair cooktops from every major brand. What we look for on each:"],
      list: [
        "Thermador: Star burners that click nonstop, usually from moisture or a worn igniter or switch",
        "Wolf: burner ignition and spark modules on gas and dual-fuel cooktops",
        "Bosch: glass and induction cooktops, touch controls and power boards",
        "GE and Samsung: radiant elements, switches and cracked glass tops",
        "Whirlpool, KitchenAid and Frigidaire: elements, infinite switches and igniters",
      ],
    },
  ],
  disposal: [
    {
      heading: "Garbage Disposal Repair Near You",
      paragraphs: [
        `Need garbage disposal repair near me? We repair and replace disposals across ${TOWNS}, ${HOURS.long}, with same-day appointments when our schedule allows. We work on every disposal brand, InSinkErator included.`,
        `Jams and tripped resets are often fixed on the spot. A disposal that has seized with rust or leaks from its body needs replacing, and we tell you which one it is before any work. ${FEE}`,
      ],
    },
    {
      heading: "Humming or Silent? Try This First",
      paragraphs: [
        "Turn the disposal off at the switch and unplug it or switch off its breaker. Never put your hand inside. If it was humming, look for a hex socket at the bottom center of the unit and turn it back and forth with a 1/4-inch hex key until it moves freely, then press the red reset button. If it was silent, press the reset button and check the breaker or the GFCI outlet under the sink. If it still will not run, call us.",
      ],
    },
    {
      heading: "Garbage Disposal Replacement and Installation",
      paragraphs: [
        "When a repair no longer makes sense, we remove the old unit and install a new one, connect it to the drain and the dishwasher hose, and test it for leaks. On a recent job in Cockeysville, corrosion had locked the grinding plate of an old disposal, so we installed a new unit, covered by a one-year warranty.",
        "Every garbage disposal installation we do includes the dishwasher connection. When a new disposal is connected to a dishwasher, the knockout plug in the dishwasher inlet has to be removed, or the dishwasher will not drain.",
      ],
    },
    {
      heading: "InSinkErator Repair",
      paragraphs: [
        "InSinkErator makes most of the disposals sold in the US. Humming without grinding means a jam; no sound means a tripped reset, the switch or the power; water under the sink can come from the connections, which can be fixed, or the body, which cannot. The same logic applies to every other brand.",
      ],
    },
    {
      heading: "Signs Your Disposal Needs Replacing",
      paragraphs: ["A repair is not worth it when you see any of these:"],
      list: [
        "Water leaking from the bottom or the body of the disposal",
        "Rust on the housing and a grinding plate that will not turn",
        "A motor that keeps tripping the reset even after the jam is cleared",
        "Frequent jams on an old unit that has been repaired before",
      ],
    },
    {
      heading: "Keep It Running",
      paragraphs: [
        "Run cold water before, during and after using the disposal. Keep grease, fibrous scraps like celery and corn husks, potato peels, coffee grounds, bones and anything that is not food out of it. Never use chemical drain cleaners in a disposal.",
      ],
    },
  ],
  icemaker: [
    {
      heading: "Ice Maker Repair Near You",
      paragraphs: [
        `Looking for ice maker repair near me? We repair refrigerator ice makers across ${TOWNS}, ${HOURS.long}, with same-day appointments when our schedule allows. We do not service freestanding, under-counter or commercial ice machines.`,
        `Refrigerator ice maker repair starts with the water: supply, filter, inlet valve and fill tube. Then the ice maker itself. We find which part is responsible before replacing anything. ${FEE}`,
      ],
    },
    {
      heading: "Samsung Ice Maker Repair",
      paragraphs: [
        "On many Samsung French-door refrigerators, the ice maker sits in the fresh food door, and frost and ice can build up in its compartment until it stops. On a Samsung in Reisterstown, clearing that buildup was the whole repair; no parts were needed. If it keeps coming back, the compartment and its seals need checking.",
      ],
    },
    {
      heading: "Whirlpool Ice Maker Repair",
      paragraphs: [
        "Whirlpool, Maytag, KitchenAid and Amana ice makers share many parts. A common problem is a worn water inlet valve that lets in too much water, which freezes until the ice maker locks up. On a Maytag in Westminster, that is exactly what we found, and a new inlet valve fixed it.",
      ],
    },
    {
      heading: "Small Cubes, Hollow Cubes or Leaks",
      paragraphs: [
        "Small or hollow cubes usually mean the ice maker is not getting enough water: a clogged filter, low water pressure or a partly frozen fill tube. Water leaking around the ice maker or onto the freezer floor usually means a fill tube or valve problem, or an ice maker that is not level.",
        "An ice maker that makes ice but will not dispense it often has a jammed auger, a frozen chute or a dispenser control problem. Clumped ice in the bin is a common cause and easy to clear.",
      ],
    },
    {
      heading: "Quick Checks Before You Call",
      list: [
        "The ice maker is switched on, and the wire arm is down",
        "The freezer is at about 0°F",
        "The water filter is not overdue",
        "The water supply valve behind the refrigerator is open",
        "Ice is not clumped in the bin",
      ],
      paragraphs: ["Before booking a repair, check these:"],
    },
  ],
};

/** Questions people actually search, added to each service page's FAQ. */
export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  refrigerator: [
    {
      question: "Do you repair Samsung, LG and Whirlpool refrigerators?",
      answer:
        "Yes. We repair every major brand, including Samsung, LG, Whirlpool, GE, Frigidaire, KitchenAid, Maytag and Kenmore, and built-in brands like Sub-Zero, Thermador and Viking.",
    },
    {
      question: "My freezer works but the fridge is warm. What is wrong?",
      answer:
        "Usually an airflow problem: a failed evaporator fan or ice blocking it after a defrost failure. Keep the doors closed and call us; it is a common repair.",
    },
  ],
  washer: [
    {
      question: "Do you repair front-load and top-load washers?",
      answer:
        "Yes, both, including high-efficiency and stackable models from Whirlpool, Maytag, Samsung, LG, GE, Electrolux and Kenmore.",
    },
    {
      question: "My washer shows a drain error. Can I fix it myself?",
      answer:
        "Often, yes. On a front-loader, unplug it and clean the drain filter behind the small door at the bottom front. If the error comes back, the pump or the hose needs checking.",
    },
  ],
  dryer: [
    {
      question: "Do you repair gas dryers?",
      answer:
        "Yes. We repair gas and electric dryers, including igniters, flame sensors, gas valve coils, heating elements and thermal fuses.",
    },
    {
      question: "Why does my dryer take two cycles to dry?",
      answer:
        "Usually restricted airflow: a clogged vent or lint packed inside the cabinet. Sometimes it is a heater starting to fail. We check both.",
    },
  ],
  dishwasher: [
    {
      question: "Do you repair Bosch dishwashers?",
      answer:
        "Yes. We repair Bosch dishwashers, including E15, E24 and E25 errors, leaks and drying problems, plus GE, Whirlpool, LG, Samsung, KitchenAid and other brands.",
    },
    {
      question: "Why is there water in the bottom of my dishwasher?",
      answer:
        "A clogged filter, a full garbage disposal, a kinked drain hose or a blocked drain pump. Clean the filter and run the disposal first.",
    },
  ],
  range: [
    {
      question: "Do you repair gas stoves?",
      answer:
        "Yes. We repair gas, electric, induction and dual-fuel ranges and check every gas connection for leaks after the repair.",
    },
    {
      question: "One burner on my electric stove stopped working. Is it worth fixing?",
      answer:
        "Usually, yes. It is most often a single surface element or its switch, and replacing one is a common repair.",
    },
  ],
  oven: [
    {
      question: "Do you repair wall ovens?",
      answer: "Yes. We repair single, double and built-in wall ovens, as well as the ovens in gas and electric ranges.",
    },
    {
      question: "My gas oven takes a long time to light. Why?",
      answer:
        "A weak igniter is the most common cause. It glows but not hot enough to open the gas valve quickly. Replacing the igniter fixes it.",
    },
  ],
  cooktop: [
    {
      question: "Can you replace a cracked glass cooktop?",
      answer:
        "Yes, on most models. Stop using it until it is replaced, since a crack can let spills reach the parts underneath.",
    },
    {
      question: "Do you repair induction cooktops?",
      answer:
        "Yes. We test the coil, power board and controls for the zone that stopped working before ordering a part.",
    },
  ],
  disposal: [
    {
      question: "Do you install garbage disposals?",
      answer:
        "Yes. We replace failed disposals and install new ones, including the drain and dishwasher connections, and test for leaks.",
    },
    {
      question: "Do you repair InSinkErator disposals?",
      answer: "Yes, and every other disposal brand.",
    },
  ],
  icemaker: [
    {
      question: "Do you repair Samsung and Whirlpool ice makers?",
      answer:
        "Yes. We repair refrigerator ice makers from Samsung, Whirlpool, LG, GE, Maytag, KitchenAid, Frigidaire and other brands.",
    },
    {
      question: "My ice maker is frozen solid. What causes that?",
      answer:
        "Usually a water inlet valve that lets in too much water, or a freezer set too cold. On Samsung door ice makers, ice can also build up in the compartment.",
    },
  ],
};
