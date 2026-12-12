import type { BlogPost, BlogSection } from "@/types";
import { BYLINE } from "./team";

// Content from the Blog design export (14 posts). Only "fridge-running-constantly" has a full custom article in the
// design; the others use the design's generic three-part template until real articles are written (BACKLOG).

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
    slug: "seasonal-maintenance-checklist",
    title: "Seasonal Appliance Maintenance Checklist for Baltimore Homeowners",
    excerpt:
      "Prevent costly emergency breakdowns with this seasonal checklist covering your washer, dryer, refrigerator, and range.",
    category: "Maintenance",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Feb 18, 2026",
    readTime: "5 min read",
    cover: "/images/blog/seasonal-maintenance-checklist.jpg",
    coverAlt: "Working through an appliance maintenance checklist",
    author: BYLINE,
  },
  {
    slug: "extend-appliance-lifespan",
    title: "10 Pro Tips to Extend the Lifespan of Your Kitchen & Laundry Appliances",
    excerpt:
      "Simple daily and monthly habits that keep your dishwasher sparkling, prevent washer odors, and save hundreds in repair bills.",
    category: "Homeowner Tips",
    appliance: { slug: "dishwasher", name: "Dishwasher" },
    date: "Feb 02, 2026",
    readTime: "6 min read",
    cover: "/images/blog/extend-appliance-lifespan.jpg",
    coverAlt: "Dishwasher loaded with clean dishes",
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
    slug: "dryer-vent-cleaning",
    title: "How Often Should You Clean Your Dryer Vent?",
    excerpt:
      "Lint build-up is the leading cause of dryer fires. Learn the warning signs and a simple cleaning schedule for your home.",
    category: "Maintenance",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Jan 09, 2026",
    readTime: "3 min read",
    cover: "/images/blog/dryer-vent-cleaning.jpg",
    coverAlt: "Washer and dryer pair in a laundry room",
    author: BYLINE,
  },
  {
    slug: "oven-uneven-heat",
    title: "Oven Heating Unevenly? What It Means and How to Fix It",
    excerpt:
      "Burnt edges and raw centers usually point to a failing bake element, a faulty sensor or a door that no longer seals.",
    category: "Troubleshooting",
    appliance: { slug: "oven", name: "Oven" },
    date: "Dec 15, 2025",
    readTime: "5 min read",
    cover: "/images/blog/oven-uneven-heat.jpg",
    coverAlt: "Modern kitchen with a built-in wall oven",
    author: BYLINE,
  },
  {
    slug: "lower-fridge-energy-bill",
    title: "Lower Your Refrigerator’s Energy Use by Up to 20%",
    excerpt:
      "Temperature settings, coil cleaning and smart loading habits that cut running costs without buying a new fridge.",
    category: "Homeowner Tips",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Dec 02, 2025",
    readTime: "4 min read",
    cover: "/images/blog/lower-fridge-energy-bill.jpg",
    coverAlt: "Well-organized refrigerator cooling properly",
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
    slug: "repair-or-replace",
    title: "Repair or Replace? How to Decide on an Older Appliance",
    excerpt: "Our 50% rule, typical lifespans by appliance type and the repairs that are almost always worth it.",
    category: "Homeowner Tips",
    appliance: { slug: "washer", name: "Washer" },
    date: "Nov 05, 2025",
    readTime: "6 min read",
    cover: "/images/blog/repair-or-replace.jpg",
    coverAlt: "Vintage kitchen with an old-fashioned icebox",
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
    slug: "cooktop-glass-care",
    title: "Caring for Glass and Induction Cooktops",
    excerpt: "Cleaners to avoid, how to remove burnt-on residue and when a crack means the surface must be replaced.",
    category: "Homeowner Tips",
    appliance: { slug: "cooktop", name: "Cooktop & Stove" },
    date: "Oct 08, 2025",
    readTime: "4 min read",
    cover: "/images/blog/cooktop-glass-care.jpg",
    coverAlt: "Bright kitchen with a glass cooktop and stainless appliances",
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
  {
    slug: "efficient-laundry-habits",
    title: "Energy-Efficient Laundry Habits That Protect Your Machines",
    excerpt:
      "Cold washes, correct load sizes and moisture-sensor drying save energy and reduce wear on belts and bearings.",
    category: "Maintenance",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Sep 10, 2025",
    readTime: "5 min read",
    cover: "/images/blog/efficient-laundry-habits.jpg",
    coverAlt: "Front-load washer with a pile of laundry",
    author: BYLINE,
  },
];

const CUSTOM_BODIES: Record<string, BlogSection[]> = {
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
      heading: "Gas dryers: igniter, flame sensor or gas valve",
      paragraphs: [
        "In a gas dryer, an igniter glows to light the burner, a flame sensor watches for the flame and coils on the gas valve open it. If the igniter does not glow, or glows and the burner never lights, one of these parts has usually failed. Gas work is a job for a trained technician.",
      ],
    },
    {
      heading: "Samsung dryers",
      paragraphs: [
        "Samsung electric dryers that stop heating usually have the same causes as other brands: a blown thermal fuse, a failed heating element or a restricted vent. We check airflow first, because a vent problem will make the new part fail too.",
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
      heading: "Freezer cold, fridge warm: an airflow problem",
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
      heading: "Humming but not grinding: it is jammed",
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
      heading: "Leaking under the sink",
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
      ],
    },
    {
      heading: "When to call a professional",
      paragraphs: [
        "If you have cleaned the coils and checked the gaskets and the refrigerator still runs non-stop, the issue is likely electrical or in the sealed system. We are EPA 608 certified for sealed-system work and can diagnose the cause and give you a clear quote.",
      ],
    },
  ],
};

/** Design template used for posts that do not have a written article yet. */
function genericBody(post: BlogPost): BlogSection[] {
  const appliance = post.appliance.name.toLowerCase();
  return [
    {
      heading: "What causes this problem",
      paragraphs: [
        `Most ${appliance} issues we see in Baltimore County homes come down to a small number of worn or dirty components. Knowing which ones to check first saves time and helps you describe the symptoms clearly if you book a repair.`,
      ],
      list: [
        "Worn seals, belts or gaskets after years of daily use",
        "Dirt, lint or debris restricting airflow or drainage",
        "A failing sensor, switch or control board",
        "Incorrect installation or leveling",
      ],
    },
    {
      heading: "What you can safely check yourself",
      paragraphs: [
        "Always unplug the appliance or switch off the breaker before inspecting it. Check the power supply, clean any accessible filters, and look for visible damage or blockages. Consult your owner’s manual for model-specific steps.",
      ],
      tip: "Write down any error codes and the model number from the rating plate. It helps us bring the right parts on the first visit.",
    },
    {
      heading: "When to call a professional",
      paragraphs: [
        "If the problem continues after basic checks, or involves gas lines, refrigerant or internal electrical parts, it is time to call a qualified professional. Attempting these repairs without training can be unsafe and may void your warranty.",
      ],
    },
  ];
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/**
 * True when the post has a written article. The rest still use the design template: they stay visible but are
 * `noindex` and left out of the sitemap until they are rewritten (SEO plan, 2026-12-12).
 */
export const isWrittenPost = (slug: string) => slug in CUSTOM_BODIES;

/** Written posts about one appliance (service-page guide cards). */
export const getWrittenPosts = (applianceSlug: string) =>
  BLOG_POSTS.filter((post) => post.appliance.slug === applianceSlug && isWrittenPost(post.slug));

export function getPostBody(post: BlogPost): BlogSection[] {
  return CUSTOM_BODIES[post.slug] ?? genericBody(post);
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
