import type { JobFilter, JobLogEntry, JobPhotoTag } from "@/types";
import { BYLINE } from "./team";

/** Towns come from the owner’s invoices (2026-12-13); a job without one falls back to the region. */
const AREA = "Baltimore County, MD";

type JobSource = Omit<JobLogEntry, "town" | "technician" | "cover" | "photos"> & {
  town?: string;
  /** [file in `/images/jobs/<slug>/`, stage, caption]: every photo, cover included, in story order */
  photos: [file: string, tag: JobPhotoTag, caption: string][];
};

/**
 * Real finished jobs (client notes: `specs/018-real-recent-jobs/source-notes.md`). Order is curated: the first three
 * appear on Home. Facts come only from the notes and photos; explanations of how parts work are general.
 */
const JOBS: JobSource[] = [
  // job-01
  {
    slug: "whirlpool-dryer-not-drying-clothes",
    town: "Towson, MD",
    title: "Whirlpool Dryer Runs but Won’t Dry Clothes",
    appliance: "dryer",
    brand: "whirlpool",
    model: "Electric dryer",
    warranty: "180-day",
    symptom: "Drum tumbles, clothes stay damp",
    summary:
      "A Whirlpool electric dryer tumbled but left clothes damp. We replaced the burned-out heating element and cleared packed lint from the blower and cabinet.",
    problem: "The dryer still turned on and tumbled the clothes, but they came out damp at the end of a full cycle.",
    diagnosis:
      "When we opened the dryer, we found a burned-out heating element and a thick layer of lint under the drum and around the blower housing.",
    repair:
      "We installed a new heating element, then cleaned the inside of the dryer before putting it back together: we removed the packed lint from the blower wheel and housing, cleaned the internal air passages and vacuumed the cabinet floor beneath the drum.",
    parts: ["Heating element"],
    tip: "Use rigid or semi-rigid metal duct between the dryer and the wall, kept as short and straight as you can. Plastic and thin foil ducts crush easily and trap lint.",
    photos: [
      ["1", "Before", "Packed lint around the blower housing and drive motor"],
      ["2", "During", "Blower wheel and housing opened for cleaning"],
      ["cover", "After", "New heating element in, lint cleared from the cabinet"],
    ],
  },
  // job-11
  {
    slug: "samsung-refrigerator-evaporator-ice",
    town: "Westminster, MD",
    title: "Samsung Refrigerator Fresh Food Section Too Warm",
    appliance: "refrigerator",
    brand: "samsung",
    model: "French-door refrigerator",
    symptom: "Fresh food compartment getting warm",
    summary:
      "The fresh food side of a Samsung French-door refrigerator was getting warm. Ice had blocked the evaporator fan, so we defrosted it and restored airflow.",
    problem: "The fresh food compartment was getting warm and was no longer cooling the way it should.",
    diagnosis:
      "When we checked the evaporator, ice had built up at the top of the coil and grown until it blocked the evaporator fan.",
    repair:
      "We fully defrosted the evaporator, cleared the ice away from the fan and cleaned the area. With the fan spinning freely again, airflow and normal cooling returned to the fresh food compartment.",
    parts: [],
    tip: "Keep a thermometer in the fresh food section and glance at it now and then. Food stays safe at 40°F or below, and a reading that creeps above that lets you act before anything spoils.",
    photos: [
      ["1", "Before", "Ice built up at the top of the evaporator coil"],
      ["2", "During", "Evaporator coil fully defrosted"],
      ["3", "During", "Checking the evaporator fan after clearing the ice"],
      ["cover", "After", "Fresh food compartment cold again"],
    ],
  },
  // job-03
  {
    slug: "ge-washer-leaking-door-seal",
    town: "Owings Mills, MD",
    title: "GE Front-Load Washer Leaking From the Door Seal",
    appliance: "washer",
    brand: "ge",
    model: "Front-load washer",
    warranty: "180-day",
    symptom: "Water leaking from the front",
    summary:
      "A GE front-load washer leaked water onto the floor during the wash. We replaced the leaking door boot seal with a genuine GE part.",
    problem:
      "Water was leaking from the front of the washer during the wash cycle and collecting on the floor below the door.",
    diagnosis: "We traced the leak to the door boot seal, the blue rubber gasket that seals against the door glass.",
    repair:
      "We removed the front panel and the old gasket, then fitted the new gasket onto the tub. After reinstalling the panel, we secured its outer edge around the door opening so it sat evenly against the glass.",
    parts: ["Door boot seal"],
    tip: "After each wash, wipe the door seal dry and leave the door slightly open so the rubber can air out.",
    photos: [
      ["1", "During", "Front panel off, exposing the door boot seal on the tub"],
      ["2", "During", "Door boot seal off the tub lip"],
      ["3", "During", "Front panel back on, gasket being seated around the door"],
      ["cover", "After", "Washer reassembled with the new door seal"],
    ],
  },
  // job-04
  {
    slug: "whirlpool-dryer-bypassed-thermal-cutoff",
    town: "Reisterstown, MD",
    title: "Whirlpool Dryer Not Heating, Safety Cutoff Bypassed",
    appliance: "dryer",
    brand: "whirlpool",
    model: "Electric dryer",
    symptom: "Dryer stopped producing heat",
    summary:
      "A Whirlpool dryer stopped heating: a thermal cutoff bypassed in an earlier repair let the element burn out. We replaced the bad parts and restored the cutoff.",
    problem: "The electric dryer had stopped heating.",
    diagnosis:
      "When we inspected the heater assembly, we found that the heater’s thermal cutoff had been bypassed during an earlier repair. The thermostat had failed, and with the cutoff out of the circuit, nothing interrupted the power as the heater got hotter, so the element overheated until it burned out. Replacing the element alone would have left a bad thermostat and unsafe wiring.",
    repair:
      "We replaced the burned-out heating element and the failed thermostat with genuine OEM parts. We also restored the thermal cutoff to its proper place in the circuit, so the safety protection works again as designed.",
    parts: ["Heating element", "Thermostat"],
    tip: "Never bypass a dryer’s thermal cutoff or any other safety device, even for a short time, because overheating can lead to a fire. If you learn a safety device in your dryer was bypassed, stop using it until a qualified technician corrects the fault.",
    photos: [
      ["1", "Before", "Heater wiring altered during an earlier repair"],
      ["2", "Before", "Close-up of the bypassed thermal cutoff"],
      ["cover", "During", "Dryer opened to reach the heater assembly"],
      ["3", "During", "Heater assembly and blower with the drum out"],
    ],
  },
  // job-02
  {
    slug: "samsung-washer-not-draining-5e-error",
    town: "Parkville, MD",
    title: "Samsung Front-Load Washer Not Draining Fully",
    appliance: "washer",
    brand: "samsung",
    model: "Front-load washer",
    warranty: "180-day",
    symptom: "Drains slowly and shows a 5E error",
    summary:
      "A Samsung front-load washer drained too slowly and finally showed a 5E error. The drain pump was no longer strong enough, so we replaced it.",
    problem:
      "The washer was not draining fully: water left the drum much more slowly than it should, and the display showed a 5E drain error.",
    diagnosis:
      "The washer passed our first diagnostic tests without an error; the fault showed only when we tested it with a full tub. The drain pump was still running, which is why a quick test missed it, but it could not move that much water fast enough for the washer to finish draining and start its final spin.",
    repair:
      "The dryer sat stacked above the washer in a narrow laundry closet, so we removed the washer’s front panel to reach the pump at the base. We replaced the failing drain pump, put the panel back and reassembled the unit.",
    parts: ["Drain pump"],
    tip: "Use HE detergent in the amount on the label. Extra detergent makes extra suds in a front-load washer, and suds slow the draining.",
    photos: [
      ["cover", "Before", "Washer in a narrow laundry closet"],
      ["1", "During", "Front panel removed to reach the drain pump"],
      ["2", "During", "Drain pump connections at the base of the washer"],
    ],
  },
  // job-06
  {
    slug: "sub-zero-refrigerator-evaporator-leak",
    town: "Towson, MD",
    title: "Sub-Zero Refrigerator Not Cooling, Evaporator Replaced",
    appliance: "refrigerator",
    brand: "sub-zero",
    model: "Built-in side-by-side refrigerator",
    warranty: "1-year",
    symptom: "Built-in unit stopped cooling properly",
    summary:
      "A built-in Sub-Zero refrigerator stopped cooling properly because corrosion caused a refrigerant leak. We replaced the evaporator with a genuine Sub-Zero coil.",
    problem: "The built-in side-by-side refrigerator and freezer was no longer cooling properly.",
    diagnosis:
      "Corrosion had eaten into the evaporator coil and caused a refrigerant leak. A corroded, leaking coil cannot be trusted to hold a charge, so it needed replacing.",
    repair:
      "We opened the sealed-system compartment at the top and exposed the evaporator inside the freezer. After swapping the corroded coil for the new one, we pulled a vacuum on the sealed system, then charged it with refrigerant using manifold gauges.",
    parts: ["Evaporator coil"],
    tip: "If a built-in refrigerator starts losing its cold, book a check early rather than waiting. Leaks tend to grow, and catching one sooner keeps a small problem from turning into a bigger one.",
    photos: [
      ["cover", "Before", "Built-in Sub-Zero side-by-side refrigerator"],
      ["1", "During", "Top grille open on the built-in unit"],
      ["2", "During", "Sealed-system compartment opened at the top"],
      ["3", "During", "Evaporator coil exposed inside the freezer"],
      ["4", "During", "Vacuum gauge on the sealed system before recharging"],
      ["5", "During", "Gauges connected to charge the refrigerant"],
      ["6", "After", "Inside the refrigerator after the repair"],
    ],
  },
  // job-10
  {
    slug: "ge-refrigerator-condenser-fan-motor",
    town: "Westminster, MD",
    title: "GE Refrigerator Getting Warm, Condenser Fan Replaced",
    appliance: "refrigerator",
    brand: "ge",
    model: "Refrigerator",
    warranty: "1-year",
    symptom: "Refrigerator getting warm inside",
    summary:
      "A GE refrigerator was getting warm because its condenser fan motor had failed. We replaced the motor with a genuine part and cleaned the condenser coil.",
    problem: "The refrigerator was getting warm inside, and food was no longer staying at its usual cold temperature.",
    diagnosis:
      "The condenser fan motor had failed. With no air moving across the condenser coil, the system could not release its heat fast enough: the compressor overheated and its thermal protector shut it off, so the inside of the refrigerator warmed up.",
    repair:
      "We opened the machine compartment, took out the failed fan motor and installed the new GE motor, then cleaned the condenser coil so air could flow freely again.",
    parts: ["Condenser fan motor"],
    tip: "Vacuum the condenser coil once or twice a year, more often if you have pets, and leave a little space around the refrigerator for air to move.",
    photos: [
      ["cover", "During", "Machine compartment open at the back of the refrigerator"],
      ["1", "Old Part", "Failed condenser fan motor removed"],
      ["2", "During", "Condenser coil and fan bracket in the machine compartment"],
    ],
  },
  // job-14
  {
    slug: "lg-gas-dryer-lint-cleaning",
    town: "Severna Park, MD",
    title: "LG Gas Dryer Cleaning: Lint Removed From Burner",
    appliance: "dryer",
    brand: "lg",
    model: "Gas dryer",
    symptom: "Lint packed around the gas burner",
    summary:
      "An LG gas dryer had lint packed around its burner. During a service visit we cleaned the inside of the cabinet, burner area included.",
    problem:
      "When we opened this LG gas dryer for service, we found lint built up around the burner, in a spot that cannot be seen from outside the machine.",
    diagnosis: "Besides the burner area, lint had collected beneath the drum.",
    repair:
      "With the dryer opened up, we vacuumed the lint from beneath the drum and cleared it from around the burner, leaving the burner area and the cabinet floor clear.",
    parts: [],
    tip: "Have the inside of a gas dryer professionally cleaned every year or two, even when it still dries well.",
    photos: [
      ["2", "Before", "Lint collected around the gas burner"],
      ["1", "During", "Vacuuming lint from beneath the drum"],
      ["3", "After", "Burner area and cabinet floor cleared"],
      ["cover", "After", "Dryer clean inside and ready to reassemble"],
    ],
  },
  // job-09
  {
    slug: "garbage-disposal-not-spinning",
    town: "Cockeysville, MD",
    title: "Garbage Disposal Making Noise but Not Grinding",
    appliance: "disposal",
    model: "Under-sink garbage disposal",
    warranty: "1-year",
    symptom: "Makes noise but won’t grind food",
    summary:
      "A garbage disposal made noise when switched on but no longer ground food scraps. Corrosion inside blocked the grinding plate, so we installed a new unit.",
    problem:
      "Waste stayed in the sink instead of going down the drain: the unit ran and made noise, but nothing was being ground.",
    diagnosis:
      "When we checked the disposal under the sink, we found corrosion inside the unit keeping the grinding plate from turning freely.",
    repair:
      "We removed the corroded disposal from under the sink, installed a new unit in its place and connected it to the drain.",
    parts: ["New garbage disposal"],
    tip: "Use the disposal regularly, with cold water running for a few seconds before and after grinding. Parts that turn often are less likely to rust in place.",
    photos: [
      ["1", "Before", "Checking the old disposal under the sink"],
      ["2", "Old Part", "Corroded old disposal removed"],
      ["3", "After", "New disposal installed under the sink"],
      ["cover", "After", "New garbage disposal connected to the drain"],
    ],
  },
  // job-20
  {
    slug: "whirlpool-dishwasher-not-drying",
    town: "Owings Mills, MD",
    title: "Whirlpool Dishwasher Not Drying Dishes",
    appliance: "dishwasher",
    brand: "whirlpool",
    model: "Built-in dishwasher",
    warranty: "1-year",
    symptom: "Dishes stay wet, no steam",
    summary:
      "A Whirlpool dishwasher left dishes wet with no steam after the wash. The heater relay on the control board was not working, so we replaced the board.",
    problem:
      "Dishes were not drying. After the wash they stayed wet, and there was no steam when the dishwasher finished its cycle.",
    diagnosis:
      "We checked the drying system and found everything working except the control board. Testing the board with a multimeter showed that its heater relay was not functioning.",
    repair: "We took the control board out of the door and installed a new one.",
    parts: ["Control board"],
    tip: "Unload the bottom rack first. Cups and bowls on the top rack hold water in their bases, and unloading them first drips it onto the dishes below.",
    photos: [
      ["cover", "During", "Testing the control board with a multimeter"],
      ["1", "During", "Dishwasher control board out of the door"],
    ],
  },
  // job-07
  {
    slug: "ge-monogram-refrigerator-not-cooling",
    town: "Towson, MD",
    title: "GE Monogram Refrigerator Struggling to Stay Cold",
    appliance: "refrigerator",
    brand: "ge",
    model: "Built-in refrigerator",
    symptom: "Struggling to stay cold",
    summary:
      "A GE Monogram built-in refrigerator was struggling to stay cold because it was low on refrigerant. We restored the charge and added a certified leak sealant.",
    problem: "The built-in refrigerator was still working, but it could not keep its usual cold temperature.",
    diagnosis:
      "We removed the evaporator cover in the freezer, checked the coil and tubing and connected manifold gauges to read the system. It was low on refrigerant.",
    repair:
      "We brought the refrigerant charge back to the proper level and added a leak sealant certified for sealed refrigeration systems. So far the homeowner has been able to avoid a more expensive sealed-system repair.",
    parts: [],
    tip: "A sealant can be a lower-cost option for some slow leaks, but it is not a guaranteed permanent fix. If the refrigerator starts losing its cold again, let us know right away so we can recheck the sealed system.",
    photos: [
      ["cover", "During", "Evaporator cover removed inside the freezer"],
      ["1", "During", "Checking the evaporator coil and tubing"],
      ["2", "During", "Gauges connected to restore the refrigerant charge"],
      ["3", "During", "Evaporator coil inside the freezer"],
    ],
  },
  // job-33
  {
    slug: "samsung-range-glass-cooktop",
    town: "Parkville, MD",
    title: "Samsung Electric Range Cracked Glass Top Replaced",
    appliance: "range",
    brand: "samsung",
    model: "Electric glass-top range",
    symptom: "Cracked glass cooktop on range",
    summary:
      "A Samsung electric range needed a new glass cooktop after the old one cracked. We replaced the glass top, and every burner heats properly on it.",
    problem: "The range’s glass cooktop had cracked.",
    diagnosis: "The glass itself was the damaged part.",
    repair: "We fitted the replacement glass top to the range, then switched each burner on to check that it heated.",
    parts: ["Glass cooktop"],
    tip: "Keep heavy items off the glass when the cooktop is not in use, and do not use it as extra counter space.",
    photos: [
      ["1", "Before", "Cracked glass cooktop"],
      ["2", "After", "New glass top installed and heating"],
      ["cover", "After", "Every burner heating on the new glass cooktop"],
    ],
  },
  // job-19
  {
    slug: "lg-dishwasher-circulation-pump",
    town: "Westminster, MD",
    title: "LG Dishwasher Not Washing, Circulation Pump Replaced",
    appliance: "dishwasher",
    brand: "lg",
    model: "Built-in dishwasher",
    symptom: "Dishes were not getting washed",
    summary:
      "An LG dishwasher was not washing the dishes. We traced the problem to the circulation pump and replaced it with a new one.",
    problem: "Dishes were coming out of the dishwasher without being properly washed.",
    diagnosis:
      "To check the circulation pump, we pulled the dishwasher out of its space and tipped it back to reach the pump at the base. The fault was in the pump.",
    repair:
      "With the dishwasher still tipped back, we fitted the new circulation pump, then reinstalled the dishwasher in its space.",
    parts: ["Circulation pump"],
    tip: "Scrape food scraps into the trash before loading. Bones, seeds and bits of broken glass that get past the filter can jam or damage the pump.",
    photos: [
      ["cover", "During", "Dishwasher pulled out and tipped to reach the pump"],
      ["1", "During", "Circulation pump at the base of the dishwasher"],
      ["2", "After", "Dishwasher reinstalled after the repair"],
    ],
  },
  // job-18
  {
    slug: "maytag-oven-bake-element",
    town: "Pikesville, MD",
    title: "Maytag Electric Oven Bake Element Replacement",
    appliance: "oven",
    brand: "maytag",
    model: "Electric range oven",
    warranty: "180-day",
    symptom: "Oven bake element had failed",
    summary:
      "A Maytag electric oven could not bake because its bake element had failed. We replaced the element, and the oven is back in service.",
    problem: "The oven could no longer do its normal baking.",
    diagnosis:
      "On this oven the bake element sits under the oven floor. We removed the floor to reach it and found that the element had failed.",
    repair: "We fitted a genuine OEM bake element in place of the failed one, and the range was ready to use.",
    parts: ["Bake element"],
    tip: "Don’t line the oven floor with aluminum foil. Manufacturers warn that it can trap heat and damage the oven.",
    photos: [
      ["1", "During", "Oven floor removed over the hidden bake element"],
      ["2", "During", "Replacing the bake element under the oven floor"],
      ["3", "After", "Range ready to use after the repair"],
      ["cover", "After", "Oven back in service"],
    ],
  },
  // job-28
  {
    slug: "lg-washer-drain-pump",
    town: "Owings Mills, MD",
    title: "LG Front-Load Washer Not Draining, Pump Replaced",
    appliance: "washer",
    brand: "lg",
    model: "Front-load washer",
    symptom: "Front-load washer not draining",
    summary:
      "An LG front-load washer was not draining because its drain pump had failed, so we replaced the pump with a new one.",
    problem: "The LG front-load washer in the laundry room was not draining.",
    diagnosis: "The drain pump itself had failed, so the water had nowhere to go.",
    repair:
      "We opened up the washer to reach the drain pump at the base, took out the old pump and fitted the new one in its place.",
    parts: ["Drain pump"],
    tip: "Empty pockets before every wash. It is the simplest way to keep coins, keys and pins out of the drain system.",
    photos: [
      ["cover", "Before", "Front-load washer that would not drain"],
      ["1", "During", "Opening the washer to reach the drain pump"],
      ["2", "During", "Drain pump out of the washer"],
    ],
  },
  // job-08
  {
    slug: "viking-refrigerator-not-cooling",
    town: "Severna Park, MD",
    title: "Viking French-Door Refrigerator Stopped Cooling",
    appliance: "refrigerator",
    brand: "viking",
    model: "Built-in French-door refrigerator",
    symptom: "Stopped cooling, low on refrigerant",
    summary:
      "A built-in Viking French-door refrigerator stopped cooling. We found it low on refrigerant, restored the charge and added sealant, and cooling came back.",
    problem: "Food in both the fresh food and freezer sections was no longer being kept cold.",
    diagnosis:
      "We emptied the freezer, took off the evaporator panel and inspected the coil and fan. The system was low on refrigerant.",
    repair:
      "Using manifold gauges, we restored the refrigerant charge to the proper level, then added a leak sealant certified for use in sealed systems. The refrigerator resumed cooling, and the homeowner avoided a more expensive repair for now.",
    parts: [],
    tip: "If the cooling starts to slip again, note when it started and whether it is getting worse. That history helps a technician track down a slow leak.",
    photos: [
      ["cover", "Before", "Built-in Viking French-door refrigerator"],
      ["1", "During", "Freezer emptied for service"],
      ["2", "During", "Evaporator panel removed to inspect the coil"],
      ["3", "During", "Restoring the refrigerant charge with manifold gauges"],
      ["4", "During", "Evaporator coil and fan behind the panel"],
    ],
  },
  // job-13
  {
    slug: "whirlpool-dryer-heating-element",
    town: "Towson, MD",
    title: "Whirlpool Dryer Not Heating, Element Replaced",
    appliance: "dryer",
    brand: "whirlpool",
    model: "Electric dryer",
    // The owner's note only says "only OEM parts"; the rest follows the photos (heater housing open, meter test, old
    // element beside the new one in its Whirlpool box). Owner confirmation of the symptom is still welcome.
    symptom: "Dryer not heating",
    summary:
      "A Whirlpool electric dryer was not heating. We traced the fault to the heating element and replaced it with a genuine Whirlpool part.",
    problem: "The dryer was not heating, so the heating circuit had to be checked.",
    diagnosis:
      "We opened the dryer to reach the heater housing and tested the heating circuit with a multimeter. The test pointed to the heating element.",
    repair:
      "We removed the old heating element and installed the new one, which came in a box labeled Whirlpool Corporation Factory Certified Parts. We use only OEM parts, never aftermarket.",
    parts: ["Heating element"],
    tip: "When you book any appliance repair, ask whether the parts will be genuine OEM or aftermarket. Aftermarket parts can look the same but may differ in fit or electrical rating.",
    photos: [
      ["cover", "During", "Dryer opened to reach the heater housing"],
      ["1", "During", "Testing the heating circuit with a multimeter"],
      ["3", "New Part", "Genuine Whirlpool factory-certified replacement part"],
      ["2", "Old Part", "Old heating element next to the new one"],
    ],
  },
  // job-16
  {
    slug: "ge-range-surface-element",
    town: "White Marsh, MD",
    title: "GE Electric Range Glass-Top Burner Replacement",
    appliance: "range",
    brand: "ge",
    model: "Electric glass-top range",
    symptom: "One cooktop burner had failed",
    summary:
      "One burner on a GE electric glass-top range had stopped heating. We replaced the failed radiant element under the glass, and the burner works again.",
    problem: "One of the surface burners on the range’s glass cooktop had failed.",
    diagnosis:
      "The elements sit under the glass and cannot be reached from above, so we raised the glass top to expose them. The failed part was the radiant surface element for that burner.",
    repair:
      "We fitted a new surface element in place of the failed one and switched it on to test it. The new element glowed red, so the burner was heating again.",
    parts: ["Surface element"],
    tip: "Use flat-bottomed pans that match the size of the burner, as glass-top range manuals recommend. They heat faster and more evenly.",
    photos: [
      ["1", "During", "Glass cooktop raised to reach the surface elements"],
      ["2", "During", "Surface elements exposed under the glass top"],
      ["cover", "After", "New surface element heating on the glass cooktop"],
    ],
  },
  // job-22
  {
    slug: "maytag-ice-maker-freezing-up",
    town: "Westminster, MD",
    title: "Maytag Refrigerator Ice Maker Freezing Up",
    appliance: "icemaker",
    brand: "maytag",
    model: "Refrigerator ice maker",
    symptom: "Refrigerator ice maker freezing up",
    summary:
      "A Maytag refrigerator ice maker was freezing up. The cause was its water inlet valve, which we replaced behind the refrigerator’s rear panel.",
    problem: "The ice maker in the freezer was freezing up.",
    diagnosis:
      "We took the ice maker assembly out of its compartment to inspect it. The fault was not in the ice maker but in the water inlet valve that feeds it.",
    repair:
      "We fitted the new water inlet valve and made up the water line connections to it, then put the ice maker assembly back in its compartment.",
    parts: ["Water inlet valve"],
    tip: "Don’t chip at ice in the ice maker area with a knife or other sharp tool. Switch the ice maker off and let the ice thaw instead, because sharp tools can damage plastic parts and water lines.",
    photos: [
      ["4", "Before", "Ice maker compartment in the freezer"],
      ["cover", "During", "Ice maker assembly removed for inspection"],
      ["1", "During", "Water inlet valve behind the rear panel"],
      ["3", "New Part", "New water inlet valve next to its box"],
      ["2", "During", "Water line connections at the inlet valve"],
    ],
  },
  // job-34
  {
    slug: "samsung-flexwash-drain-filter-clog",
    town: "Parkville, MD",
    title: "Samsung FlexWash Washer Drain Filter Clogged",
    appliance: "washer",
    brand: "samsung",
    model: "FlexWash washer",
    symptom: "Drain filter clogged with a sock",
    summary:
      "A Samsung FlexWash washer had a clogged drain filter. We cleared out a sock, clothing tags and other small items and cleaned the filter.",
    problem:
      "The drain filter on this Samsung FlexWash, a front-load washer with a small second washer mounted on top, was clogged.",
    diagnosis:
      "When we opened the filter, it was packed with a sock and lint, and more socks, clothing tags and small items came out with them.",
    repair: "We cleared everything out of the filter, cleaned it and put it back in place.",
    parts: [],
    tip: "Wash socks and other small pieces in a zipped mesh laundry bag.",
    photos: [
      ["cover", "Before", "Samsung FlexWash washer"],
      ["1", "During", "Drain filter clogged with a sock and lint"],
      ["2", "During", "Socks, clothing tags and small items from the drain filter"],
      ["3", "After", "Control panel on after the filter was cleared"],
    ],
  },
  // job-27
  {
    slug: "lg-refrigerator-evaporator-fan-motor",
    town: "Owings Mills, MD",
    title: "LG Side-by-Side Refrigerator Stopped Cooling",
    appliance: "refrigerator",
    brand: "lg",
    model: "Side-by-side refrigerator",
    symptom: "Refrigerator stopped cooling",
    summary:
      "An LG side-by-side refrigerator stopped cooling. The evaporator fan motor in the freezer had failed, so we replaced it with a new one.",
    problem: "The side-by-side refrigerator had stopped cooling.",
    diagnosis: "We removed the freezer’s rear panel to reach the evaporator fan and found that its motor had failed.",
    repair: "We fitted the new fan motor, then put the rear panel back and secured it.",
    parts: ["Evaporator fan motor"],
    tip: "Keep the air vents inside the freezer and fresh food sections clear of packages so cold air can move between them.",
    photos: [
      ["1", "During", "Freezer rear panel removed to reach the evaporator fan"],
      ["2", "During", "Replacing the evaporator fan motor"],
      ["cover", "After", "Freezer reassembled after the repair"],
    ],
  },
  // job-15
  {
    slug: "samsung-ice-maker-not-working",
    town: "Reisterstown, MD",
    title: "Samsung Refrigerator Ice Maker Not Working",
    appliance: "icemaker",
    brand: "samsung",
    model: "Refrigerator door ice maker",
    symptom: "Door ice maker stopped making ice",
    summary:
      "The ice maker in a Samsung refrigerator door stopped making ice. Ice had packed into the bottom of its compartment, and clearing it out was the repair.",
    problem: "The ice maker in the refrigerator door had stopped making ice.",
    diagnosis: "We looked inside the ice maker compartment in the door and found ice built up in the bottom of it.",
    repair: "We removed all of the built-up ice from the compartment in the door.",
    parts: [],
    tip: "Make sure the refrigerator doors close fully after each use and do not stay open longer than needed.",
    photos: [
      ["1", "Before", "Ice maker compartment in the refrigerator door"],
      ["cover", "Before", "Ice built up in the bottom of the ice compartment"],
      ["2", "After", "Ice compartment cleared"],
    ],
  },
  // job-25
  {
    slug: "induction-range-temperature-sensor",
    town: "Towson, MD",
    title: "Induction Range Oven Temperature Sensor Replacement",
    appliance: "range",
    model: "Induction range",
    symptom: "Oven needed a new temperature sensor",
    summary:
      "The oven on a premium induction electric range had a faulty temperature sensor. We replaced the sensor, and the range is back in use.",
    problem: "The problem was in the oven of this premium induction range, not the cooktop.",
    diagnosis: "We traced the fault to the oven temperature sensor.",
    repair:
      "We pulled the range out and removed the rear panel to reach the sensor. After replacing it, we refitted the panel and slid the range back into place in the kitchen.",
    parts: ["Oven temperature sensor"],
    tip: "If your oven’s display shows an error code, write it down or take a photo of it before you call. The code tells the technician where to start.",
    photos: [
      ["cover", "Before", "Pro-style induction range in the kitchen"],
      ["2", "During", "Range pulled out with the rear panel off"],
      ["1", "After", "Range back in place and in use"],
    ],
  },
  // job-17
  {
    slug: "ge-refrigerator-defrost-evaporator-fan",
    town: "Westminster, MD",
    title: "GE Top-Freezer Refrigerator Defrost Repair",
    appliance: "refrigerator",
    brand: "ge",
    model: "Top-freezer refrigerator",
    symptom: "Defrost problem in the freezer",
    summary:
      "A GE top-freezer refrigerator had a defrost problem. We repaired the defrost system and also replaced the evaporator fan motor behind the freezer panel.",
    problem: "The freezer was not defrosting properly.",
    diagnosis:
      "We removed the rear evaporator cover in the freezer to reach the evaporator and the defrost components. Both the defrost system and the evaporator fan needed work.",
    repair:
      "With the cover off, we fixed the defrost fault and, as an additional repair, fitted a new evaporator fan motor, so cold air moves through the refrigerator the way it was designed to.",
    parts: ["Evaporator fan motor"],
    tip: "Let hot leftovers cool and cover food before it goes in. Warm, uncovered food adds moisture that ends up as frost on the evaporator coil.",
    photos: [
      ["1", "Before", "Freezer with the evaporator cover in place"],
      ["cover", "During", "Evaporator and defrost parts exposed in the freezer"],
      ["2", "During", "Working on the evaporator fan and defrost system"],
    ],
  },
  // job-29
  {
    slug: "lg-washer-drain-filter-clog",
    town: "Cockeysville, MD",
    title: "LG Front-Load Washer Drain Filter Blockage",
    appliance: "washer",
    brand: "lg",
    model: "Front-load washer with pedestal",
    symptom: "Blocked drain filter and pump housing",
    summary:
      "Clearing a blocked drain on an LG front-load washer on a pedestal meant taking out the drain pump and filter housing. We cleared both and cleaned them.",
    problem: "The washer’s drain filter was blocked.",
    diagnosis:
      "To reach the drain system, we took off the front panel. We then pulled the drain pump and filter housing out of the washer to get at the blockage.",
    repair:
      "With the pump and filter housing out, we removed what was blocking them and cleaned out the filter and the housing.",
    parts: [],
    tip: "Clean the drain filter every few months, even when the washer seems to drain well.",
    photos: [
      ["cover", "Before", "LG front-load washer on its pedestal"],
      ["2", "During", "Front panel removed to reach the drain system"],
      ["1", "During", "Drain pump and filter housing out of the washer"],
    ],
  },
  // job-30
  {
    slug: "electrolux-washer-not-spinning",
    town: "Pikesville, MD",
    title: "Electrolux Front-Load Washer Not Spinning, Belt Replaced",
    appliance: "washer",
    brand: "electrolux",
    model: "Front-load washer",
    symptom: "Front-load washer drum won’t spin",
    summary:
      "The drum of an Electrolux front-load washer would not spin because its drive belt had failed, so we replaced the belt.",
    problem: "The fault showed at the spin stage: the drum stayed still when it should have spun.",
    diagnosis: "The drive belt between the motor and the drum pulley had failed.",
    repair: "We exposed the drum pulley and fitted the new belt around it, then returned the washer to its spot.",
    parts: ["Drive belt"],
    tip: "Don’t overload the drum. Heavy loads put extra strain on the drive belt.",
    photos: [
      ["1", "During", "Drum pulley exposed for the new drive belt"],
      ["cover", "After", "Washer back in place after the belt replacement"],
    ],
  },
  // job-26
  {
    slug: "dryer-lint-buildup-cleaning",
    town: "Severna Park, MD",
    title: "Dryer Lint Buildup Cleaned From Inside the Cabinet",
    appliance: "dryer",
    model: "Clothes dryer",
    symptom: "Heavy lint packed inside the cabinet",
    // The owner's note is a maintenance reminder; the details follow the photos (lint at the blower, motor and drum).
    summary:
      "Inside this clothes dryer, heavy lint had packed the cabinet well past the lint screen. We vacuumed it all out.",
    problem: "Lint had built up inside the dryer cabinet, where the lint screen cannot catch it.",
    diagnosis:
      "When we opened the cabinet, heavy lint had built up around the blower and motor, and more was packed beneath the drum.",
    repair: "We vacuumed all of the lint out of the cabinet.",
    parts: [],
    tip: "Make an inside cleaning part of your dryer’s regular upkeep, especially if it runs most days or you have pets, since pet hair adds to the lint.",
    photos: [
      ["cover", "Before", "Heavy lint around the blower and motor"],
      ["2", "Before", "Lint packed beneath the drum"],
      ["1", "During", "Vacuuming the lint out of the dryer cabinet"],
    ],
  },
];

export const JOB_LOG: JobLogEntry[] = JOBS.map(({ town, photos, ...job }) => ({
  ...job,
  town: town ?? AREA,
  technician: BYLINE,
  cover: `/images/jobs/${job.slug}/cover.webp`,
  photos: photos.map(([file, tag, caption]) => ({ src: `/images/jobs/${job.slug}/${file}.webp`, tag, caption })),
}));

/** Appliance chips on the Recent Jobs page (groups with no jobs are hidden). */
export const JOB_FILTERS: JobFilter[] = [
  { id: "refrigerator", label: "Refrigerators", appliances: ["refrigerator", "icemaker"] },
  { id: "washer", label: "Washers", appliances: ["washer"] },
  { id: "dryer", label: "Dryers", appliances: ["dryer"] },
  { id: "dishwasher", label: "Dishwashers", appliances: ["dishwasher"] },
  { id: "cooking", label: "Ranges & Ovens", appliances: ["range", "oven", "cooktop"] },
  { id: "disposal", label: "Disposals", appliances: ["disposal"] },
];

export const getJob = (slug: string) => JOB_LOG.find((job) => job.slug === slug);

/** A job's cover photo as a page image, with the job named in the alt text. */
export const jobPhoto = (job: JobLogEntry) => ({ url: job.cover, alt: `${job.title} in ${job.town}` });

const STOCK_PHOTO = {
  url: "/images/photos/hero-technician-washer.jpg",
  alt: "Appliance repair in progress on a front-load washer",
} as const;

/** Hero photo of a page: its first real job, or the stock photo when it has none. */
export const heroPhoto = (job?: JobLogEntry) => (job ? jobPhoto(job) : STOCK_PHOTO);

/** Same appliance first, then same brand, then the rest (curated order breaks ties). */
/**
 * Same appliance and brand first. Ties go to the jobs that follow this one in the log, so related links spread over
 * every job instead of always pointing at the first few.
 */
export function getRelatedJobs(job: JobLogEntry, count = 3) {
  const at = JOB_LOG.findIndex((other) => other.slug === job.slug);
  const distance = (other: JobLogEntry) => (JOB_LOG.indexOf(other) - at + JOB_LOG.length) % JOB_LOG.length;
  const score = (other: JobLogEntry) =>
    (other.appliance === job.appliance ? 2 : 0) + (job.brand && other.brand === job.brand ? 1 : 0);
  return JOB_LOG.filter((other) => other.slug !== job.slug)
    .sort((a, b) => score(b) - score(a) || distance(a) - distance(b))
    .slice(0, count);
}

/** Services without jobs of their own borrow these appliances' jobs. */
const STAND_INS: Record<string, string[]> = { cooktop: ["range", "oven"] };

/** Up to `count` jobs for a service page; `related` is true when they come from a stand-in appliance. */
export function getServiceJobs(appliance: string, count = 3) {
  const own = JOB_LOG.filter((job) => job.appliance === appliance);
  if (own.length) return { jobs: own.slice(0, count), related: false };
  const stand = STAND_INS[appliance] ?? [];
  return { jobs: JOB_LOG.filter((job) => stand.includes(job.appliance)).slice(0, count), related: true };
}
