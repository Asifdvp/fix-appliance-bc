import type { BlogPost, BlogSection } from "@/types";
import { BYLINE } from "./team";

// Every post is a written article (SEO plan, stage 5). The design's template posts were rewritten or removed
// (2026-12-13); removed URLs redirect in next.config.ts.
// Shown dates run newest first, 3-4 days apart from Nov 17, 2026 (owner's request, 2026-12-24), so the list reads
// as a steady schedule. Keep that order and spacing when adding a post: give it a later date and put it first.

export const BLOG_POSTS: BlogPost[] = [
  {
    // Written 2026-12-13 (SEO plan, stage 5, guide 5): "dryer not heating" ≈ 30/mo + Samsung ≈ 20/mo, Baltimore County.
    slug: "dryer-not-heating",
    seoTitle: "Dryer Not Heating? Causes and Fixes",
    title: "Dryer Not Heating? Safe Checks First, Then the Usual Culprits",
    excerpt:
      "Drum turns but the clothes stay damp? Check the breaker and the vent first. Then what fails in electric and gas dryers, from five real repairs nearby.",
    category: "Troubleshooting",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Dec 28, 2026",
    readTime: "6 min read",
    cover: "/images/jobs/whirlpool-dryer-heating-element/2.webp",
    coverAlt: "Old dryer heating element next to the new one, from a repair in Towson",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (SEO plan, stage 5, guide 4): "washer/washing machine not draining" ≈ 60/mo in Baltimore County.
    slug: "washer-not-draining",
    seoTitle: "Washer Not Draining? Causes and Fixes",
    title: "Washer Not Draining? What to Check and What We Usually Find",
    excerpt:
      "Water left in the drum or a drain error code? Start with the drain filter and hose. Four real repairs show what a clog and a failing pump look like.",
    category: "Troubleshooting",
    appliance: { slug: "washer", name: "Washer" },
    date: "Dec 28, 2026",
    readTime: "6 min read",
    cover: "/images/jobs/samsung-flexwash-drain-filter-clog/2.webp",
    coverAlt: "Socks and clothing tags pulled from a washer drain filter in Parkville",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (SEO plan, stage 5, guide 3): "refrigerator/fridge not cooling" ≈ 60/mo in Baltimore County.
    slug: "refrigerator-not-cooling",
    seoTitle: "Refrigerator Not Cooling? Causes and Fixes",
    title: "Refrigerator Not Cooling? What It Means and What to Check",
    excerpt:
      "Freezer cold but fridge warm, or both warm? What each pattern usually means, the checks you can do first, and what we found on seven real repairs.",
    category: "Troubleshooting",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Dec 28, 2026",
    readTime: "7 min read",
    cover: "/images/jobs/samsung-refrigerator-evaporator-ice/1.webp",
    coverAlt: "Ice built up on a refrigerator evaporator coil in Westminster",
    author: BYLINE,
  },
  {
    slug: "fridge-running-constantly",
    seoTitle: "Refrigerator Running Constantly? 6 Common Causes",
    title: "Why Is My Refrigerator Running Constantly? 6 Common Causes & Solutions",
    excerpt:
      "Dirty coils, worn gaskets, a low thermostat setting, defrost or fan failures, low refrigerant: how each keeps the compressor running and what to check yourself.",
    category: "Troubleshooting",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Dec 28, 2026",
    readTime: "4 min read",
    cover: "/images/blog/fridge-running-constantly.jpg",
    coverAlt: "Testing refrigerator condenser coils",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (guide 6): "washer/washing machine not spinning" ≈ 40/mo, Baltimore County. Was washer-wont-spin.
    slug: "washer-not-spinning",
    seoTitle: "Washer Not Spinning? Causes and Fixes",
    title: "Washer Not Spinning? What to Check and the Usual Causes",
    excerpt:
      "Clothes soaking wet at the end of the cycle? Rule out the load and the drain first, then the door lock, the belt and the motor. Here is the order we use.",
    category: "Troubleshooting",
    appliance: { slug: "washer", name: "Washer" },
    date: "Dec 28, 2026",
    readTime: "5 min read",
    cover: "/images/jobs/electrolux-washer-not-spinning/1.webp",
    coverAlt: "Washer drum pulley exposed for a new drive belt in Pikesville",
    author: BYLINE,
  },
  {
    // Written 2026-12-13: maintenance guide backed by two real lint-cleaning jobs in Severna Park.
    slug: "dryer-vent-cleaning",
    seoTitle: "How Often Should You Clean Your Dryer Vent?",
    title: "How Often Should You Clean Your Dryer Vent (and the Inside of the Dryer)?",
    excerpt:
      "Lint screen after every load, vent duct at least once a year, the inside of the dryer every year or two: why it matters and the warning signs to watch for.",
    category: "Maintenance",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Dec 28, 2026",
    readTime: "4 min read",
    cover: "/images/jobs/dryer-lint-buildup-cleaning/2.webp",
    coverAlt: "Lint packed beneath a dryer drum, found during a service visit in Severna Park",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (guide 8): "oven not heating" + "oven not heating up" ≈ 20/mo, Baltimore County. Was oven-uneven-heat.
    slug: "oven-not-heating",
    seoTitle: "Oven Not Heating? Causes and Fixes",
    title: "Oven Not Heating or Heating Unevenly? What to Check",
    excerpt:
      "Oven cold, slow to preheat or burning one side? What usually fails in electric and gas ovens, what you can check yourself and two real repairs nearby.",
    category: "Troubleshooting",
    appliance: { slug: "oven", name: "Oven" },
    date: "Dec 28, 2026",
    readTime: "5 min read",
    cover: "/images/jobs/maytag-oven-bake-element/1.webp",
    coverAlt: "Oven floor removed over a hidden bake element during a repair in Pikesville",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (SEO plan, stage 5, guide 2): "dishwasher not draining" ≈ 70/mo in Baltimore County.
    slug: "dishwasher-not-draining",
    seoTitle: "Dishwasher Not Draining? 6 Causes and Fixes",
    title: "Dishwasher Not Draining? 6 Causes and How to Fix Them",
    excerpt:
      "Water left in the bottom after a cycle? Start with the filter, the disposal and the drain hose. Here is what to check, in order, and when it is the pump.",
    category: "Troubleshooting",
    appliance: { slug: "dishwasher", name: "Dishwasher" },
    date: "Dec 28, 2026",
    readTime: "6 min read",
    cover: "/images/blog/dishwasher-not-draining.jpg",
    coverAlt: "Dishwasher pulled out of the cabinet for service",
    author: BYLINE,
  },
  {
    // Written 2026-12-13; 2026-12-23 led with the 50/50 rule (the most asked PAA question) and washer and dishwasher
    // sections ("is it worth repairing a washing machine" KD 29, "repair or replace dishwasher" KD 22).
    slug: "repair-or-replace",
    title: "The 50/50 Rule: Should You Repair or Replace an Appliance?",
    excerpt:
      "What the 50/50 rule for appliances says and when it fits, the questions we ask before recommending a repair, and real jobs on both sides of the line.",
    category: "Homeowner Tips",
    date: "Dec 28, 2026",
    readTime: "5 min read",
    cover: "/images/jobs/sub-zero-refrigerator-evaporator-leak/cover.webp",
    coverAlt: "Built-in Sub-Zero refrigerator repaired in Towson",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (SEO plan, stage 5, guide 1). Was the "disposal-humming" template; that URL redirects here.
    slug: "garbage-disposal-not-working",
    seoTitle: "Garbage Disposal Not Working? Causes and Fixes",
    title: "Garbage Disposal Not Working? What to Check and When to Call",
    excerpt:
      "Humming, dead, leaking or draining slowly: what each disposal problem usually means, what you can safely check yourself and when a disposal needs replacing.",
    category: "Troubleshooting",
    appliance: { slug: "disposal", name: "Garbage Disposal" },
    date: "Dec 28, 2026",
    readTime: "6 min read",
    cover: "/images/jobs/garbage-disposal-not-spinning/cover.webp",
    coverAlt: "New garbage disposal installed under a kitchen sink in Cockeysville",
    author: BYLINE,
  },
  {
    // Written 2026-12-13 (guide 7): "ice maker not working" + Samsung ≈ 30/mo, Baltimore County. Was ice-maker-not-making-ice.
    slug: "ice-maker-not-working",
    seoTitle: "Ice Maker Not Working? Causes and Fixes",
    title: "Ice Maker Not Working? From Simple Checks to Frozen Lines",
    excerpt:
      "No ice, slow ice or an ice maker frozen solid? The quick checks to do first, why Samsung door ice makers ice up, and when the water valve is to blame.",
    category: "Troubleshooting",
    appliance: { slug: "icemaker", name: "Ice Maker" },
    date: "Dec 28, 2026",
    readTime: "5 min read",
    cover: "/images/jobs/samsung-ice-maker-not-working/cover.webp",
    coverAlt: "Ice built up in a Samsung refrigerator door ice compartment in Reisterstown",
    author: BYLINE,
  },
];

const CUSTOM_BODIES: Record<string, BlogSection[]> = {
  "oven-not-heating": [
    {
      heading: "Safety first",
      paragraphs: [
        "Let the oven cool completely before you look inside. Turn off the breaker before removing any panel; electric ranges run on 240 volts.",
        "If a gas oven smells of gas, turn it off, do not touch any switches, leave the house and call your gas utility or 911 from outside.",
      ],
    },
    {
      heading: "Quick checks",
      paragraphs: ["Rule these out first:"],
      list: [
        "The clock is set; some ovens will not heat until the time is set after a power cut",
        "The oven is not in a delay start, timed bake or Sabbath mode",
        "The control is not locked",
        "On an electric range, both halves of the double breaker are on",
      ],
    },
    {
      heading: "Electric oven not heating: a failed bake element",
      paragraphs: [
        "If the broiler works but baking does not, the bake element is the first suspect. On older ovens you can see it on the oven floor; a burned-out element often has a visible break or blister.",
        "On many newer ovens the element is hidden under the oven floor, so a failed one looks like nothing at all. That was the case on a Maytag in Pikesville: we removed the oven floor, replaced the hidden element with a genuine OEM part and the oven heated normally again.",
      ],
    },
    {
      heading: "Wrong temperature: the temperature sensor",
      paragraphs: [
        "The sensor tells the control how hot the oven is. When it starts to fail, the oven can run too hot or too cold, take forever to preheat or show an error code. On a premium induction range in Towson, the oven needed a new temperature sensor; we pulled the range out, took off the rear panel and replaced it.",
      ],
      tip: "Put an oven thermometer on the middle rack and preheat to 350°F. If it reads far off after 20 minutes, the sensor or the calibration needs a look.",
    },
    {
      heading: "Gas ovens: a weak igniter",
      paragraphs: [
        "In many gas ovens, the igniter has to get hot enough before the gas valve opens. A weak igniter glows but not hot enough, so the oven takes a long time to light or never does. It is one of the most common gas oven repairs. Gas work should be done by a trained technician.",
      ],
    },
    {
      heading: "Heating unevenly",
      paragraphs: [
        "Burnt edges and raw centers are not always a broken part. Let the oven preheat fully, use the middle rack and leave space around pans for air to move. If it still bakes unevenly, the usual causes are a weak element, a convection fan that has stopped, a worn door gasket letting heat out or a sensor that reads wrong.",
      ],
    },
    {
      heading: "After a self-clean cycle",
      paragraphs: [
        "Some ovens stop working right after a self-clean cycle, because the very high heat blows a thermal fuse or damages a control part. If your oven died after self-cleaning, mention it when you call; it helps us bring the right part.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "Elements, igniters and sensors are usually worth repairing. We find the cause, give you a clear quote before any work and use genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
  ],
  "dryer-vent-cleaning": [
    {
      heading: "Why it matters",
      paragraphs: [
        "Lint burns easily, and a dryer makes heat. According to the U.S. Fire Administration, failure to clean is the leading factor in home clothes dryer fires. Lint also slows the airflow, so the dryer runs longer, costs more to run and wears out parts faster.",
      ],
    },
    {
      heading: "Warning signs",
      list: [
        "Clothes take more than one cycle to dry",
        "The top of the dryer or the clothes feel unusually hot",
        "The flap on the outside vent hood barely opens when the dryer is on",
        "Lint collecting around the outside vent or behind the dryer",
      ],
      paragraphs: [
        "If you smell burning while the dryer runs, stop it, unplug it and call us. If you notice any of these, clean the vent before the next load:",
      ],
    },
    {
      heading: "A simple schedule",
      list: [
        "Lint screen: after every load",
        "Lint screen wash: every few months with warm soapy water, to remove the film dryer sheets leave",
        "Vent duct from the dryer to the outside: at least once a year, more often with a large family or a long duct run",
        "Inside the dryer cabinet: every year or two, by a technician",
      ],
      paragraphs: ["What we recommend to customers:"],
    },
    {
      heading: "When a dryer takes two cycles to dry",
      paragraphs: [
        "A dryer that needs two cycles is usually short of airflow, not heat. Lint in the vent duct or inside the cabinet slows the air, so the moisture in the drum has nowhere to go. Clean the lint screen and the vent first; if it still takes two cycles, the airflow test below tells you whether the vent or the dryer is the problem. Left long enough, poor airflow also burns out parts: on a Whirlpool in Towson, lint packed inside the cabinet had burned out the heating element.",
      ],
    },
    {
      heading: "The lint you cannot see",
      paragraphs: [
        "A clean lint screen does not mean a clean dryer. Some lint always gets past it and settles inside the cabinet: around the blower, the motor, the heater or burner and under the drum. On two recent service visits in Severna Park, we vacuumed heavy lint out of dryer cabinets, and on an LG gas dryer it had collected right around the burner.",
      ],
    },
    {
      heading: "Cleaning the vent yourself",
      paragraphs: [
        "Unplug the dryer, and on a gas dryer close the gas valve before moving it. Pull the dryer out gently, loosen the clamp and take the duct off the back of the dryer. Use a dryer vent brush kit to clean the duct and the wall vent, working from both ends if you can reach the outside hood. Vacuum the lint out of the dryer outlet, reconnect the duct without kinks and check that the outside flap opens strongly when the dryer runs.",
        "If the duct runs a long way through walls or the roof, or the outside hood is out of reach, a vent cleaning service is the safer choice.",
      ],
    },
    {
      heading: "Vent problem or dryer problem?",
      paragraphs: [
        "Run the dryer and feel the air at the outside hood. Weak airflow points to the vent. Strong, warm airflow with clothes still damp points to the dryer itself: a weak heater, a thermostat or lint inside the cabinet. Cool airflow with the drum turning usually means the heater has failed.",
      ],
    },
    {
      heading: "Use the right duct",
      paragraphs: [
        "The duct between the dryer and the wall should be rigid or semi-rigid metal, kept as short and straight as possible. White plastic or thin foil accordion ducts crush easily and trap lint, and they are not recommended. Push the dryer back gently so the duct is not kinked.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If drying times have crept up even with a clean vent, or the dryer smells hot, have the inside cleaned and checked. We clean the cabinet, check the heater or burner and confirm the airflow, with a clear quote before any work.",
      ],
    },
  ],
  "repair-or-replace": [
    {
      heading: "The questions we ask",
      paragraphs: [
        "When a repair is borderline, we look at the same few things every time, and we tell you what we see so you can decide:",
      ],
      list: [
        "How old is the appliance, and has it had other major repairs?",
        "Is the failed part a wear item, like an element, fan, belt or pump, or the core of the machine?",
        "Are genuine parts still available for this model?",
        "Is the appliance built in, or would a new one fit the same space?",
        "Does the repair fix the cause, or will the same problem come back?",
      ],
    },
    {
      heading: "What is the 50/50 rule for appliances?",
      paragraphs: [
        "The 50/50 rule says: if an appliance is past half of its expected life and the repair costs more than half the price of a comparable new one, replace it rather than repair it. It is a starting point, not a law. A newer appliance with an expensive repair is often still worth fixing, and an old one with a cheap part can run for years.",
      ],
    },
    {
      heading: "Usually worth repairing",
      paragraphs: [
        "Wear parts that fail on their own are usually good repairs: heating elements, fans, belts, pumps, igniters, sensors and valves. Many of our recent jobs were exactly this: a dryer element in Towson, a hidden oven element in Pikesville and a condenser fan on a refrigerator in Westminster.",
        "Built-in and premium appliances are a special case. A built-in refrigerator is made to fit its cabinetry, and replacing it can mean changing the kitchen. On a Sub-Zero in Towson, a corrosion leak meant a new evaporator, a big repair that still made sense for that refrigerator.",
      ],
    },
    {
      heading: "Often better to replace",
      paragraphs: [
        "Some failures are the end of the road. A garbage disposal that leaks from its body or has seized with rust is replaced, not repaired; that was the case on a disposal in Cockeysville. On an older standard refrigerator, a compressor or major sealed-system repair can approach the price of a new one. Repeated breakdowns on an old machine are another sign it is time.",
      ],
    },
    {
      heading: "Is it worth repairing a washing machine?",
      paragraphs: [
        "Usually, when the failure is a pump, belt, filter or door seal. Those are most of our washer jobs: a drain pump on an LG front-loader in Owings Mills, a belt on an Electrolux in Pikesville, a door seal on a GE in Owings Mills, and drain filters on LG and Samsung washers that needed no parts at all. What tips an older washer toward replacement is a failed drive motor or main control board, or worn drum bearings on a front-loader, which mean taking the tub apart.",
      ],
    },
    {
      heading: "Repair or replace a dishwasher?",
      paragraphs: [
        "A dishwasher that stops washing or drying usually has one failed part, and that is worth fixing. On an LG dishwasher in Westminster that left dishes dirty, the circulation pump had failed, and a new pump fixed it. On a Whirlpool in Owings Mills that stopped drying, the heater relay on the control board had failed, and a new board fixed it. Replacing makes more sense when an older dishwasher leaks from a rusted tub or several parts are failing at once.",
      ],
    },
    {
      heading: "Energy use and efficiency",
      paragraphs: [
        "Energy use matters most for refrigerators, because they run all day, every day. A newer refrigerator is often more efficient than one from many years ago, which can tip the decision toward replacing an old standard model with a major failure. For washers, dryers, ranges and dishwashers, the difference is usually smaller, so the repair cost and the age of the machine matter more.",
      ],
    },
    {
      heading: "Before you buy new",
      list: [
        "Get the diagnosis first, so you know what actually failed",
        "Check whether the appliance is still under the manufacturer's warranty",
        "Measure the space; built-in sizes are not always available in new models",
        "Ask what else is close to wearing out on the old machine",
        "Factor in delivery, installation and haul-away for a new one",
      ],
      paragraphs: ["A few things worth checking before replacing an appliance:"],
    },
    {
      heading: "What we do",
      paragraphs: [
        "We diagnose first and give you a clear quote before any work. If we think a repair is not worth it, we say so. If you go ahead with the repair, the diagnostic fee is credited toward it, and the repair comes with our warranty.",
      ],
    },
  ],
  "washer-not-spinning": [
    {
      heading: "Before you start",
      paragraphs: [
        "Unplug the washer before you open or move it. If there is water in the drum, the washer may also have a drain problem, and draining it comes first.",
      ],
    },
    {
      heading: "1. An unbalanced load",
      paragraphs: [
        "Most washers slow down or stop spinning when the load is lopsided, to protect themselves. A single heavy item, a comforter or a few towels bunched on one side are the usual culprits. Spread the load out, add a couple of similar items if it is one heavy piece, and run a spin cycle.",
      ],
    },
    {
      heading: "2. The settings",
      paragraphs: [
        "Check that the cycle is not set to no spin or a low spin speed. Delicate and hand-wash cycles spin slowly on purpose.",
      ],
    },
    {
      heading: "3. It is not draining",
      paragraphs: [
        "A washer will not start the final spin until the water is out. If water is left in the drum, the problem is the drain, not the spin: a clogged drain filter, a kinked hose or a weak pump. On a Samsung in Parkville, a weak pump drained so slowly that the washer never reached its final spin and finally showed a 5E error.",
      ],
    },
    {
      heading: "4. The door lock or lid switch",
      paragraphs: [
        "A washer will not spin unless it senses that the door or lid is closed and locked. If the lock light blinks, the washer clicks but does not start the spin, or it shows a door error, the lock or lid switch may have failed. Make sure nothing is caught in the door first.",
      ],
    },
    {
      heading: "5. A worn or broken drive belt",
      paragraphs: [
        "On belt-driven washers, a belt links the motor to the drum. When it slips or breaks, the motor can run while the drum stays still, and the washer still fills and drains. On an Electrolux front-load in Pikesville, that was the whole problem: we exposed the drum pulley, fitted a new belt and the drum spun again.",
      ],
    },
    {
      heading: "6. Motor coupling, motor or control",
      paragraphs: [
        "On some older direct-drive top-loaders, a plastic coupling between the motor and the transmission wears out and the drum stops turning. On other washers, the motor or the control board that drives it can fail. These need testing with a meter, so this is the point to call.",
      ],
    },
    {
      heading: "Washer shaking violently during the spin",
      paragraphs: [
        "If a washer still shakes hard or walks across the floor once the load is spread out (step 1), check that it sits level with all four feet on the floor and the lock nuts tight. On a new front-loader, make sure the shipping bolts were taken out of the back. If it still shakes with a balanced load, the suspension springs or shock absorbers on a front-loader, or the suspension rods on a top-loader, are likely worn.",
      ],
    },
    {
      heading: "Front-load vs top-load washers",
      paragraphs: [
        "Front-load washers spin faster than most top-loaders and are more sensitive to balance, so a single towel or a pair of jeans can make them stop and retry the spin several times before they give up. High-efficiency top-loaders without an agitator also check balance carefully and may spin slowly with bulky items, so wash a comforter on its own.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If the load is balanced, the washer drains and the door locks, but the drum still does not spin, we find the cause and give you a clear quote before any work, with genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
  ],
  "ice-maker-not-working": [
    {
      heading: "Quick checks first",
      paragraphs: ["Before you look for a broken part, go through these:"],
      list: [
        "The ice maker is switched on; on many models a wire arm in the raised position means off",
        "The freezer is at about 0°F; a warm freezer makes ice slowly or not at all",
        "A new refrigerator or a new ice maker can take a day to make its first batch",
        "The water supply valve behind the refrigerator is fully open",
        "The water filter is not overdue; an old filter slows the water to a trickle",
        "Ice is not clumped or stuck in the bin, blocking the ice maker",
      ],
    },
    {
      heading: "A frozen fill tube",
      paragraphs: [
        "If the ice maker runs its cycle but no water comes in, the small tube that feeds it may be frozen. This often happens when the freezer is set very cold or water drips slowly into the tube. Unplug the refrigerator and let the tube thaw, or hold a warm, damp towel on it. Never chip at ice near the ice maker with a knife or screwdriver.",
      ],
    },
    {
      heading: "A worn water inlet valve",
      paragraphs: [
        "The water inlet valve behind the refrigerator opens to fill the ice maker. A worn valve can drip or let in the wrong amount of water, and that extra water freezes in the fill tube or around the ice maker until it locks up. On a Maytag in Westminster, the ice maker kept freezing up. We took it out to inspect it, and the fix was a new water inlet valve behind the rear panel.",
      ],
    },
    {
      heading: "Samsung door ice makers icing up",
      paragraphs: [
        "On many Samsung French-door refrigerators, the ice maker sits in the fresh food door, and frost and ice can build up in its compartment until it stops working. On a recent job in Reisterstown, that was the whole problem: we cleared the buildup from the compartment, and no parts were needed.",
        "If it keeps coming back, have the compartment and its seals checked, because the buildup has a cause.",
      ],
      tip: "If your Samsung ice maker stops, look at the bottom of the ice compartment in the door. A layer of ice there is a strong clue.",
    },
    {
      heading: "A failed ice maker",
      paragraphs: [
        "If water reaches the ice maker, the freezer is cold and it still does not cycle, the ice maker itself or its control may have failed. Ice makers are usually replaced as a complete assembly.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If the quick checks do not bring the ice back, we find whether it is the water supply, the valve, ice buildup or the ice maker, and give you a clear quote before any work, with genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
  ],
  "dryer-not-heating": [
    {
      heading: "Safety first",
      paragraphs: [
        "Unplug the dryer before you open or touch anything inside. Electric dryers run on 240 volts. On a gas dryer, also close the gas valve behind it before moving it.",
        "If you smell gas, do not touch any switches or the dryer. Leave the house and call your gas utility or 911 from outside.",
      ],
    },
    {
      heading: "Quick checks before anything else",
      list: [
        "The breaker: an electric dryer uses a double breaker, and if one half trips, the drum can still turn with no heat",
        "The setting: air fluff or no-heat cycles turn without heating",
        "The lint screen: clean it and look for a film from dryer sheets",
        "The vent: with the dryer running, you should feel strong warm air at the outside vent hood",
      ],
      paragraphs: ["Many no-heat calls start with one of these:"],
    },
    {
      heading: "A blocked vent or lint inside the cabinet",
      paragraphs: [
        "When air cannot move, the dryer overheats, a safety cutoff trips and the heat stops. Lint that gets past the screen also builds up inside the cabinet, around the blower and under the drum. On two dryers in Severna Park, one of them an LG gas model, we vacuumed heavy lint out of the cabinet; on the gas dryer it had collected around the burner.",
        "Lint near a heater or burner is a fire risk, not just a drying problem. If drying times have been creeping up, have the inside of the dryer cleaned before something fails.",
      ],
      tip: "Clean the lint screen after every load and have the vent duct cleaned at least once a year.",
    },
    {
      heading: "Electric dryers: a burned-out heating element",
      paragraphs: [
        "The element is a coil of wire that glows hot while air flows past it. When it breaks, the drum keeps turning, but no heat is made. We test the heating circuit with a meter to confirm it before replacing anything.",
        "Two recent Whirlpool jobs in Towson came down to the element. On one, packed lint had choked the airflow until a spot on the coil burned through, so we replaced the element and cleaned out the cabinet.",
      ],
    },
    {
      heading: "Thermal fuses and safety cutoffs",
      paragraphs: [
        "A thermal cutoff and a high-limit thermostat cut the power to the heater when it gets too hot, so a blown cutoff leaves the drum turning with no heat. The thermal fuse works differently from brand to brand: on Samsung dryers it is in the heater circuit, but on Whirlpool-built electric dryers it cuts the motor, so a blown fuse stops the dryer from starting at all. Either way, a blown safety part usually means something else, often a blocked vent, made the dryer overheat, and replacing it without fixing the cause means it will blow again.",
        "Never bypass one. On a Whirlpool in Reisterstown, someone had wired around the thermal cutoff in an earlier repair. When the thermostat later failed, nothing stopped the heater, and the element overheated until it burned out. We replaced the bad parts and restored the cutoff.",
      ],
    },
    {
      heading: "Gas dryer not heating: igniter, flame sensor or gas valve",
      paragraphs: [
        "In a gas dryer, an igniter glows to light the burner, a flame sensor watches for the flame and coils on the gas valve open it. If the igniter does not glow, or glows and the burner never lights, one of these parts has usually failed. Gas work is a job for a trained technician.",
      ],
    },
    {
      heading: "Samsung dryer not heating",
      paragraphs: [
        "A Samsung dryer that stops heating often shows an HE or hE code, which means the heater did not reach temperature in time. On Samsung electric dryers the thermal fuse is in the heater circuit, so a blown thermal fuse, a failed heating element or a restricted vent are the usual causes. Many newer Samsung dryers also have a vent sensor that shows a warning when the duct is restricted; if that warning is on, have the vent cleaned before any part is replaced.",
      ],
    },
    {
      heading: "Maytag dryer not heating",
      paragraphs: [
        "A Maytag electric dryer that tumbles without heat usually has a failed heating element, a blown thermal cutoff or a failed cycling thermostat. Maytag has been part of Whirlpool since 2006, and most Maytag dryers share Whirlpool's designs and parts, so the Whirlpool jobs above apply. On these models the thermal fuse sits on the blower housing at the back and cuts the motor, so a blown fuse shows up as a dryer that will not start rather than one with no heat. With the dryer unplugged, each of these parts can be checked for continuity with a meter.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If the breaker is fine, the vent blows strong air and it still will not heat, the heater circuit or gas system needs testing. We find the cause, give you a clear quote before any work, and use genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
  ],
  "washer-not-draining": [
    {
      heading: "Before you start",
      paragraphs: [
        "Unplug the washer. If the last cycle was hot, let the water cool before you open anything. Have towels and a shallow pan or baking dish ready, because whatever water is in the drum will come out through the filter.",
        "A drain error code only tells you the washer saw the problem, not whether the cause is a clog, the hose or the pump; the Samsung and LG codes are covered below.",
      ],
    },
    {
      heading: "1. A clogged drain filter (front-load washers)",
      paragraphs: [
        "Check this first: it is one of the most common causes we see. Most front-load washers have a drain filter behind a small door at the bottom front. Socks, coins, hair ties and clothing tags slip past the door seal and collect there until water cannot get through.",
        "If there is a small drain tube next to the filter, empty the water through it first. Then unscrew the filter slowly, let the water run into the pan and pull out whatever is caught in it.",
        "Some filters cannot be reached from the front. On an LG washer on a pedestal in Cockeysville, we had to take off the front panel and pull the pump and filter housing out to clear the blockage.",
      ],
      tip: "Check the drain filter every few months, and wash socks and small items in a mesh bag.",
    },
    {
      heading: "2. A kinked or clogged drain hose",
      paragraphs: [
        "Pull the washer out carefully and look at the hose behind it. A kink from pushing the washer back against the wall is common. If the hose looks fine, take it off the standpipe and check it for a clog.",
        "If water backs up out of the standpipe while the washer drains, the clog is in the house drain, not the washer.",
      ],
    },
    {
      heading: "3. A weak drain pump",
      paragraphs: [
        "A pump can still run and make its usual sound while moving too little water, which is easy to miss. The washer drains more and more slowly, and the error often appears only with a full tub, so a small test load can drain fine.",
      ],
    },
    {
      heading: "4. A failed drain pump",
      paragraphs: [
        "If you hear nothing when the washer should drain, or only a hum, and the filter and hose are clear, the pump has likely failed. It sits at the base of the washer and is replaced as a unit.",
      ],
    },
    {
      heading: "5. Top-load washers: lid switch or lock",
      paragraphs: [
        "Many top-load washers will not drain or spin unless they sense the lid is closed and locked. If the lid lock light blinks or the washer stops with water in it, the lid switch or lock may be the problem. Most top-loaders do not have a filter you can clean yourself.",
      ],
    },
    {
      heading: "6. Too much detergent",
      paragraphs: [
        "Too much soap, or regular detergent in a high-efficiency washer, makes suds that slow draining and can trigger a suds code (5D or Sud on Samsung, Sud on LG) instead of a drain code. Use HE detergent in the amount on the label, and run a rinse cycle to clear the suds.",
      ],
    },
    {
      heading: "Samsung washer not draining: 5E or 5C",
      paragraphs: [
        "A Samsung washer that shows 5E or 5C is not draining fast enough; older models may show SE or nd for the same fault. The cause is a clogged drain filter, a kinked hose or a weak or failed pump, and the filter is the most common. On a Samsung FlexWash in Parkville, the filter was packed with a sock, lint and clothing tags, and cleaning it was the whole repair. On another Samsung front-loader in Parkville, the pump still ran but was too weak to empty a full tub; a new drain pump fixed it.",
      ],
    },
    {
      heading: "LG washer not draining: OE",
      paragraphs: [
        "An LG washer that shows OE has not drained in time. Clean the drain filter and check the hose first; if OE comes back with both clear, the drain pump is next. On an LG front-load in Owings Mills, the pump had failed, so we opened the cabinet, reached the pump at the base and replaced it.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If the washer still will not drain after you clean the filter and check the hose, or the filter cannot be reached from the front, the pump or its control needs testing. We find the cause, give you a clear quote before any work, and use genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
  ],
  "refrigerator-not-cooling": [
    {
      heading: "Check these first",
      paragraphs: ["Some cooling problems are not repairs at all. Before anything else, go through this list:"],
      list: [
        "Settings: 37°F for the fridge and 0°F for the freezer; a bumped dial is common",
        "The door closes on its own and the gasket seals all the way around",
        "Food is not pushed against the vents at the back or between the sections",
        "The light comes on and you can hear the refrigerator run",
        "If it was just moved or plugged in, give it 24 hours to get down to temperature",
      ],
      tip: "Keep a cheap fridge thermometer on a middle shelf. It tells you the real temperature, which the dial does not.",
    },
    {
      heading: "Freezer cold but fridge not cooling: an airflow problem",
      paragraphs: [
        "In most refrigerators the cold is made in the freezer, and a fan pushes it into the fresh food side. When the freezer is still cold but the fridge warms up, that air is not getting through.",
        "The two usual causes are a failed evaporator fan and a defrost problem that lets ice build up on the evaporator coil until it blocks the fan. Sometimes it is both, and the fan motor is replaced along with the defrost repair. Fan and defrost repairs are usually quick to diagnose and worth doing.",
      ],
      list: [
        "Frost or ice on the back panel inside the freezer",
        "No fan sound when you open the freezer door and press the light switch",
        "Water dripping under the crisper drawers",
      ],
    },
    {
      heading: "Both sections warm, but it is running",
      paragraphs: [
        "If the refrigerator runs but neither side gets cold, look at the condenser. It gets rid of the heat taken out of the cabinet, and it needs a fan and clean coils to do that. If that fan stops or the coils clog, the compressor overheats and shuts itself off, so the refrigerator warms up even though it seems to run.",
        "On many models the coils and fan are behind the kick plate at the bottom or on the back. If the coils are thick with dust or pet hair, cleaning them is the first step. If the fan near the compressor is not spinning while the refrigerator runs, it has likely failed.",
      ],
      tip: "Unplug the refrigerator before cleaning the coils or touching the fan. Use a coil brush and a vacuum, and clean them every 6 to 12 months.",
    },
    {
      heading: "Both warm, and it clicks but does not run",
      paragraphs: [
        "A click every few minutes with the compressor staying silent usually points to the start relay, the compressor itself or the control board. This one needs testing with a meter, so it is time to call.",
      ],
    },
    {
      heading: "Low refrigerant: a sealed-system problem",
      paragraphs: [
        "If the fans run, the coils are clean and it still struggles to stay cold, the sealed system may have lost refrigerant through a leak. This work requires EPA 608 certification.",
        "A built-in Viking French-door in Severna Park was low on refrigerant, so we restored the charge and added a certified leak sealant. On a Sub-Zero in Towson, corrosion had caused a leak in the evaporator, so we replaced it with a genuine Sub-Zero coil.",
      ],
    },
    {
      heading: "Samsung refrigerator not cooling",
      paragraphs: [
        "A Samsung French-door refrigerator with a cold freezer and a warm fresh food side most often has ice on an evaporator coil blocking its fan. Many Samsung French-door models have a separate evaporator and fan for the fresh food side (Samsung calls it Twin Cooling), so the ice forms behind the fresh food rear panel, and a fan that rattles or scrapes there is a typical sign. On a Samsung in Westminster, a full defrost cleared the fan and the cooling came back with no parts replaced. If the ice returns after a defrost, the defrost heater, sensor or control is tested next.",
      ],
    },
    {
      heading: "GE refrigerator not cooling",
      paragraphs: [
        "A GE refrigerator that stops cooling usually has a failed condenser fan motor, a defrost problem or a failed evaporator fan, and less often a refrigerant leak. Our recent GE jobs cover all of these. In Westminster, a failed condenser fan motor had let the compressor overheat; we replaced the motor and cleaned the coil. A GE top-freezer, also in Westminster, needed a defrost repair and a new evaporator fan motor. On the GE Monogram in Towson, refrigerant had leaked out; restoring the charge and adding a certified sealant brought the cooling back. The symptoms overlap, so we test before replacing anything.",
      ],
    },
    {
      heading: "LG refrigerator not cooling",
      paragraphs: [
        "An LG side-by-side with a cold freezer and a warm fresh food side most often has a failed evaporator fan motor. The fan sits behind the freezer's rear panel and blows cold air through a duct into the fresh food side, so when it stops, only the fridge warms up. On an LG side-by-side in Owings Mills, that motor had failed, and a new one brought the cooling back. If both sections are warm on an LG with a linear compressor, the compressor or its control board needs testing with a meter.",
      ],
    },
    {
      heading: "Keep your food safe while you wait",
      paragraphs: [
        "Keep the doors closed as much as you can. Food is safe at 40°F or below. According to USDA guidance, perishable foods such as meat, milk and leftovers that have been above 40°F for more than 2 hours should be thrown out.",
      ],
    },
    {
      heading: "Repair or replace?",
      paragraphs: [
        "Fans, defrost parts and relays are usually worth repairing. Sealed-system work costs more, and on an older refrigerator it can be closer to the price of a new one. We tell you what we find and give you a clear quote before any work, so you can decide. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
  ],
  "dishwasher-not-draining": [
    {
      heading: "First: power off and get the water out",
      paragraphs: [
        "Switch the dishwasher off at the breaker or unplug it before you reach inside. Standing water in the bottom is normal after a failed drain, and it is usually dirty. Bail it out with a cup and soak up the rest with towels. Watch for broken glass in the bottom of the tub.",
        "A small puddle around the filter right after a cycle can be normal on some models. If water covers the bottom of the tub, it did not drain.",
      ],
    },
    {
      heading: "1. A clogged filter",
      paragraphs: [
        "This is the first thing to check and the most common cause. Most newer dishwashers have a filter you clean by hand, at the bottom of the tub under the lower spray arm. It usually twists out.",
        "Rinse it under warm water and scrub it with a soft brush. Food, labels and small bits of glass collect here and slow the drain until it stops.",
      ],
    },
    {
      heading: "2. The garbage disposal",
      paragraphs: [
        "Most dishwashers drain into the garbage disposal. If the disposal is full or clogged, the dishwasher has nowhere to send the water. Run the disposal with cold water, then try a drain cycle.",
        "If the disposal was just installed, check that the knockout plug was removed. New disposals come with a plug inside the dishwasher inlet, and if it is left in, the dishwasher cannot drain at all.",
      ],
    },
    {
      heading: "3. A kinked or clogged drain hose",
      paragraphs: [
        "The drain hose runs from the dishwasher to the disposal or sink drain. Look under the sink for a kink or a sharp bend, especially if something stored under the sink was pushed against it, or if the dishwasher was recently moved.",
        "If your sink has an air gap (a small chrome cap next to the faucet), pull the cover off and clean out any debris. A clogged air gap sends water back into the dishwasher or out onto the counter.",
      ],
    },
    {
      heading: "4. Something stuck in the drain pump",
      paragraphs: [
        "If the filter, disposal and hose are clear, the drain pump is next. A piece of glass, a fruit pit or a bone can block the pump so it hums but does not move water. Many dishwashers show a drain error code when this happens; the Bosch and LG codes are covered below.",
        "On some models the pump can be reached under the filter; on others the dishwasher has to come out. If you are not comfortable taking it apart, this is a good point to call.",
      ],
    },
    {
      heading: "5. A failed drain pump",
      paragraphs: [
        "When the pump is clear but stays silent at the end of the cycle, or hums without draining, the pump motor may have failed. We test it before replacing it, because a control problem can look the same.",
      ],
    },
    {
      heading: "6. The wrong soap",
      paragraphs: [
        "Regular dish soap makes so many suds that the dishwasher cannot drain properly, and it can leak foam out of the door. If someone used it by mistake, scoop out the suds, run a rinse cycle with a little vinegar or plain water, and repeat until the foam is gone.",
      ],
    },
    {
      heading: "Bosch dishwasher not draining: E24 or E25",
      paragraphs: [
        "Bosch dishwashers show E24 when the water cannot drain, most often from a clogged filter or a kinked drain hose, and E25 when the drain pump is blocked or its cover is not seated. The pump cover sits under the filters at the bottom of the tub. With the power off, take out the filters, clean them, and look under the cover for glass or a pit before calling.",
      ],
    },
    {
      heading: "LG dishwasher not draining: OE",
      paragraphs: [
        "An LG dishwasher that shows OE has water left in the tub at the end of a cycle. On most LG models the filter is a two-part assembly: twist out the cylinder filter, lift out the flat mesh filter under it and rinse both. Then check the drain hose and the disposal and run a drain cycle. If OE comes back with all three clear, the drain pump is next, and that is a repair for a technician.",
      ],
    },
    {
      heading: "What not to do",
      paragraphs: [
        "Do not pour chemical drain cleaner into the dishwasher or the disposal. It can damage seals and the pump, and it is dangerous for anyone who works on the drain afterward.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If the filter is clean, the disposal runs, the hose is clear and the dishwasher still leaves water in the bottom, the problem is most likely the pump or its control. We find the cause, give you a clear quote before any work, and use genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
    {
      heading: "How to keep it draining",
      paragraphs: ["A few habits prevent most drain problems:"],
      list: [
        "Scrape food into the trash before loading",
        "Clean the filter once a month, or more often if you rinse dishes lightly",
        "Run the garbage disposal before you start the dishwasher",
      ],
    },
  ],
  "garbage-disposal-not-working": [
    {
      heading: "Before you touch anything: safety first",
      paragraphs: [
        "Turn the disposal off at the wall switch. If it plugs into an outlet under the sink, unplug it; if it is hard-wired, switch off its breaker. A disposal can start the moment a jam clears, so treat it as live until the power is off.",
        "Never put your hand into the disposal, even with the power off. Use a flashlight to look inside and kitchen tongs or pliers to pull things out.",
      ],
      list: [
        "Power off at the switch, then unplugged or the breaker off",
        "Flashlight to look down the drain opening",
        "Tongs or pliers, never fingers",
        "A 1/4-inch hex key (Allen wrench) for jams; many disposals come with one",
      ],
    },
    {
      heading: "Garbage disposal humming but not grinding: it is jammed",
      paragraphs: [
        "A hum with no grinding means the motor is getting power but the grinding plate cannot turn. Something is wedged in it: a fruit pit, a bone, a bottle cap or a piece of glass.",
        "With the power off, look under the sink at the bottom center of the disposal. Most have a hex socket there. Put the hex key in and work it back and forth until it turns a full circle freely. Pull out whatever was jamming it with tongs, press the reset button, restore power and run cold water before you switch it on.",
        "If the plate will not turn at all, corrosion may have seized it. That is what we found on a recent job in Cockeysville: the disposal made noise but no longer ground anything, rust inside had locked the grinding plate, and the fix was a new unit.",
      ],
      tip: "Do not keep switching a jammed disposal on and off. The motor heats up while it hums and can burn out.",
    },
    {
      heading: "No sound at all",
      paragraphs: [
        "When nothing happens at the switch, the disposal is not getting power or its overload protection has tripped. Check these in order:",
      ],
      list: [
        "The red reset button on the bottom of the disposal: press it firmly",
        "The outlet under the sink: if it is a GFCI outlet, reset it",
        "The breaker in your electrical panel",
        "The wall switch itself, which can wear out",
      ],
    },
    {
      heading: "It keeps tripping the reset button",
      paragraphs: [
        "If the disposal runs for a moment and then shuts off again, the motor is overheating. A partial jam is the usual cause, so check the plate with the hex key first. If it turns freely and the disposal still keeps tripping, the motor is failing, and at that point replacing the unit is usually the better value.",
      ],
    },
    {
      heading: "Garbage disposal leaking: top, side or bottom",
      paragraphs: [
        "Where the water comes from tells you whether it can be fixed. Dry everything with a towel, run some water and watch.",
      ],
      list: [
        "Top, where it meets the sink: the sink flange seal; usually repairable",
        "Side, at the dishwasher hose or drain pipe: a loose clamp or worn gasket; usually repairable",
        "Bottom or the body of the disposal: a failed internal seal; the disposal needs replacing",
      ],
      tip: "Rust marks or damp spots on the disposal body are an early warning. Catching them early gives you time to plan a replacement instead of dealing with a leak.",
    },
    {
      heading: "Water drains slowly or backs up",
      paragraphs: [
        "A disposal that runs but drains slowly usually has a clog in the trap or drain line below it, often from grease, rice, pasta or coffee grounds. Run the disposal with plenty of cold water and give it time to clear.",
        "Avoid chemical drain cleaners. They can damage the disposal and are dangerous if they splash back while someone works on the drain.",
      ],
    },
    {
      heading: "Loud grinding or rattling",
      paragraphs: [
        "A metal-on-metal sound usually means something hard is inside: a spoon, a coin or a screw. Turn the power off and remove it with tongs. If the noise continues with nothing inside, the disposal may be loose on its mount or have broken internal parts.",
      ],
    },
    {
      heading: "Repair or replace?",
      paragraphs: [
        "Jams, tripped resets and leaks at the connections are usually quick fixes. A seized grinding plate, a motor that keeps overheating or a leak from the disposal body usually means a new unit. We tell you which one it is before any work, and we work on every disposal brand.",
        "Our service call and diagnostic fee is credited toward the repair if you go ahead with it.",
      ],
    },
    {
      heading: "What to keep out of the disposal",
      paragraphs: ["Most disposal calls start with one of these going down the drain:"],
      list: [
        "Grease, oil and fat, which harden in the pipes",
        "Fibrous scraps like celery, corn husks and onion skins",
        "Potato peels, rice and pasta, which turn into paste",
        "Coffee grounds and eggshells, which build up in the trap",
        "Bones, fruit pits and anything that is not food",
      ],
    },
  ],
  "fridge-running-constantly": [
    {
      heading: "First: how much running is normal?",
      paragraphs: [
        "Running for long stretches can be normal. The compressor cycles on and off through the day, and runs longer in a warm kitchen or after the door has been open. Many newer refrigerators use variable-speed (inverter) compressors that are designed to run for long stretches at low speed, so a quiet hum most of the day can be normal.",
        "What is not normal is a refrigerator that runs nonstop and still does not stay cold, runs much longer than it used to, or feels warm inside. Those point to one of the causes below.",
      ],
    },
    {
      heading: "1. Dirty condenser coils",
      paragraphs: [
        "Condenser coils release heat from inside the refrigerator. When they are covered in dust and pet hair, the compressor has to run longer to keep the cabinet cold.",
        "Clean the coils every 6 to 12 months with a coil brush and vacuum. On most models they sit behind the kick plate at the bottom or on the back of the unit.",
      ],
    },
    {
      heading: "2. Worn door gaskets",
      paragraphs: [
        "A torn or loose gasket lets warm air into the cabinet. Close the door on a dollar bill: if it slides out easily, the seal is not holding.",
      ],
      tip: "Clean gaskets with warm soapy water. If they are cracked or flattened, a replacement usually costs far less than the extra energy used.",
    },
    {
      heading: "3. Thermostat set too low",
      paragraphs: [
        "The recommended settings are 37°F for the fresh food section and 0°F for the freezer. Colder settings make the compressor run almost continuously.",
      ],
    },
    {
      heading: "4. Faulty defrost system",
      paragraphs: [
        "When the defrost heater, timer or thermostat fails, frost builds up on the evaporator coils and blocks airflow. The fridge keeps running but struggles to cool.",
      ],
      list: [
        "Frost visible on the back wall of the freezer",
        "Fresh food section warmer than usual",
        "Water dripping under the crisper drawers",
      ],
    },
    {
      heading: "5. Failing evaporator or condenser fan",
      paragraphs: [
        "These fans move air across the coils. A noisy, slow or stopped fan reduces cooling efficiency and keeps the compressor on. Fan motors are among the most common refrigerator repairs.",
      ],
    },
    {
      heading: "6. Low refrigerant",
      paragraphs: [
        "If the coils are clean, the fans run and it still runs nonstop, the sealed system may have lost refrigerant through a leak. The refrigerator keeps running because it never reaches its set temperature. A GE Monogram built-in in Towson that was struggling to stay cold was low on refrigerant; restoring the charge and adding a certified leak sealant brought the cooling back. Sealed-system work requires EPA 608 certification.",
      ],
    },
    {
      heading: "Other things that make it run more",
      list: [
        "A hot kitchen, or a refrigerator in a garage during summer",
        "Too little space around the refrigerator for air to move",
        "The door opened often, or left ajar",
        "A large load of warm groceries or leftovers put in at once",
        "An empty refrigerator; food helps it hold the cold",
      ],
      paragraphs: ["Before calling for a repair, rule these out:"],
    },
    {
      heading: "When to call a professional",
      paragraphs: [
        "If you have cleaned the coils and checked the gaskets and the refrigerator still runs non-stop, the issue is likely electrical or in the sealed system. We find the cause and give you a clear quote before any work.",
      ],
    },
  ],
};

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** True when the post has a written article (all posts since 2026-12-13; kept as a guard for new entries). */
export const isWrittenPost = (slug: string) => slug in CUSTOM_BODIES;

/** Written posts about one appliance (service-page guide cards). */
export const getWrittenPosts = (applianceSlug: string) =>
  BLOG_POSTS.filter((post) => post.appliance?.slug === applianceSlug && isWrittenPost(post.slug));

export function getPostBody(post: BlogPost): BlogSection[] {
  return CUSTOM_BODIES[post.slug] ?? [];
}

/** Appliances whose guides lead into each other: a dishwasher drains through the disposal, ice makers sit in fridges. */
const APPLIANCE_GROUPS = [
  ["washer", "dryer"],
  ["refrigerator", "icemaker"],
  ["oven", "range", "cooktop"],
  ["dishwasher", "disposal"],
];
const groupOf = (slug?: string) => APPLIANCE_GROUPS.find((group) => slug && group.includes(slug));

const RELATED_COUNT = 3;

/**
 * Three related posts for every post, worked out once: same appliance first, then the related appliance, then the
 * posts that have been linked least so far (ties go to the next posts in the list). Filling the last slots this way
 * spreads related links over every guide instead of sending them all to the first few (2026-12-24).
 */
const RELATED_POSTS = (() => {
  const inbound = new Map(BLOG_POSTS.map((p) => [p.slug, 0]));
  const related = new Map<string, BlogPost[]>();
  BLOG_POSTS.forEach((post, at) => {
    const others = [...BLOG_POSTS.slice(at + 1), ...BLOG_POSTS.slice(0, at)];
    const group = groupOf(post.appliance?.slug);
    const sameAppliance = (p: BlogPost) => !!post.appliance && p.appliance?.slug === post.appliance.slug;
    const sameGroup = (p: BlogPost) => !!group && !!p.appliance && group.includes(p.appliance.slug);
    const leastLinked = [...others].sort((a, b) => (inbound.get(a.slug) ?? 0) - (inbound.get(b.slug) ?? 0));
    const ranked = [...others.filter(sameAppliance), ...others.filter(sameGroup), ...leastLinked];
    const picks = ranked.filter((p, i) => ranked.indexOf(p) === i).slice(0, RELATED_COUNT);
    picks.forEach((p) => inbound.set(p.slug, (inbound.get(p.slug) ?? 0) + 1));
    related.set(post.slug, picks);
  });
  return related;
})();

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return RELATED_POSTS.get(post.slug) ?? BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, RELATED_COUNT);
}
