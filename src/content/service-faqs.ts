import type { FaqItem } from "@/types";

/**
 * FAQ of each service page (spec 024). Only questions about that appliance: the service call fee, warranty,
 * same-day visits and service area each have one home elsewhere (`PAGE_FAQS`). Answers lead with the direct answer
 * in one or two sentences, and job examples come only from `jobs.ts`. No repair prices: the owner quotes after the
 * diagnosis (2026-12-23).
 *
 * No question may restate what its own page already shows (2026-12-24): "do you repair X types / Y brands" questions
 * repeated the type and brand lists, and several answers repeated the problem grid or the guide sections word for word,
 * so they were removed. What stays adds a fact, a check or a judgement the page does not give elsewhere.
 */
export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  refrigerator: [
    {
      question: "Are you certified to work on refrigerant?",
      answer:
        "Yes. We hold EPA Section 608 certification for Type I and Type II, which federal law requires for any work that handles refrigerant, such as a leak repair or a new compressor.",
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
      answer:
        "Mostly which part failed. A fan motor, defrost part or thermostat is a smaller repair; sealed-system work such as a compressor, evaporator or refrigerant leak is the largest.",
    },
  ],
  washer: [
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
      answer:
        "The part and how much of the machine has to come apart. A drain pump, door switch or belt is a smaller repair; a door boot seal takes longer, and worn drum bearings are the largest.",
    },
  ],
  dryer: [
    {
      question: "Is a burning smell from the dryer dangerous?",
      answer:
        "It can be. Stop the dryer, unplug it and call us. A burning smell usually means lint near the heater or burner, or a belt or motor overheating.",
    },
    {
      question: "What is the most common problem with a dryer?",
      answer: "No heat. It was the problem in most of our recent dryer jobs; the others were lint cleanings.",
    },
    {
      question: "What affects the cost of dryer repair?",
      answer:
        "Mostly which part failed. A thermal fuse or belt is a smaller repair, a heating element or gas igniter costs more, and a control board is the largest. Clearing lint from inside the cabinet takes no parts at all.",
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
      question: "How long does a dishwasher last?",
      answer: "About 10 years for most models; heavy daily use shortens that.",
    },
  ],
  range: [
    {
      question: "One burner on my electric stove stopped working. Is it worth fixing?",
      answer: "Usually, yes. It is a single-part repair, and the rest of the stove keeps working.",
    },
    {
      question: "Why is my gas stove clicking but not lighting?",
      answer:
        "The spark reaches the burner but the gas does not catch, usually because the burner cap is out of place or the ports are wet or clogged. If it keeps clicking with every knob off, a spark switch has failed.",
    },
  ],
  oven: [
    {
      question: "My oven door is locked after self-clean. What should I do?",
      answer: "Let it cool fully and try again. If it stays locked, the lock motor or switch likely needs replacement.",
    },
    {
      question: "My gas oven takes a long time to light. Why?",
      answer:
        "A weak igniter is the most common cause. It glows but not hot enough to open the gas valve quickly. Replacing the igniter fixes it.",
    },
    {
      question: "Is it worth getting an oven repaired?",
      answer: "Usually. Ovens last 13 to 15 years, and most failures are a single part that can be replaced.",
    },
  ],
  cooktop: [
    {
      question: "Is it safe to use a cooktop with cracked glass?",
      answer:
        "No. Stop using it until the glass is replaced: a crack can let spills reach the elements and wiring underneath, and heat can make the crack spread.",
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
  ],
  disposal: [
    {
      question: "Why is my garbage disposal leaking from the bottom?",
      answer:
        "A leak from the bottom or the body of the disposal means an internal seal has failed, and the disposal needs replacing. A leak at the sink flange, the dishwasher hose or the drain pipe is usually a worn seal or a loose connection, and that can be fixed.",
    },
    {
      question: "Why does my disposal keep tripping its reset button?",
      answer:
        "A grinding plate that is partly jammed or overloaded, a motor near the end of its life, or a problem at the switch or outlet.",
    },
    {
      question: "How long does a garbage disposal last?",
      answer: "Usually 8 to 15 years, depending on the model and how it is used.",
    },
  ],
  icemaker: [
    {
      question: "How often should I change the refrigerator water filter?",
      answer: "Most manufacturers recommend every 6 months. A clogged filter can slow ice production.",
    },
    {
      question: "My ice maker is frozen solid. What causes that?",
      answer:
        "Usually a water inlet valve that does not shut off fully, or a freezer set far too cold. Switch the ice maker off until it is checked: thawing it helps only until the extra water freezes again.",
    },
    {
      question: "Is it worth repairing an ice maker?",
      answer:
        "Usually, yes. An inlet valve, fill tube heater or ice maker assembly costs far less than a new refrigerator.",
    },
  ],
};
