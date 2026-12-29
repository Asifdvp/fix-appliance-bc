import type { Brand, BrandProfile } from "@/types";
import { JOB_LOG } from "./jobs";

/**
 * Manufacturer marks — never recolour (design system: assets/Brands). The six PNGs came with the design; the nine
 * WebPs are the same grey set from the Margus Appliance project (2026-12-13). InSinkErator has no mark yet.
 * Order = brand strip order: everyday brands first, then built-in.
 */
export const BRANDS: Brand[] = [
  { name: "Samsung", logo: "/images/brands/samsung.webp", width: 119, height: 40, displayHeight: 24 },
  { name: "LG", logo: "/images/brands/lg.webp", width: 88, height: 42, displayHeight: 26 },
  { name: "Whirlpool", logo: "/images/brands/whirlpool.png", width: 121, height: 40, displayHeight: 26 },
  { name: "GE", logo: "/images/brands/ge.png", width: 44, height: 42, displayHeight: 28 },
  { name: "Maytag", logo: "/images/brands/maytag.webp", width: 189, height: 34, displayHeight: 20 },
  { name: "Bosch", logo: "/images/brands/bosch.png", width: 152, height: 34, displayHeight: 22 },
  { name: "KitchenAid", logo: "/images/brands/kitchenaid.webp", width: 318, height: 32, displayHeight: 16 },
  { name: "Frigidaire", logo: "/images/brands/frigidaire.webp", width: 231, height: 27, displayHeight: 15 },
  { name: "Electrolux", logo: "/images/brands/electrolux.png", width: 175, height: 40, displayHeight: 22 },
  { name: "Kenmore", logo: "/images/brands/kenmore.webp", width: 194, height: 40, displayHeight: 22 },
  { name: "Amana", logo: "/images/brands/amana.png", width: 165, height: 21, displayHeight: 16 },
  { name: "Sub-Zero", logo: "/images/brands/sub-zero.png", width: 188, height: 40, displayHeight: 20 },
  { name: "Wolf", logo: "/images/brands/wolf.webp", width: 131, height: 38, displayHeight: 22 },
  { name: "Thermador", logo: "/images/brands/thermador.webp", width: 243, height: 36, displayHeight: 18 },
  { name: "Viking", logo: "/images/brands/viking.webp", width: 127, height: 40, displayHeight: 26 },
];

const logo = (name: string) => BRANDS.find((b) => b.name === name);

type ProfileInput = Omit<BrandProfile, "logo">;

const PROFILES: ProfileInput[] = [
  {
    slug: "sub-zero",
    headline: "Sub-Zero Refrigerator & Wolf Repair in Baltimore County",
    // Wolf merged in (2026-12-13): same company, searched together; /brands/wolf redirects here.
    name: "Sub-Zero & Wolf",
    tier: "built-in",
    products: "Refrigerators · Ice makers · Wine storage · Ranges · Wall ovens · Cooktops",
    appliances: ["refrigerator", "icemaker", "range", "oven", "cooktop"],
    applianceBrand: { refrigerator: "Sub-Zero", icemaker: "Sub-Zero", range: "Wolf", oven: "Wolf", cooktop: "Wolf" },
    lead: "Sub-Zero refrigeration and Wolf cooking, serviced in your kitchen. Built-in units stay in the cabinetry while we work.",
    about:
      "Sub-Zero and Wolf come from the same family-owned company in Wisconsin, and many kitchens have both. Refrigerant work on a Sub-Zero sealed system is done by an EPA 608 certified technician. On a recent Sub-Zero job in Towson, corrosion had caused a refrigerant leak, and we replaced the evaporator with a genuine Sub-Zero coil.",
    issues: [
      {
        title: "Sub-Zero not cooling",
        text: "Dust on the condenser, a failing fan or a refrigerant leak. We check the simple causes first and test the sealed system only when they are ruled out.",
      },
      {
        title: "Sub-Zero ice maker not making ice",
        text: "Usually a water inlet valve, a frozen fill line or the ice maker itself. We find which one before replacing anything.",
      },
      {
        title: "Wolf burner clicking or not lighting",
        text: "Moisture or food on an igniter, a worn igniter or a spark module that keeps sparking. Cleaning sometimes fixes it; otherwise we replace the faulty part.",
      },
      {
        title: "Wolf oven not heating evenly",
        text: "A weak igniter on gas ovens, a failed element on electric and dual-fuel models, or a convection fan that has stopped.",
      },
    ],
    description:
      "Sub-Zero and Wolf repair in Baltimore County: built-in refrigerators, ice makers, ranges, wall ovens and cooktops, serviced in place with genuine OEM parts.",
  },
  {
    slug: "thermador",
    name: "Thermador",
    tier: "built-in",
    products: "Ranges · Wall ovens · Cooktops · Refrigerators",
    appliances: ["range", "oven", "cooktop", "refrigerator", "dishwasher"],
    lead: "From Star burners to wall ovens and column refrigerators, we repair Thermador appliances in your kitchen.",
    about:
      "Most Thermador appliances are built in, and their parts are specific to the model, so we read the model and serial number first and order the exact part.",
    issues: [
      {
        title: "Star burner clicking nonstop",
        text: "Often moisture or a spill around the igniter after cleaning. If it keeps clicking once dry, the igniter or the burner switch is worn.",
      },
      {
        title: "Oven slow to heat or not heating",
        text: "On gas ovens a weak igniter can keep the gas valve from opening; on electric ovens a bake or broil element has usually failed.",
      },
      {
        title: "Column refrigerator getting warm",
        text: "We check airflow, fans and the defrost system before looking at the sealed system.",
      },
    ],
    more: [
      "Thermador has been part of BSH, the company behind Bosch, since 1998. Its dishwashers share much of their design with Bosch, error codes included, while ranges, ovens and cooktops use parts made for Thermador alone. The Star burner is shaped like a five-point star to spread the flame further around the pan; when one burns unevenly, a cap sitting crooked or blocked ports are the usual reason.",
    ],
    description:
      "Thermador repair in Baltimore County: Star burner ranges, wall ovens, cooktops and refrigerators. The exact part for your model confirmed first, OEM parts.",
  },
  {
    slug: "bosch",
    focus: "Dishwasher",
    name: "Bosch",
    tier: "built-in",
    products: "Dishwashers · Ranges · Cooktops · Washers",
    appliances: ["dishwasher", "range", "cooktop", "washer"],
    lead: "We repair Bosch dishwashers, ranges, cooktops and washers: leaks, drain faults, drying problems and error codes.",
    about:
      "Bosch dishwashers run quietly and most of them dry by condensation instead of a heating element, so plastic items can come out damp even when nothing is wrong. When a Bosch shows an error code, the code tells us where to start looking.",
    issues: [
      {
        title: "E24 or E25, water left in the tub",
        text: "A blocked filter, a kinked drain hose or debris in the drain pump. Most of these are cleared without new parts.",
        service: "dishwasher",
      },
      {
        title: "Dishes not drying",
        text: "Low rinse aid is the most common cause on condensation-dry models. If that is not it, we check the heater and the drying system.",
      },
      {
        title: "E15, dishwasher will not start",
        text: "Water has reached the base pan under the tub, and the leak sensor has shut the dishwasher down. We find where the water came from, often a hose, the pump or a door seal, and dry the base before resetting it.",
      },
    ],
    more: [
      "Bosch dishwasher model numbers start with SH, followed by letters and digits for the series and finish. The full number is on the rating label on the inside edge of the door; a photo of that label with your booking lets us check the part before the visit.",
    ],
    description:
      "Bosch repair in Baltimore County: dishwasher E15, E24 and E25 errors, leaks, drying problems, plus Bosch ranges, cooktops and washers. Clear quote first.",
  },
  {
    slug: "viking",
    name: "Viking",
    tier: "built-in",
    products: "Ranges · Refrigerators · Dishwashers",
    appliances: ["range", "refrigerator", "dishwasher"],
    lead: "Viking ranges, refrigerators and dishwashers diagnosed and repaired in your kitchen.",
    about:
      "Viking is known for professional-style ranges, and it also makes refrigerators and dishwashers. On a recent job in Severna Park, a Viking French-door refrigerator had stopped cooling because it was low on refrigerant; we restored the charge and cooling came back.",
    issues: [
      {
        title: "Range burners not lighting",
        text: "A dirty or cracked igniter, wet burner parts or a spark module fault.",
      },
      {
        title: "Gas oven not heating",
        text: "A weak hot-surface igniter is a common cause: it glows, but not hot enough to open the gas valve.",
      },
      {
        title: "Refrigerator not cooling",
        text: "We check fans, the condenser and the defrost system, and test the sealed system for a refrigerant problem.",
      },
    ],
    more: [
      "Viking refrigerators and dishwashers are usually built in, so replacing them would mean changing the kitchen around them. Repairing in place is almost always the better value, including sealed-system work on refrigerators, which we handle under our EPA 608 certification.",
    ],
    description:
      "Viking repair in Baltimore County: ranges that will not light, ovens that will not heat, refrigerators that stop cooling. Real local jobs, clear quote first.",
  },
  {
    slug: "whirlpool",
    focus: "Refrigerator",
    name: "Whirlpool",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Dishwashers",
    appliances: ["refrigerator", "washer", "dryer", "dishwasher"],
    lead: "We repair Whirlpool refrigerators, dryers, washers and dishwashers in your home.",
    about:
      "Whirlpool also makes Maytag, KitchenAid and Amana, so many parts carry over between those brands. Most of our recent Whirlpool jobs were dryers that ran but made no heat, in Towson and Reisterstown.",
    issues: [
      {
        title: "Refrigerator not cooling",
        text: "Heavy frost on the freezer's rear panel means a defrost part has failed; a warm, quiet freezer usually means the evaporator or condenser fan motor has stopped. Both are common Whirlpool refrigerator repairs, done in your kitchen.",
        service: "refrigerator",
      },
      {
        title: "Dryer runs but will not heat",
        text: "A failed heating element, thermal cutoff or cycling thermostat. Lint build-up is often what made it fail, so we clean the cabinet too.",
      },
      {
        title: "Clothes taking two cycles to dry",
        text: "Usually lint packed inside the cabinet or a restricted vent, and sometimes a heater that is starting to fail.",
      },
      {
        title: "Dishwasher leaving dishes wet",
        text: "On one recent Whirlpool, the heater relay on the control board had failed, so we replaced the board.",
      },
    ],
    description:
      "Whirlpool refrigerator and appliance repair in Baltimore County: fridges, dryers that will not heat, washers and dishwashers. Real local jobs, OEM parts.",
  },
  {
    slug: "samsung",
    focus: "Refrigerator Ice Maker",
    name: "Samsung",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Ranges",
    appliances: ["refrigerator", "icemaker", "washer", "dryer", "range", "dishwasher"],
    lead: "We repair Samsung ice makers, refrigerators, front-load washers, dryers and ranges in your home.",
    about:
      "Samsung is one of the brands we repair most. Many Samsung appliances report a fault with a code on the display, so write the code down before you call; it tells us where to start.",
    issues: [
      {
        title: "Ice maker not making ice",
        text: "We start with the water: an overdue filter, a frozen fill tube or a weak inlet valve leaves the ice maker dry even when it works. On French-door models, frost packed into the door compartment is the other usual cause, and a door that does not seal fully is often behind it.",
        service: "icemaker",
      },
      {
        title: "Fresh food section getting warm",
        text: "On some models, frost builds up on the evaporator until it blocks the fan. A full defrost and a check of the defrost system fix it.",
      },
      {
        title: "Washer shows 5E or will not drain",
        text: "On a front-loader, clean the drain filter behind the small door at the bottom front first. If the code comes back, the drain pump may be weak: on a recent job in Parkville, the pump still ran but could not empty a full tub, so we replaced it.",
      },
      {
        title: "Cracked glass cooktop",
        text: "Stop using the cooktop until the glass is replaced, even if the burners still heat. On a recent job in Parkville, we fitted a new glass top and tested every burner on it.",
      },
    ],
    description:
      "Samsung refrigerator ice maker repair in Baltimore County, plus fridges that warm up, washers with 5E drain errors and cracked glass cooktops. OEM parts.",
  },
  {
    slug: "lg",
    focus: "Dryer",
    name: "LG",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers · Dishwashers",
    appliances: ["refrigerator", "washer", "dryer", "dishwasher"],
    lead: "LG refrigerators, washers, dryers and dishwashers repaired in your home.",
    about:
      "LG makes nearly every kind of home appliance, and our recent LG jobs cover most of them: washers, a refrigerator, a dishwasher and a gas dryer.",
    issues: [
      {
        title: "Dryer slow to dry or not heating",
        text: "On LG gas dryers, lint can pack around the burner where it cannot be seen from outside; on a recent job in Severna Park we cleared it from the burner area and from under the drum. If a dryer makes no heat at all, we test the igniter and gas valve on gas models, or the heating element on electric ones, before ordering a part.",
        service: "dryer",
      },
      {
        title: "Front-load washer not draining (OE)",
        text: "A clogged drain filter or a failed drain pump. We clear the filter first and replace the pump only if it has failed.",
      },
      {
        title: "Refrigerator stopped cooling",
        text: "A failed evaporator fan motor stops cold air from reaching the food. We also check the defrost system and the compressor.",
      },
      {
        title: "Dishwasher not washing",
        text: "If the circulation pump fails, water fills but is not sprayed through the arms. We replace the pump and test a full cycle.",
      },
    ],
    description:
      "LG repair in Baltimore County: washers that will not drain, refrigerators that stop cooling, dishwashers and gas dryers. Real local jobs, genuine OEM parts.",
  },
  {
    slug: "ge",
    focus: "Washer",
    name: "GE",
    tier: "everyday",
    products: "Refrigerators · Washers · Ranges · Dishwashers",
    // Washer added 2026-12-12: real GE front-load washer job (ge-washer-leaking-door-seal); "ge washer repair" ≈ 110/mo.
    appliances: ["refrigerator", "washer", "range", "cooktop", "dishwasher"],
    lead: "GE refrigerators, washers, ranges, cooktops and dishwashers repaired in your home.",
    about:
      "GE Appliances also makes the Profile, Café and Monogram lines, and we repair all of them. GE is one of the brands we see most often, in refrigerators, front-load washers and glass-top ranges.",
    issues: [
      {
        title: "Front-load washer leaking at the door",
        text: "A torn or worn door boot seal. We replace the seal and check the drain path before closing up.",
        service: "washer",
      },
      {
        title: "Glass-top burner not heating",
        text: "A failed surface element or the switch that controls it. We test both before ordering a part.",
      },
    ],
    description:
      "GE, GE Profile, Café and Monogram repair in Baltimore County: refrigerators, front-load washers, ranges and dishwashers. Real local jobs, clear quote first.",
  },
  {
    slug: "electrolux",
    name: "Electrolux",
    tier: "everyday",
    products: "Dryers · Washers · Refrigerators · Ranges",
    appliances: ["washer", "dryer", "refrigerator", "range"],
    lead: "Electrolux washers, dryers, refrigerators and ranges diagnosed and repaired in your home.",
    about:
      "Electrolux is a Swedish appliance company based in Stockholm. On a recent job in Pikesville, an Electrolux front-load washer would not spin; the drive belt had failed, and we replaced it.",
    issues: [
      {
        title: "Washer drum not spinning",
        text: "A worn or broken drive belt, a motor problem or a control fault. A belt is the most common and the quickest fix.",
      },
      {
        title: "Dryer not heating",
        text: "A heating element, a high-limit thermostat or a lint-blocked vent. We check airflow as well as the heater.",
      },
      {
        title: "Refrigerator ice or water problems",
        text: "A water inlet valve, a frozen line or the ice maker itself.",
      },
    ],
    description:
      "Electrolux repair in Baltimore County: front-load washers that will not spin, dryers, refrigerators and ranges. Genuine OEM parts and a clear quote first.",
  },
  {
    slug: "kitchenaid",
    focus: "Dishwasher",
    name: "KitchenAid",
    tier: "everyday",
    products: "Dishwashers · Refrigerators · Ranges",
    appliances: ["dishwasher", "refrigerator", "range"],
    lead: "KitchenAid dishwashers, refrigerators and ranges diagnosed and repaired in your kitchen.",
    about:
      "KitchenAid is made by Whirlpool, so many of its parts are shared with Whirlpool and Maytag models. That usually makes the right part easier to find.",
    issues: [
      {
        title: "Dishwasher not cleaning or draining",
        text: "Most newer KitchenAid dishwashers use a filter you clean by hand, under the lower spray arm. A clogged one leaves grit on the dishes and water in the tub, so we check it first, then the drain pump and the wash motor.",
        service: "dishwasher",
      },
      {
        title: "Refrigerator ice or water dispenser not working",
        text: "A water inlet valve, a frozen line or a dispenser control fault.",
      },
      {
        title: "Oven heating unevenly",
        text: "A convection fan that has stopped, or a temperature sensor giving the control the wrong reading. We check both before replacing either.",
      },
    ],
    more: [
      "KitchenAid dishwashers are built in, so most repairs happen with the dishwasher pulled partly out of the cabinet. KitchenAid refrigerators and ranges are often in kitchens where replacing them would mean changing cabinetry or counters, which makes a repair the better value in most cases.",
    ],
    description:
      "KitchenAid repair in Baltimore County: dishwashers that will not clean or drain, refrigerator dispensers, ovens that will not heat. Clear quote, OEM parts.",
  },
  {
    slug: "maytag",
    focus: "Washer",
    name: "Maytag",
    tier: "everyday",
    products: "Washers · Dryers · Ovens · Refrigerators",
    // Oven, refrigerator and ice maker added 2026-12-13: real Maytag oven (Pikesville) and ice maker (Westminster) jobs.
    appliances: ["washer", "dryer", "oven", "refrigerator", "icemaker", "dishwasher"],
    lead: "Maytag washers, dryers, ovens and refrigerators are built to last, and the right part usually brings them back.",
    about:
      "Maytag has been part of Whirlpool since 2006, so it shares many parts with Whirlpool models. Our recent Maytag jobs were an electric oven in Pikesville and an ice maker in Westminster.",
    issues: [
      {
        title: "Washer not draining or not spinning",
        text: "A front-loader that leaves water in the drum often has a blocked pump filter behind its lower access panel, which we clear first. On top-loaders, a lid lock that fails to lock stops the spin cycle. If neither is the cause, we test the drain pump and the drive parts before quoting.",
        service: "washer",
      },
      {
        title: "Oven not heating",
        text: "On many electric models the bake element sits under the oven floor, so it is not visible when it fails. We remove the floor and replace it.",
      },
      {
        title: "Ice maker freezing up",
        text: "A water inlet valve that does not shut off fully can flood the ice maker. Replacing the valve stops it.",
      },
    ],
    description:
      "Maytag repair in Baltimore County: ovens that will not heat, ice makers freezing up, washers, dryers and dishwashers. Real local jobs, genuine OEM parts.",
  },
  {
    slug: "frigidaire",
    focus: "Refrigerator",
    name: "Frigidaire",
    tier: "everyday",
    products: "Refrigerators · Ranges · Ice makers",
    appliances: ["refrigerator", "range", "icemaker"],
    lead: "Frigidaire refrigerators, ice makers and ranges diagnosed and repaired in your home.",
    about: "Frigidaire is part of Electrolux and one of the most common refrigerator and range brands in homes.",
    issues: [
      {
        title: "Fresh food side warm, freezer still cold",
        text: "Cold air is not getting from the freezer to the fresh food side. On Frigidaire refrigerators that usually means a failed evaporator fan, frost from a defrost fault or an air damper stuck closed, and we check all three before quoting.",
        service: "refrigerator",
      },
      {
        title: "Ice maker not making ice",
        text: "A frozen fill line, a water inlet valve or the ice maker assembly.",
      },
      {
        title: "Oven not heating",
        text: "A failed bake element on electric ranges or a weak igniter on gas ranges.",
      },
    ],
    more: [
      "Frigidaire parts are widely available, which keeps most repairs affordable compared with a replacement. Some Frigidaire and Electrolux models share parts and designs, so we match the model and serial number to the exact genuine part before ordering.",
    ],
    description:
      "Frigidaire repair in Baltimore County: ice makers, refrigerators warm on the fresh food side, ranges and ovens that will not heat. Clear quote, OEM parts.",
  },
  {
    slug: "amana",
    name: "Amana",
    tier: "everyday",
    products: "Refrigerators · Washers · Dryers",
    appliances: ["refrigerator", "washer", "dryer"],
    lead: "Amana refrigerators, washers and dryers diagnosed and repaired in your home.",
    about:
      "Amana is a Whirlpool brand, and many Amana models are built on Whirlpool designs, so parts are easy to find.",
    issues: [
      {
        title: "Refrigerator not cooling",
        text: "Dirty condenser coils, a failed condenser fan or a defrost problem.",
      },
      {
        title: "Dryer runs but no heat",
        text: "A heating element, thermal cutoff or cycling thermostat, often after lint build-up. If the dryer will not start at all, the thermal fuse on the blower housing is a common cause on these Whirlpool-built models.",
      },
      {
        title: "Top-load washer will not spin",
        text: "Newer Amana top-loaders lock the lid before they spin, so a lid lock that cannot engage keeps the drum still. A clogged pump or a worn drive part does the same; we test the lid lock first because it is the quickest to rule out.",
      },
    ],
    more: [
      "Amana model numbers tell us which design we are working on: washers usually start with NTW, electric dryers with NED, gas dryers with NGD and top-freezer refrigerators with ART. The sticker is under the washer lid, inside the dryer door frame and on an inside wall of the refrigerator.",
    ],
    description:
      "Amana repair in Baltimore County: refrigerators that will not cool, top-load washers that will not spin, dryers with no heat. Whirlpool-family OEM parts.",
  },
  {
    slug: "kenmore",
    focus: "Refrigerator",
    // Added 2026-12-13: the owner repairs Kenmore; US demand e.g. "kenmore washer repair" 14.8K/mo (SearchAtlas).
    name: "Kenmore",
    tier: "everyday",
    products: "Washers · Dryers · Refrigerators · Dishwashers · Ranges",
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range", "oven"],
    lead: "Kenmore washers, dryers, refrigerators, dishwashers and ranges repaired in your home.",
    about:
      "Kenmore was the Sears house brand, and other manufacturers built its appliances, including Whirlpool, LG and Frigidaire. The first digits of the model number show who made yours, so we can match it to the right genuine part.",
    issues: [
      {
        title: "Refrigerator warm or not cooling",
        text: "Start with the model number: on a Kenmore refrigerator, 106 at the front means Whirlpool built it, 253 means Frigidaire and 795 means LG. Each maker has its own weak spots, so knowing which one points us to the likely fan, defrost part or control.",
        service: "refrigerator",
      },
      {
        title: "Washer not draining or spinning",
        text: "A clogged pump or filter, a lid switch or lid lock, or a worn drive part, depending on who built the machine.",
      },
      {
        title: "Dryer runs but will not heat",
        text: "A heating element, a thermal cutoff or, on gas models, the igniter. Lint build-up inside the cabinet is often what made it fail.",
      },
      {
        title: "Ice maker not making ice",
        text: "A frozen fill line, a water inlet valve that no longer opens or a failed ice maker. We test before replacing parts.",
      },
    ],
    description:
      "Kenmore repair in Baltimore County: washers, dryers, refrigerators, dishwashers and ranges. We match your model to the right genuine part and quote it first.",
  },
  {
    slug: "insinkerator",
    name: "InSinkErator",
    tier: "everyday",
    products: "Garbage disposals",
    appliances: ["disposal"],
    headline: "InSinkErator Disposal Repair in Baltimore County",
    lead: "Jammed, humming or leaking InSinkErator disposals cleared, repaired or replaced. We work on every other disposal brand too.",
    about:
      "InSinkErator invented the garbage disposal and has been part of Whirlpool since 2022. Most of its models have a hex socket and a red reset button on the bottom, so many jams and power problems are cleared on the spot.",
    issues: [
      {
        title: "Humming but not grinding",
        text: "Something, often a bone, a fruit pit or a piece of cutlery, is jamming the grinding plate. Switch the disposal off and never put your hand inside; use tongs to lift out what jammed it.",
      },
      {
        title: "No sound at all",
        text: "The reset button has tripped, or the switch or power supply has a problem. We check all three.",
      },
      {
        title: "Leaking under the sink",
        text: "Leaks at the sink flange or at the drain and dishwasher connections can be resealed or repaired.",
      },
    ],
    more: [
      "When we install a new disposal, we connect it to the drain and the dishwasher, remove the dishwasher knockout plug when needed and test everything for leaks before we leave.",
      "Badger models are InSinkErator's basic line; Evolution models grind in two or three stages and run quieter. Most of them fit the same Quick Lock sink mount, so a worn-out InSinkErator can usually be swapped for a new one without changing the sink flange. A unit that leaks from its own rusted housing cannot be resealed, and that is when we replace it.",
    ],
    description:
      "InSinkErator disposal repair in Baltimore County: humming, jammed, leaking or dead disposals cleared, repaired or replaced. Clear quote before any work.",
  },
];

/** Every brand with a page, in design order (built-in first). */
export const BRAND_PROFILES: BrandProfile[] = PROFILES.map((p) => ({ ...p, logo: logo(p.name.split(" & ")[0]) }));

export const getBrand = (slug?: string) => (slug ? BRAND_PROFILES.find((b) => b.slug === slug) : undefined);

/**
 * The brand's own finished jobs. A brand without one shows no jobs section: the stand-in cards from other brands that
 * used to fill it were the same four cards on seven brand pages (pre-deploy audit, 2026-12-27).
 */
export const getBrandJobs = (slug: string) => JOB_LOG.filter((job) => job.brand === slug);

const AREA = "in Baltimore County";

/** H1 of a brand page: the primary keyword first, then the brand as a whole. */
export function brandHeading(brand: BrandProfile): string {
  if (brand.headline) return brand.headline;
  return brand.focus
    ? `${brand.name} ${brand.focus} & Appliance Repair ${AREA}`
    : `${brand.name} Appliance Repair ${AREA}`;
}

/** Page title: the primary keyword as people type it ("Maytag Washer Repair in Baltimore County"). */
export function brandTitle(brand: BrandProfile): string {
  if (brand.headline || !brand.focus) return brandHeading(brand);
  return `${brand.name} ${brand.focus} Repair ${AREA}`;
}

/** Brand name for one appliance line ("Wolf" for a range on the Sub-Zero & Wolf page). */
export const brandLabel = (brand: BrandProfile, appliance: string) => brand.applianceBrand?.[appliance] ?? brand.name;
