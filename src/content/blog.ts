import type { BlogPost, BlogSection } from "@/types";
import { BYLINE } from "./team";

// Every post is a written article (SEO plan, stage 5). The design's template posts were rewritten or removed
// (2026-12-13); removed URLs redirect in next.config.ts.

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
    date: "Dec 13, 2026",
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
    date: "Dec 13, 2026",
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
    date: "Dec 13, 2026",
    readTime: "7 min read",
    cover: "/images/jobs/samsung-refrigerator-evaporator-ice/1.webp",
    coverAlt: "Ice built up on a refrigerator evaporator coil in Westminster",
    author: BYLINE,
  },
  {
    slug: "fridge-running-constantly",
    seoTitle: "Refrigerator Running Constantly? 5 Common Causes",
    title: "Why Is My Refrigerator Running Constantly? 5 Common Causes & Solutions",
    excerpt:
      "Learn how dirty condenser coils, worn door gaskets, and faulty thermostats affect cooling efficiency and what you can safely check yourself.",
    category: "Troubleshooting",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Mar 04, 2026",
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
    date: "Dec 13, 2026",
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
      "Failure to clean is the leading factor in home dryer fires. The warning signs, a simple schedule, and the lint we pull out of dryer cabinets.",
    category: "Maintenance",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Dec 13, 2026",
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
    date: "Dec 13, 2026",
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
    date: "Dec 13, 2026",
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
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Dec 13, 2026",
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
    date: "Dec 13, 2026",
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
    date: "Dec 13, 2026",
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
        "A burning smell while it runs",
        "The flap on the outside vent hood barely opens when the dryer is on",
        "Lint collecting around the outside vent or behind the dryer",
      ],
      paragraphs: ["If you notice any of these, clean the vent before the next load:"],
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
        "A dryer that needs two cycles is usually short of airflow, not heat. Lint in the vent duct or inside the cabinet slows the air, so the moisture in the drum has nowhere to go. Clean the lint screen and the vent first. If it still takes two cycles with strong airflow at the outside hood, the dryer itself needs checking: on a Whirlpool in Towson that ran but would not dry, the heating element had burned out under lint packed inside the cabinet.",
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
        "Wear parts that fail on their own are usually good repairs: heating elements, fans, belts, pumps, igniters, sensors and valves. Many of our recent jobs were exactly this: a dryer element in Towson, a washer belt in Pikesville, a hidden oven element in Pikesville, a condenser fan in Westminster.",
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
        "A washer that shakes hard or walks across the floor is usually off balance, and it often stops spinning to protect itself. Spread the load evenly, then check that the washer sits level with all four feet on the floor and the lock nuts tight. On a new front-loader, make sure the shipping bolts were taken out of the back. If it still shakes with a balanced load, the suspension springs or shock absorbers on a front-loader, or the suspension rods on a top-loader, are likely worn.",
      ],
    },
    {
      heading: "Front-load vs top-load washers",
      paragraphs: [
        "Front-load washers spin faster and are more sensitive to balance, so a single towel or a pair of jeans can make them stop and retry the spin several times. They also rely on the door lock: if it does not lock, there is no spin. Many have a drain filter at the bottom front that has to be clear before the spin starts.",
        "Top-load washers often have a lid switch or lid lock instead, and older models may use a motor coupling or transmission that can wear. Newer high-efficiency top-loaders without an agitator also check balance carefully and may spin slowly with bulky items.",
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
        "When air cannot move, the dryer overheats, a safety fuse blows and the heat stops. Lint that gets past the screen also builds up inside the cabinet, around the blower and under the drum. On two dryers in Severna Park, one of them an LG gas model, we vacuumed heavy lint out of the cabinet; on the gas dryer it had collected around the burner.",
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
        "These parts cut the power to the heater when it gets too hot. A blown fuse usually means something else, often a blocked vent, made the dryer overheat. Replacing the fuse without fixing the cause means it will blow again.",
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
        "Samsung electric dryers that stop heating usually have the same causes as other brands: a blown thermal fuse, a failed heating element or a restricted vent. We check airflow first, because a vent problem will make the new part fail too.",
      ],
    },
    {
      heading: "Maytag dryer not heating",
      paragraphs: [
        "Maytag has been part of Whirlpool since 2006, and most Maytag dryers are built on the same designs as Whirlpool's. They use the same kind of heating element, thermal fuse and thermostats, so the Whirlpool repairs above apply: check the vent and the lint inside the cabinet, then test the fuse, the thermostats and the element. Never bypass a blown fuse to get the heat back.",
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
      ],
    },
    {
      heading: "1. A clogged drain filter (front-load washers)",
      paragraphs: [
        "This is the most common cause we see. Most front-load washers have a drain filter behind a small door at the bottom front. Socks, coins, hair ties and clothing tags slip past the door seal and collect there until water cannot get through.",
        "If there is a small drain tube next to the filter, empty the water through it first. Then unscrew the filter slowly, let the water run into the pan and pull out whatever is caught in it. On a Samsung FlexWash in Parkville, the filter was packed with a sock, lint and a handful of clothing tags. Cleaning it was the whole repair.",
        "Some filters cannot be reached from the front. On an LG washer on a pedestal in Cockeysville, we had to take off the front panel and pull the pump and filter housing out to clear the blockage.",
      ],
      tip: "Check the drain filter every few months, and wash socks and small items in a mesh bag.",
    },
    {
      heading: "2. A drain error code",
      paragraphs: [
        "Many washers stop and show a code when water does not drain in time: 5E or 5C on Samsung, OE on LG. The code tells you the washer saw the problem; it does not say whether the cause is a clog, the hose or the pump. Check the filter and hose first.",
      ],
    },
    {
      heading: "3. A kinked or clogged drain hose",
      paragraphs: [
        "Pull the washer out carefully and look at the hose behind it. A kink from pushing the washer back against the wall is common. If the hose looks fine, take it off the standpipe and check it for a clog.",
        "If water backs up out of the standpipe while the washer drains, the clog is in the house drain, not the washer.",
      ],
    },
    {
      heading: "4. A weak drain pump",
      paragraphs: [
        "A pump can still run and make its usual sound while moving too little water. That is easy to miss. On a Samsung front-load in Parkville, the washer drained slowly for a while and then showed a 5E error. The pump was running, but it could not keep up with a full tub, so we replaced it.",
      ],
    },
    {
      heading: "5. A failed drain pump",
      paragraphs: [
        "If the filter and hose are clear and you hear nothing when the washer should drain, or only a hum, the pump has likely failed. On an LG front-load in Owings Mills, we opened the cabinet, reached the pump at the base and replaced it.",
      ],
    },
    {
      heading: "6. Top-load washers: lid switch or lock",
      paragraphs: [
        "Many top-load washers will not drain or spin unless they sense the lid is closed and locked. If the lid lock light blinks or the washer stops with water in it, the lid switch or lock may be the problem. Most top-loaders do not have a filter you can clean yourself.",
      ],
    },
    {
      heading: "7. Too much detergent",
      paragraphs: [
        "Too much soap, or regular detergent in a high-efficiency washer, makes suds that slow draining and can trigger an error. Use HE detergent in the amount on the label, and run a rinse cycle to clear the suds.",
      ],
    },
    {
      heading: "Samsung washer not draining: 5E or 5C",
      paragraphs: [
        "Samsung front-loaders show 5E or 5C when water drains too slowly. Check the drain filter first. Two of our Samsung jobs in Parkville covered both common causes: on a FlexWash, the filter was full of socks, tags and small items, and clearing it was the whole repair; on another front-loader, the pump still ran but moved too little water, and the 5E appeared only with a full tub. A new drain pump fixed that one.",
      ],
    },
    {
      heading: "LG washer not draining: OE",
      paragraphs: [
        "LG washers show OE for a drain problem. On most LG front-loaders the drain filter sits behind a small door at the lower front, but on pedestal models it can be hard to reach; on one in Cockeysville we removed the front panel to clear it. When the filter and hose are clear and the OE comes back, the pump is next: on an LG in Owings Mills, the drain pump had failed, and a new one fixed it.",
      ],
    },
    {
      heading: "When to call us",
      paragraphs: [
        "If the filter and hose are clear and the washer still will not drain, or the filter cannot be reached from the front, the pump or its control needs testing. We find the cause, give you a clear quote before any work, and use genuine OEM parts. The diagnostic fee is credited toward the repair if you go ahead with it.",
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
        "The two usual causes are a failed evaporator fan and a defrost problem that lets ice build up on the evaporator coil until it blocks the fan. We see both often. On an LG side-by-side in Owings Mills, the evaporator fan motor had failed. On a Samsung French-door in Westminster, ice had blocked the fan; a full defrost restored the airflow. A GE top-freezer, also in Westminster, needed both a defrost repair and a new fan motor.",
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
        "If the refrigerator runs but neither side gets cold, look at the condenser. It gets rid of the heat taken out of the cabinet, and it needs a fan and clean coils to do that. On a GE refrigerator in Westminster, the condenser fan motor had failed, so we replaced it and cleaned the coil.",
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
        "Three of our recent jobs were exactly this. A GE Monogram built-in in Towson and a Viking French-door in Severna Park were low on refrigerant; we restored the charge and added a certified leak sealant. On a Sub-Zero in Towson, corrosion had caused a leak in the evaporator, so we replaced it with a genuine Sub-Zero coil.",
      ],
    },
    {
      heading: "Samsung refrigerator not cooling",
      paragraphs: [
        "On some Samsung French-door models, frost can build up near the top of the evaporator coil until it blocks the evaporator fan. The freezer stays cold while the fresh food side warms up. On a Samsung in Westminster, we fully defrosted the evaporator and cleared the ice from the fan, and cooling came back with no parts replaced. If the ice returns, the defrost parts are tested next.",
      ],
    },
    {
      heading: "GE refrigerator not cooling",
      paragraphs: [
        "Three recent GE jobs each came down to a different part. On a GE in Westminster, the condenser fan motor had failed, so the compressor overheated and shut off; we replaced the motor and cleaned the coil. On a GE top-freezer, also in Westminster, a defrost failure had frosted over the evaporator; we repaired the defrost and replaced the evaporator fan motor. The GE Monogram in Towson was low on refrigerant. The symptoms overlap, so the part is found by testing.",
      ],
    },
    {
      heading: "LG refrigerator not cooling",
      paragraphs: [
        "On an LG side-by-side in Owings Mills that stopped cooling, the evaporator fan motor had failed, so cold air never moved from the evaporator into the fresh food side, even though the compressor kept running. We replaced the fan motor behind the freezer's rear panel. A silent fan when you open the freezer door and press the light switch is the sign to look for.",
      ],
    },
    {
      heading: "Whirlpool and Frigidaire refrigerators not cooling",
      paragraphs: [
        "Whirlpool and Frigidaire refrigerators fail in the same places as other brands: the evaporator fan, the defrost system, the condenser fan and the start relay. Go through the checks at the top of this guide first. If the freezer is cold and the fridge is warm, start with airflow and defrost; if both are warm, start with the condenser.",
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
      tip: "Clean the filter once a month, or more often if you rinse dishes lightly before loading.",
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
        "If the filter, disposal and hose are clear, the drain pump is next. A piece of glass, a fruit pit or a bone can block the pump so it hums but does not move water. Many dishwashers show a drain error code when this happens, for example E24 or E25 on Bosch.",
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
        "LG dishwashers show OE when water is left in the tub at the end of a cycle. Clean the filter, check the drain hose and the disposal, then run a drain cycle. If OE comes back with all three clear, the drain pump is next. A dishwasher that drains but leaves dishes dirty is a different problem: on an LG in Westminster, the circulation pump that feeds the spray arms had failed.",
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
        "Clean the filter once a month",
        "Run the garbage disposal before you start the dishwasher",
        "Use only dishwasher detergent, never dish soap",
        "Keep things under the sink away from the drain hose",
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
        "A refrigerator does not run all the time, but it does run more than most people expect: the compressor cycles on and off through the day, and runs longer in a warm kitchen or after the door has been open. Many newer refrigerators use variable-speed (inverter) compressors that are designed to run for long stretches at low speed, so a quiet hum most of the day can be normal.",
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
        "These fans move air across the coils. A noisy, slow or stopped fan reduces cooling efficiency and keeps the compressor on. Fan motors are a common, affordable repair.",
        "On a GE refrigerator in Westminster, the condenser fan motor had failed, so the compressor overheated and kept shutting off. A new fan motor and a coil cleaning brought it back to temperature.",
      ],
    },
    {
      heading: "6. Low refrigerant",
      paragraphs: [
        "If the coils are clean, the fans run and it still runs nonstop, the sealed system may have lost refrigerant through a leak. The refrigerator keeps running because it never reaches its set temperature. On a GE Monogram built-in in Towson, that was the cause, and restoring the charge fixed it. Sealed-system work requires EPA 608 certification.",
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
        "If you have cleaned the coils and checked the gaskets and the refrigerator still runs non-stop, the issue is likely electrical or in the sealed system. We are EPA 608 certified for sealed-system work and can diagnose the cause and give you a clear quote.",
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
  BLOG_POSTS.filter((post) => post.appliance.slug === applianceSlug && isWrittenPost(post.slug));

export function getPostBody(post: BlogPost): BlogSection[] {
  return CUSTOM_BODIES[post.slug] ?? [];
}

/** Same appliance first, then same category, then newest — three posts (design rule). */
export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const ranked = [
    ...others.filter((p) => p.appliance.slug === post.appliance.slug),
    ...others.filter((p) => p.appliance.slug !== post.appliance.slug && p.category === post.category),
    ...others,
  ];
  return ranked.filter((p, i) => ranked.indexOf(p) === i).slice(0, count);
}
