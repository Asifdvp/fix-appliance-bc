import { DIAGNOSTIC_FEE } from "@/constants";
import type { FaqItem } from "@/types";

/**
 * FAQ of each service page (spec 024). Only questions about that appliance: the service call fee, warranty,
 * same-day visits and service area each have one home elsewhere (`PAGE_FAQS`). Answers lead with the direct answer
 * in one or two sentences, and job examples come only from `jobs.ts`. No repair prices: the owner quotes after the
 * diagnosis (2026-12-23).
 */
export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  refrigerator: [
    {
      question: "Do you repair built-in and high-end refrigerators?",
      answer:
        "Yes. We service built-in and premium refrigerators, including Sub-Zero, Thermador, Viking and GE Monogram, with the manufacturer's genuine parts.",
    },
    {
      question: "Can you fix sealed-system problems?",
      answer:
        "Yes. We repair refrigerant leaks, compressors, evaporators and condensers. We are EPA Section 608 certified (Type I and Type II), which the law requires for any work that handles refrigerant.",
    },
    {
      question: "Do you repair Samsung, LG and Whirlpool refrigerators?",
      answer:
        "Yes. We repair every major brand, including Samsung, LG, Whirlpool, GE, Frigidaire, KitchenAid, Maytag and Kenmore, and built-in brands like Sub-Zero, Thermador and Viking.",
    },
    {
      question: "My freezer works but the fridge is warm. What is wrong?",
      answer:
        "Usually an airflow problem: a failed evaporator fan, or ice blocking the fan after a defrost failure. Keep the doors closed and call us; it is one of the repairs we do most often.",
    },
    {
      question: "What is the most common refrigerator repair?",
      answer:
        "Airflow repairs: evaporator fans, condenser fans and defrost problems were most of our recent refrigerator jobs. The rest were sealed-system repairs on built-in models.",
    },
    {
      question: "What affects the cost of refrigerator repair?",
      answer: `Mostly which part failed. A fan motor, defrost part or thermostat is a smaller repair; sealed-system work such as a compressor, evaporator or refrigerant leak is the largest. We quote after the ${DIAGNOSTIC_FEE} diagnosis, and the fee is credited when you approve the repair.`,
    },
    {
      question: "Is it worth repairing a refrigerator?",
      answer:
        "Usually, if it is under about 10 years old and the repair costs less than half the price of a comparable new one.",
    },
  ],
  washer: [
    {
      question: "Do you repair both top-load and front-load washers?",
      answer:
        "Yes, both, including high-efficiency and stackable models from Whirlpool, Maytag, Samsung, LG, GE, Electrolux and Kenmore.",
    },
    {
      question: "My washer shows an error code. Can you fix it?",
      answer:
        "Yes. A code points to a system, not a part: a drain code, for example, can be a clog or a failed pump. We test the part behind the code before quoting.",
    },
    {
      question: "Can I clear a washer drain error myself?",
      answer:
        "Often, yes. On a front-loader, unplug it and clean the drain filter behind the small door at the bottom front. If the error comes back, the pump or hose needs checking. When we clear a clog for you, there is no warranty against new blockages, so check the filter every few months.",
    },
    {
      question: "What is the most common washer repair?",
      answer:
        "Draining: a clogged drain filter or a failed drain pump, mostly on front-loaders. Door seals and drive belts come next.",
    },
    {
      question: "What affects the cost of washer repair?",
      answer: `The part and how much of the machine has to come apart. A drain pump, door switch or belt is a smaller repair; a door boot seal takes longer, and worn tub bearings are the largest. You get a quote after the ${DIAGNOSTIC_FEE} diagnosis.`,
    },
    {
      question: "Is it worth repairing an older washer?",
      answer:
        "Often, yes. A washer usually lasts about 10 to 14 years, and most failures are a single part. Worn tub bearings on an older front-loader are the main exception.",
    },
  ],
  dryer: [
    {
      question: "Do you repair gas and electric dryers?",
      answer:
        "Yes. On gas dryers we repair igniters, flame sensors and gas valve coils; on electric dryers, heating elements and thermostats. Thermal fuses, belts and rollers we fix on both.",
    },
    {
      question: "Why does my dryer take two cycles to dry?",
      answer:
        "Usually restricted airflow: a clogged vent or lint packed inside the cabinet. Sometimes a heater is starting to fail.",
    },
    {
      question: "Is a burning smell from the dryer dangerous?",
      answer:
        "It can be. Stop the dryer, unplug it and call us. A burning smell usually means lint near the heater or burner, or a belt or motor overheating.",
    },
    {
      question: "What is the most common dryer failure?",
      answer:
        "No heat, most often a burned-out heating element or a blown thermal fuse, and lint inside the cabinet is often what made it fail.",
    },
    {
      question: "What affects the cost of dryer repair?",
      answer: `Dryers are simple machines, so most repairs are one part: a heating element, thermal fuse, igniter or belt. Lint cleaning inside the cabinet is labor only. We quote after the ${DIAGNOSTIC_FEE} diagnosis.`,
    },
    {
      question: "Is it worth repairing a dryer?",
      answer:
        "In most cases, yes. A dryer can run 13 years or more, and the common failures cost a small share of a new one. A rusted drum or a failed control board on an old unit is the exception.",
    },
  ],
  dishwasher: [
    {
      question: "Why is there water in the bottom of my dishwasher?",
      answer:
        "A clogged filter, a full garbage disposal, a kinked drain hose or a failed drain pump. Clean the filter and run the disposal first; if the water stays, the pump or hose needs checking.",
    },
    {
      question: "Do you repair panel-ready dishwashers?",
      answer: "Yes. We service built-in, panel-ready and drawer dishwashers from all major brands.",
    },
    {
      question: "Which dishwasher brands do you repair?",
      answer: "All major brands, including Bosch, GE, Whirlpool, LG, Samsung, KitchenAid and Thermador.",
    },
    {
      question: "What is the most common dishwasher problem?",
      answer:
        "Poor washing or drying, then draining. Washing problems usually trace to a pump or the spray arms, drying problems to the heater or its control.",
    },
    {
      question: "Is it worth repairing a dishwasher?",
      answer:
        "Usually, if it is under about 8 years old. Pumps, filters and gaskets are reasonable repairs; a leaking tub or a second control board on an older unit is a sign to replace it.",
    },
  ],
  range: [
    {
      question: "Do you repair induction ranges?",
      answer:
        "Yes, both the induction cooking zones and the oven below them. Check first that your pans work on induction: a magnet should stick to the bottom.",
    },
    {
      question: "One burner on my electric stove stopped working. Is it worth fixing?",
      answer:
        "Usually, yes. It is most often a single surface element or its switch, and the rest of the stove keeps working.",
    },
    {
      question: "Why is my gas stove clicking but not lighting?",
      answer:
        "The spark reaches the burner but the gas does not catch, usually because the burner cap is out of place or the ports are wet or clogged. If it keeps clicking with every knob off, a spark switch has failed.",
    },
  ],
  oven: [
    {
      question: "Do you repair wall ovens?",
      answer: "Yes. We repair single, double and built-in wall ovens, as well as the ovens in gas and electric ranges.",
    },
    {
      question: "My oven door is locked after self-clean. What should I do?",
      answer: "Let it cool fully and try again. If it stays locked, the lock motor or switch likely needs replacement.",
    },
    {
      question: "Can you recalibrate my oven temperature?",
      answer: "Yes. We test the actual temperature and replace or recalibrate sensors as needed.",
    },
    {
      question: "My gas oven takes a long time to light. Why?",
      answer:
        "A weak igniter is the most common cause. It glows but not hot enough to open the gas valve quickly. Replacing the igniter fixes it.",
    },
    {
      question: "Is it worth getting an oven repaired?",
      answer:
        "Usually. Ovens last 13 to 15 years, and the common failures are single parts: a bake element, an igniter or a temperature sensor.",
    },
  ],
  cooktop: [
    {
      question: "Do you repair induction cooktops?",
      answer:
        "Yes. We test the coil, power board and controls for the zone that stopped working before ordering a part.",
    },
    {
      question: "Can you replace a cracked glass cooktop?",
      answer:
        "Yes, on most models. Stop using it until it is replaced, since a crack can let spills reach the parts underneath.",
    },
    {
      question: "Why won't my gas cooktop burner light?",
      answer:
        "If there is no spark at all, the igniter or spark module is the usual cause. If it sparks but the flame is uneven or missing, the burner ports are clogged. We repair both on site.",
    },
    {
      question: "Do you repair built-in and downdraft cooktops?",
      answer:
        "Yes. We repair built-in gas, electric and induction cooktops, including downdraft models from brands like Thermador, Wolf, JennAir and Bosch.",
    },
    {
      question: "Is it worth repairing a cooktop?",
      answer:
        "Usually. Igniters, switches, elements and even replacement glass cost much less than a new built-in cooktop and the countertop work that comes with it.",
    },
  ],
  disposal: [
    {
      question: "My disposal hums but doesn't spin. What's wrong?",
      answer:
        "Something is jamming the grinding plate, often a pit, a bone or a piece of glass. Free it with the hex key steps above; if the plate will not turn at all, it may have seized and need replacing.",
    },
    {
      question: "Do you install and replace garbage disposals?",
      answer:
        "Yes. We replace failed disposals and install new ones, including the drain and dishwasher connections, and test for leaks.",
    },
    {
      question: "Why is my disposal leaking?",
      answer:
        "Most leaks come from worn seals or loose connections. If the housing itself is cracked, the unit needs replacing.",
    },
    {
      question: "Why does my disposal keep tripping its reset button?",
      answer:
        "A grinding plate that is partly jammed or overloaded, a motor near the end of its life, or a problem at the switch or outlet. If the plate turns freely and the reset still trips, the motor is usually failing and the disposal needs replacing.",
    },
    {
      question: "How long does a garbage disposal last?",
      answer:
        "Usually 8 to 15 years. A jam or a loose connection is worth fixing at any age; a leaking body or a burned-out motor on an older unit means replacement is the better buy.",
    },
  ],
  icemaker: [
    {
      question: "How often should I change the refrigerator water filter?",
      answer: "Most manufacturers recommend every 6 months. A clogged filter can slow ice production.",
    },
    {
      question: "Do you repair Samsung and Whirlpool ice makers?",
      answer:
        "Yes. We repair refrigerator ice makers from Samsung, Whirlpool, LG, GE, Maytag, KitchenAid, Frigidaire and other brands.",
    },
    {
      question: "My ice maker is frozen solid. What causes that?",
      answer:
        "Usually a water inlet valve that does not shut off fully, or a freezer set far too cold. Switch the ice maker off until it is checked: thawing it helps only until the extra water freezes again.",
    },
    {
      question: "Why did my ice maker stop making ice?",
      answer:
        "The most common causes are a frozen fill line, a failed water inlet valve or a clogged water filter. We test the valve and the fill line before replacing anything.",
    },
    {
      question: "Is it worth repairing an ice maker?",
      answer:
        "Usually, yes. An inlet valve, fill tube heater or ice maker assembly costs far less than a new refrigerator.",
    },
  ],
};
