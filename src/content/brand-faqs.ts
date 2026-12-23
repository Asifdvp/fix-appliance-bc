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
        "Usually, yes. A Sub-Zero is built into the cabinetry and made to be serviced, so even sealed-system work often costs far less than a new built-in unit.",
    },
    {
      question: "Do you repair Wolf ranges and ovens too?",
      answer:
        "Yes. Wolf is Sub-Zero’s cooking brand, and we repair Wolf ranges, wall ovens and cooktops: burners that click or will not light, gas ovens with a weak igniter, failed elements on electric and dual-fuel models and convection fans that stop.",
    },
  ],
  thermador: [
    {
      question: "Is Thermador higher end than Bosch?",
      answer:
        "Yes. Both are made by BSH, and Thermador is its luxury line: pro-style ranges with Star burners, column refrigerators and built-in wall ovens.",
    },
    {
      question: "Is it worth repairing a Thermador appliance?",
      answer:
        "In most cases, yes. A built-in Thermador costs far more to replace than to repair, and its common faults, such as igniters, burner switches, bake elements and refrigerator fans, are replaceable parts. If a repair would not make sense, we tell you before any work starts.",
    },
  ],
  bosch: [
    {
      question: "What is the most common problem with a Bosch dishwasher?",
      answer:
        "The E15 code. Water has reached the base, the leak protection has switched the dishwasher off, and it will not run. Drying the base clears the code only until the water comes back, so we find the leaking hose, seal or pump and fix it.",
    },
    {
      question: "Is it worth repairing a Bosch dishwasher?",
      answer:
        "Usually, yes. Most Bosch dishwasher faults, from E24 and E25 drain errors to poor drying, come down to a blocked filter, a drain pump or rinse aid rather than major parts. A failed control board or a leaking tub on an older machine can make replacement the better choice.",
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
        "Almost always. Most Viking range faults are ignition parts, such as burner igniters, spark modules and oven igniters, and they are modest repairs on a range built to last. A new pro-style range would also have to match the cut-out and gas line of your kitchen.",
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
        "Almost always. A Whirlpool dryer that runs without heat usually needs a heating element, a thermal fuse or a thermostat, a small repair next to the price of a new dryer. Never let anyone bypass a safety cutoff to get the heat back.",
    },
  ],
  samsung: [
    {
      question: "What is the common problem with Samsung refrigerator ice makers?",
      answer:
        "Ice building up in the ice maker compartment on the door. The frost blocks the ice maker and the chute, so ice stops coming out. On a recent job in Reisterstown we cleared the buildup and left the compartment clear so it could make ice again.",
    },
    {
      question: "How much does a Samsung service call cost?",
      answer: `We are an independent local repair company, not Samsung. Our service call and diagnostic is ${DIAGNOSTIC_FEE}, it is credited toward the repair when you go ahead, and you get a written quote before any work starts.`,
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
        "Yes. An LG ice maker usually stops because of ice buildup in the ice maker compartment, a frozen fill line, a water inlet valve or the ice maker itself. We test each before replacing anything and use genuine LG parts.",
    },
  ],
  ge: [
    {
      question: "What are common problems with GE refrigerators?",
      answer:
        "Warming. Our GE refrigerator jobs included a failed condenser fan motor in Westminster, a defrost problem and a failed evaporator fan on a top-freezer model, and a Monogram built-in that was low on refrigerant in Towson.",
    },
    {
      question: "Do you repair GE ovens and ranges?",
      answer:
        "Yes, including GE Profile and Café ranges and wall ovens. The usual faults are a failed bake element, a weak igniter on a gas oven, a temperature sensor or a glass-top surface element.",
    },
  ],
  electrolux: [
    {
      question: "Is Electrolux expensive to repair?",
      answer:
        "Not usually. Electrolux also owns Frigidaire, so many parts are shared and easy to get. Common repairs, such as a washer drive belt, a dryer thermal fuse or a refrigerator water valve, are routine.",
    },
    {
      question: "Why is my Electrolux refrigerator not cooling?",
      answer:
        "Usually a failed fan, dirty condenser coils or a defrost fault, so we check those first. We test the sealed system only when they are ruled out, and refrigerant work is done under our EPA 608 certification. Ice and water problems are most often a water inlet valve or a frozen line.",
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
        "Usually a failed bake element, a weak igniter on a gas model or a temperature sensor giving the control a false reading. On convection models the fan motor can stop too, and the oven then heats unevenly.",
    },
  ],
  maytag: [
    {
      question: "What is the most common problem with Maytag washers?",
      answer:
        "A washer that will not drain or spin. The cause is usually a clogged drain pump, a lid switch or lid lock, or a worn drive part. Maytag shares these parts with Whirlpool, so once we find the cause the right part is easy to get.",
    },
    {
      question: "Do you repair Maytag dishwashers?",
      answer:
        "Yes. Maytag dishwashers are built by Whirlpool, and we repair the same problems on both: poor cleaning, water left in the tub, leaks and wet dishes. We check the filter, pumps, door seal, heater and control board before quoting.",
    },
  ],
  frigidaire: [
    {
      question: "What is the most common problem with Frigidaire refrigerators?",
      answer:
        "A warm fresh food section while the freezer stays cold. A failed evaporator fan or a defrost fault stops cold air from reaching the food. Ice makers that stop, from a frozen fill line or a water inlet valve, come next.",
    },
    {
      question: "Do you repair Frigidaire ovens and ranges?",
      answer:
        "Yes. Electric Frigidaire ranges most often need a new bake element, and gas models a new igniter when the oven glows but will not heat.",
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
        "Usually. Lid switches, pumps and drive parts cost little next to a new washer. If the tub bearings or transmission have failed on an older machine, replacement is often the better buy, and we tell you that before any work.",
    },
  ],
  kenmore: [
    {
      question: "Does Sears still repair Kenmore appliances?",
      answer:
        "You do not need Sears for a Kenmore repair. We repair Kenmore appliances like any other brand and order the genuine part made for your model.",
    },
    {
      question: "Is it worth repairing a Kenmore refrigerator?",
      answer:
        "Usually, when it cools at all. Common Kenmore refrigerator faults, such as a condenser or evaporator fan, a defrost part or a water inlet valve, are inexpensive parts shared with the maker’s own models. A failed compressor on an older unit is when replacement makes more sense.",
    },
  ],
  insinkerator: [
    {
      question: "Should I call a plumber or an appliance technician for an InSinkErator?",
      answer:
        "It depends on the problem. A clog in the drain line below the disposal is plumbing work. Problems with the disposal itself, such as jams, a dead motor, a reset that keeps tripping or a leak from the unit, are what we fix, and we install a new one when it is needed.",
    },
    {
      question: "Can an InSinkErator be repaired, or does it need replacing?",
      answer:
        "Most faults can be repaired; a leak from the body or a grinding plate seized by rust means a new unit. Before paying for one, check whether yours is still under InSinkErator's in-home warranty, which runs from 1 or 2 years on basic models to as long as 10 years on premium ones.",
    },
  ],
};
