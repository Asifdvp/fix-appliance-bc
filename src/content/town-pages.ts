import { DIAGNOSTIC_FEE, HOURS, WARRANTY } from "@/constants";
import { joinList } from "@/shared/lib/utils";
import type { FaqItem, LatLng, ServiceTown, TownPage } from "@/types";
import { brandLabel, getBrand } from "./brands";
import { JOB_LOG } from "./jobs";
import { HOME_TOWN, SERVICE_TOWNS } from "./service-area";

/**
 * Town pages (specs 020, 029, 030). A town in the owner's 20 main towns gets one once it has 2 real jobs there; the
 * home base always has one. Each lead names the jobs the owner reported for that town; keep it in step with `jobs.ts`.
 */
export const TOWN_PAGES: TownPage[] = [
  {
    slug: "reisterstown",
    town: "Reisterstown",
    lead: "Reisterstown is our home base, so it is the closest town we serve. Recent jobs here include a Whirlpool dryer that stopped heating after an earlier repair had bypassed its safety cutoff, and a Samsung door ice maker blocked by ice.",
    description:
      "Appliance repair in Reisterstown, MD (21136), our home base. Dryers, refrigerators, ice makers and every major brand, open 7 days, with a clear quote first.",
    sections: [
      {
        heading: "What We Have Fixed in Reisterstown",
        paragraphs: [
          "A Whirlpool electric dryer in Reisterstown had stopped heating. The heating element had burned out, and when we opened the dryer we found why: an earlier repair had bypassed the thermal cutoff, so nothing cut the power when the thermostat failed and the heater overheated. We replaced the element and the thermostat with genuine parts and restored the cutoff, so the safety protection works again.",
          "The ice maker in the door of a Samsung refrigerator had stopped making ice. Ice had built up in the bottom of its compartment, a common problem on Samsung French-door models. Clearing the buildup was the whole repair; no parts were needed.",
        ],
      },
      {
        heading: "Dryer and Ice Maker Repair in Reisterstown",
        paragraphs: [
          "A dryer that runs but makes no heat usually needs a heating element, thermal fuse or thermostat, and lint is often what made it fail. Never bypass a thermal cutoff or any other safety device to get a dryer heating again: it is there to stop a fire. If you find one bypassed, stop using the dryer until it is put right.",
          "When a door ice maker stops, look inside its compartment for ice stuck together at the bottom, and do not chip at it with a knife, which can crack the plastic. If ice keeps building up, the cause is usually a fan, a heater or a door seal, and that is what we test.",
        ],
      },
      {
        heading: "Appliance Repair Near Reisterstown",
        paragraphs: [
          "Because our base is in Reisterstown, the communities around it are among the quickest for us to reach, including Glyndon, Owings Mills, Upperco, Hampstead and Finksburg. We repair refrigerators, washers, dryers, dishwashers, ranges, ovens, cooktops, garbage disposals and ice makers from every major brand, from Whirlpool, Samsung, LG and GE to Sub-Zero and Viking.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Reisterstown",
        paragraphs: [
          `We cover Reisterstown ZIP code 21136 in Baltimore County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "pikesville",
    town: "Pikesville",
    lead: "We repair appliances in Pikesville homes in ZIP code 21208. Our recent Pikesville jobs were a Maytag electric oven with a failed bake element hidden under the oven floor and an Electrolux front-load washer whose drum would not spin.",
    description:
      "Appliance repair in Pikesville, MD (21208): ovens, front-load washers and every major brand, with a clear quote before any work and genuine OEM parts.",
    sections: [
      {
        heading: "What We Have Fixed in Pikesville",
        paragraphs: [
          "A Maytag electric oven in Pikesville could no longer bake. On this model the bake element sits under the oven floor, where it cannot be seen from inside the oven, so we removed the floor and replaced the element with a genuine OEM part.",
          "The drum of an Electrolux front-load washer would not spin. We exposed the drum pulley and fitted a new drive belt, the part that links the motor to the drum, then set the washer back in its place.",
        ],
      },
      {
        heading: "Oven and Washer Repair in Pikesville",
        paragraphs: [
          "An oven that heats slowly or not at all from the bottom usually has a failing bake element; on a gas oven, a weak igniter does the same. Turn the oven off and have it checked rather than prying up the floor panel yourself.",
          "A washer that fills and drains but never spins, or squeals and smells of burning rubber during the spin, often has a worn belt. Overloading the drum puts extra strain on the belt, so split very heavy loads.",
        ],
      },
      {
        heading: "Appliance Repair Around Pikesville",
        paragraphs: [
          "We also work in the communities around Pikesville, including Owings Mills, Randallstown and Woodlawn. Whatever the brand, from Whirlpool, Samsung, LG and GE to Bosch and Sub-Zero, we diagnose first and quote the repair before any work starts.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Pikesville",
        paragraphs: [
          `We cover Pikesville ZIP code 21208 in Baltimore County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "cockeysville",
    town: "Cockeysville",
    lead: "We repair appliances in Cockeysville, ZIP code 21030. Our recent jobs here were a garbage disposal locked up by corrosion, which we replaced, and an LG front-load washer with a blocked drain filter.",
    description:
      "Appliance repair in Cockeysville, MD (21030): garbage disposals, LG front-load washers and every major brand. Clear quote first, OEM parts, open 7 days.",
    sections: [
      {
        heading: "What We Have Fixed in Cockeysville",
        paragraphs: [
          "A garbage disposal in Cockeysville made noise when switched on but no longer ground anything. Corrosion inside had locked the grinding plate, so it made noise but could not grind. A disposal seized by rust is not worth repairing, so we installed a new one, covered by a one-year warranty.",
          "An LG front-load washer on a pedestal had a blocked drain filter. We took off the front panel, pulled out the drain pump and filter housing, removed the blockage and cleaned both. No parts were needed.",
        ],
      },
      {
        heading: "Disposal and Washer Repair in Cockeysville",
        paragraphs: [
          "Rust marks or damp spots on and around a disposal under the sink can be early signs of corrosion. Catching them gives you time to plan a replacement before the unit stops grinding.",
          "Most LG front-loaders have a drain filter behind a small door at the lower front. Checking it every few months catches coins, socks and hair ties before they build up into a blockage that slows draining and strains the pump.",
        ],
      },
      {
        heading: "Appliance Repair Around Cockeysville",
        paragraphs: [
          "We also cover the towns around Cockeysville, including Timonium, Lutherville, Hunt Valley, Sparks and Phoenix. We repair refrigerators, washers, dryers, dishwashers, ovens and more from every major brand, and every repair starts with a diagnosis and a clear quote.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Cockeysville",
        paragraphs: [
          `We cover Cockeysville ZIP code 21030 in Baltimore County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "towson",
    town: "Towson",
    faqs: [
      {
        question: "Do you repair high-end appliances in Towson?",
        answer:
          "Yes. In Towson we have repaired a built-in Sub-Zero that needed a new evaporator coil, a GE Monogram built-in that was low on refrigerant and a pro-style induction range.",
      },
    ],
    lead: "We drive in from Reisterstown and repair appliances in Towson homes across ZIP codes 21204 and 21286. Recent Towson jobs include two Whirlpool dryers, a Sub-Zero and a GE Monogram refrigerator, and an induction range.",
    description: `Appliance repair in Towson, MD: refrigerators, washers, dryers, ovens and more. Real local jobs, genuine OEM parts, ${DIAGNOSTIC_FEE} diagnostic credited to the repair.`,
    sections: [
      {
        heading: "What We Have Fixed in Towson",
        paragraphs: [
          "Towson jobs lean toward built-in and premium kitchens. A built-in Sub-Zero had stopped cooling properly because corrosion caused a refrigerant leak; we replaced the evaporator with a genuine Sub-Zero coil. A GE Monogram built-in was struggling to stay cold because it was low on refrigerant; we restored the charge and added a certified leak sealant. On a pro-style induction range, the oven needed a new temperature sensor, which meant pulling the range out and removing the rear panel.",
          "The other two Towson jobs were Whirlpool electric dryers. One tumbled but left clothes damp: the heating element had burned out because packed lint was choking the airflow. The other had a failed element that we confirmed with a meter before replacing it with a genuine Whirlpool part.",
        ],
      },
      {
        heading: "Refrigerator Repair and Dryer Repair in Towson",
        paragraphs: [
          "Sealed-system work on refrigerators requires EPA 608 certification, which we have, so refrigerator repair in Towson can be done in place, built-ins included, even when the refrigerator is low on refrigerant or leaking. For dryers, we test the heating circuit and check the airflow on every visit, because a blocked vent or lint inside the cabinet will make a new element fail too.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Towson",
        paragraphs: [
          `We cover Towson ZIP codes 21204 and 21286 in Baltimore County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "westminster",
    town: "Westminster",
    lead: "We repair appliances in Westminster and across ZIP codes 21157 and 21158 in Carroll County. Most of our recent Westminster calls were refrigerators: a Samsung French-door, two GE refrigerators and a Maytag ice maker, plus an LG dishwasher.",
    description:
      "Appliance repair in Westminster, MD (21157, 21158). Refrigerators, ice makers, dishwashers and more, with real local jobs and a clear quote before any work.",
    sections: [
      {
        heading: "What We Have Fixed in Westminster",
        paragraphs: [
          "Four of our five recent Westminster jobs were refrigerators or ice makers. A Samsung French-door was warm on the fresh food side because ice had blocked the evaporator fan; a full defrost restored the airflow. A GE refrigerator was warming up because its condenser fan motor had failed, so we replaced the motor and cleaned the coil. A GE top-freezer needed a defrost repair and a new evaporator fan motor. A Maytag ice maker kept freezing up until we replaced the water inlet valve behind the rear panel.",
          "The fifth job was an LG dishwasher that was no longer washing dishes. We pulled it out, tipped it back to reach the base and replaced the circulation pump.",
        ],
      },
      {
        heading: "Refrigerator Repair in Westminster",
        paragraphs: [
          "Most refrigerator problems we see in Westminster come down to airflow: a fan that stops, or a defrost problem that ices over the coil. Those are usually quick to diagnose and worth repairing. When the fans and coils check out and it still will not cool, we test the sealed system, which requires the EPA 608 certification we hold.",
          "Ice makers that freeze up are another common Westminster call. A water inlet valve that does not shut off fully lets in extra water, which freezes in the fill tube or around the ice maker until it locks up. Replacing the valve stops it. Until then, switching the ice maker off keeps the problem from getting worse.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Westminster",
        paragraphs: [
          `We cover Westminster ZIP codes 21157 and 21158 in Carroll County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "owings-mills",
    town: "Owings Mills",
    lead: "Owings Mills is right next to our Reisterstown base, so it is one of the easiest places for us to get to. Recent jobs here include GE and LG front-load washers, a Whirlpool dishwasher and an LG side-by-side refrigerator.",
    description:
      "Appliance repair in Owings Mills, MD (21117), next to our Reisterstown base. Washers, dishwashers, refrigerators and more. Open 7 days, genuine OEM parts.",
    sections: [
      {
        heading: "What We Have Fixed in Owings Mills",
        paragraphs: [
          "Our recent Owings Mills jobs were a mix of laundry and kitchen repairs. A GE front-load washer was leaking from the door boot seal, which we replaced with a genuine GE part. An LG front-load washer would not drain because its drain pump had failed; we opened the cabinet and replaced the pump. An LG side-by-side refrigerator stopped cooling because the evaporator fan motor behind the freezer panel had failed.",
          "A Whirlpool dishwasher left dishes wet with no steam after the wash. We tested the control board with a meter, found the heater relay was not working and replaced the board.",
        ],
      },
      {
        heading: "Washer and Refrigerator Repair in Owings Mills",
        paragraphs: [
          "Front-load washers have a drain filter, a door boot seal and a door lock that top-loaders do not, and most front-load problems involve one of them. For refrigerators, a warm fresh food side with a cold freezer usually points to the evaporator fan or the defrost system. Being next to our Reisterstown base makes Owings Mills one of the quickest places for us to reach.",
          "Dishes coming out wet is not always a broken dishwasher. Check the rinse aid first. If dishes are still wet and there is no steam at the end of the cycle, the heater or the control that powers it needs testing, as on the Whirlpool we repaired here.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Owings Mills",
        paragraphs: [
          `We cover Owings Mills ZIP code 21117 in Baltimore County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "parkville",
    town: "Parkville",
    lead: "We repair appliances in Parkville homes in ZIP code 21234. All three of our recent Parkville jobs were Samsung appliances: two front-load washers and an electric range with a cracked glass top.",
    description:
      "Appliance repair in Parkville, MD (21234). Samsung washers, ranges and every major brand, with a clear quote first and a 180-day warranty on our repairs.",
    sections: [
      {
        heading: "What We Have Fixed in Parkville",
        paragraphs: [
          "All three of our recent Parkville jobs were Samsung appliances. A Samsung front-load washer drained more and more slowly and finally showed a 5E error; the pump was still running but too weak to empty a full tub, so we replaced it, working in a narrow laundry closet. A Samsung FlexWash had a drain filter packed with a sock, lint and clothing tags, and cleaning it was the whole repair.",
          "The third job was a Samsung electric range with a cracked glass top. We replaced the glass and switched on every burner to confirm each one heats properly.",
        ],
      },
      {
        heading: "Samsung Washer and Range Repair in Parkville",
        paragraphs: [
          "A Samsung washer with a 5E or 5C code has a drain problem: the filter, the hose or the pump. Clean the drain filter first; if the code comes back, the pump needs testing. A cracked glass cooktop should not be used until it is replaced, because spills can reach the elements and wiring underneath.",
          "We repair every other brand in Parkville too, from Whirlpool, GE and LG to Bosch and KitchenAid. Whatever the brand, we diagnose first, quote the repair before any work and use genuine OEM parts. If a part has to be ordered, we schedule a return visit to finish the job.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Parkville",
        paragraphs: [
          `We cover Parkville ZIP code 21234 in Baltimore County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
  {
    slug: "severna-park",
    town: "Severna Park",
    lead: "We repair appliances in Severna Park, ZIP code 21146, in Anne Arundel County. Two of our recent Severna Park jobs were dryers packed with lint, and one was a Viking French-door refrigerator that stopped cooling.",
    description:
      "Appliance repair in Severna Park, MD (21146): dryers, refrigerators and more, from lint-clogged dryers to fridges that stop cooling. Genuine OEM parts.",
    sections: [
      {
        heading: "What We Have Fixed in Severna Park",
        paragraphs: [
          "Two of our recent Severna Park jobs were dryers full of lint. On an LG gas dryer, lint had collected around the burner and beneath the drum, out of sight inside the cabinet; we vacuumed it out and cleared the burner area. On another dryer, heavy lint had built up around the blower and motor and under the drum.",
          "The third job was a built-in Viking French-door refrigerator that had stopped cooling. It was low on refrigerant, so we restored the charge and added a certified leak sealant, and the cooling came back.",
        ],
      },
      {
        heading: "Dryer and Refrigerator Repair in Severna Park",
        paragraphs: [
          "Lint that gets past the screen settles inside the cabinet, where it slows drying and can catch fire near a heater or gas burner. If drying times have crept up, have the inside of the dryer cleaned before something fails. For built-in refrigerators like Viking, we repair in place, including sealed-system work under our EPA 608 certification.",
          "A simple routine prevents most of the dryer problems we found here: clean the lint screen after every load, have the vent duct cleaned at least once a year, and have the inside of the dryer cleaned every year or two, more often with a large family.",
        ],
      },
      {
        heading: "Booking Appliance Repair in Severna Park",
        paragraphs: [
          `We cover Severna Park ZIP code 21146 in Anne Arundel County. Book online any time, or call us ${HOURS.long}. Same-day appointments are available when our schedule allows. The ${DIAGNOSTIC_FEE} service call is credited toward the repair if you go ahead, every repair uses genuine OEM parts, and our standard warranty is ${WARRANTY.short}.`,
        ],
      },
    ],
  },
];

export const getTownPage = (slug: string) => TOWN_PAGES.find((page) => page.slug === slug);

/** Town page for a town name ("Towson" or "Towson, MD"), if the town has one. */
export const townPageFor = (name: string) => TOWN_PAGES.find((page) => page.town === name.replace(", MD", ""));

export const getTownJobs = (town: string) => JOB_LOG.filter((job) => job.town === `${town}, MD`);

export const getServiceTown = (town: string) => SERVICE_TOWNS.find((t) => t.name === town) as ServiceTown;

/** Straight-line miles between two town centres (haversine), rounded. */
function milesBetween(a: LatLng, b: LatLng) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return Math.round(2 * 3958.8 * Math.asin(Math.sqrt(h)));
}

/** Names and proper adjectives keep their capital mid-sentence: "FlexWash washer", "French-door refrigerator". */
const KEEPS_CAPITAL = /^(French\b|[A-Z][a-z]*[A-Z])/;

/** A model written for a heading, as it reads mid-sentence: "Built-in dishwasher" → "built-in dishwasher". */
const asPhrase = (model: string) =>
  KEEPS_CAPITAL.test(model) ? model : model.charAt(0).toLowerCase() + model.slice(1);

/** "Whirlpool electric dryer (2 jobs)", one entry per brand and appliance type, from the town's real jobs. */
function townJobLabels(town: string) {
  const counts = new Map<string, number>();
  for (const { brand, appliance, model } of getTownJobs(town)) {
    const profile = getBrand(brand);
    const label = `${profile ? `${brandLabel(profile, appliance)} ` : ""}${asPhrase(model)}`;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts].map(([label, count]) => (count > 1 ? `${label} (${count} jobs)` : label));
}

/**
 * Town page FAQ (spec 024): only facts that differ by town (ZIP codes, distance from our base, the jobs done there)
 * plus any questions written for that town. Fee and warranty questions live on the home page.
 */
export function townFaqs(page: TownPage): FaqItem[] {
  const { name, zips, position, home } = getServiceTown(page.town);
  const zipText = zips.length > 1 ? `ZIP codes ${joinList(zips)} are` : `ZIP code ${zips[0]} is`;
  // The home base has no distance to give, so it says what being the base means instead.
  const distance = home
    ? `${name} is our home base, so it is the closest town we serve.`
    : `${name} is about ${milesBetween(HOME_TOWN.position, position)} miles in a straight line from our base in ${HOME_TOWN.name}.`;
  return [
    {
      question: `Do you cover all of ${name}?`,
      answer: `Yes. ${zipText} in our regular service area. If you are just outside it, call us with your address and we will tell you honestly whether we can schedule a visit.`,
    },
    {
      question: `How quickly can you get to ${name}?`,
      answer: `${distance} We can often come the same day; otherwise we book the next open slot, 7 days a week.`,
    },
    {
      question: `What appliance repairs have you done in ${name}?`,
      answer: `Recent ${name} jobs: ${joinList(townJobLabels(name))}. Each repair is written up with photos on this page.`,
    },
    ...(page.faqs ?? []),
  ];
}
