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
      "The heating element had burned out, and a thick layer of lint had built up under the drum and around the blower housing. The blower pulls air across the element and through the drum. When lint chokes that airflow, parts of the coil run hotter than others until one spot burns through. After that the drum keeps turning, but the dryer makes no heat.",
    repair:
      "We installed a new heating element and cleaned the inside of the dryer before reassembly: packed lint out of the blower wheel and housing, the internal air passages cleared and the cabinet floor vacuumed. This repair came with a 180-day warranty.",
    parts: ["Heating element"],
    tip: "Cleaning the lint screen after every load helps, but some lint still gets past it and builds up inside the cabinet. If drying times start to creep up, have the inside of the dryer cleaned before the heater fails.",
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
    problem:
      "The fresh food compartment of the French-door refrigerator was getting warm, and it was no longer cooling the way it should.",
    diagnosis:
      "On some Samsung models, the defrost system design can let frost build up over time near the top of the evaporator coil. Here the ice grew until it blocked the evaporator fan. The fan could not circulate cold air through the compartment, so the temperature there climbed.",
    repair:
      "We fully defrosted the evaporator, cleared the ice away from the fan and cleaned the area. The fan could spin freely again, which restored airflow and normal cooling in the fresh food compartment. No parts needed replacing.",
    parts: [],
    tip: "If the fresh food side starts to warm, check that food is not blocking the air vents inside. If warm spots keep coming back, have the evaporator area checked for frost, because ice can quietly choke off the airflow.",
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
      "Water leaked from the front of a GE front-load washer during the wash cycle. We replaced the door boot seal with a genuine GE part and seated it evenly.",
    problem:
      "Water was leaking from the front of the washer during the wash cycle and collecting on the floor below the door.",
    diagnosis:
      "We traced the leak to the door boot seal, the blue rubber gasket that presses against the door glass. This gasket keeps water inside the drum while the washer tumbles. When it wears out or no longer sits tight against the glass, water can escape around the door opening and run onto the floor.",
    repair:
      "We removed the front panel and the old gasket, then fitted a genuine (OEM) GE replacement onto the tub. After reinstalling the panel, we secured the outer edge of the gasket around the door opening so it sat evenly against the glass. This repair came with a 180-day warranty.",
    parts: ["Door boot seal"],
    tip: "Every so often, look over the rubber door seal for tears, trapped debris or stuck-on residue. Wiping it and keeping the area clean helps the glass meet the rubber evenly, which is what keeps the water inside.",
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
      "A Whirlpool dryer stopped heating. A thermal cutoff bypassed in an earlier repair let the element burn out. We replaced the bad parts and restored the cutoff.",
    problem:
      "The electric dryer stopped heating after its heating element burned out. When we opened it up, the heater wiring turned out to have been altered in an earlier repair.",
    diagnosis:
      "Someone had bypassed the heater’s thermal cutoff during an earlier repair. That device exists to cut power if the heater overheats. When the thermostat failed, the heater temperature climbed, and with the cutoff bypassed nothing interrupted the power. The element kept overheating until it burned out. Replacing the element alone would have left a bad thermostat and unsafe wiring.",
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
      "A Samsung front-load washer drained too slowly and finally showed a 5E error. We removed the front panel in a tight closet and replaced the drain pump.",
    problem:
      "The washer passed our first diagnostic tests with no error. With a full tub, though, the water left the drum much more slowly than it should. Eventually the display showed a 5E drain error.",
    diagnosis:
      "The drain pump was still running, which made the fault easy to miss in a quick test. A weak pump can spin and still move too little water. With a full tub to empty, this one could not keep up, so the washer never finished draining or began the final spin. That slow flow is what triggers a drain error code on many washers.",
    repair:
      "The dryer sat stacked above the washer in a narrow laundry closet, so we removed the washer’s front panel to reach the pump at the base. We replaced the failing drain pump, put the panel back and reassembled the unit. This repair came with a 180-day warranty.",
    parts: ["Drain pump"],
    tip: "A washer that finishes a small test load can still struggle with a full tub. If clothes come out sitting in water or drain times keep growing, have the drain pump checked before the washer stops mid-cycle.",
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
    problem:
      "This built-in side-by-side refrigerator and freezer was no longer cooling properly. Both sections depend on one sealed refrigeration system, so a fault there affects the whole unit.",
    diagnosis:
      "Corrosion had eaten into the evaporator coil and caused a refrigerant leak. The evaporator is the part inside the freezer that absorbs heat from the air. Once refrigerant escapes, the coil cannot pull heat out of the cabinet, and cooling drops. A leaking coil cannot be trusted to hold a charge, so it needed replacing.",
    repair:
      "We opened the sealed-system compartment at the top and exposed the evaporator inside the freezer. We replaced the corroded coil with a genuine Sub-Zero evaporator, pulled a vacuum on the sealed system, then charged it with refrigerant using manifold gauges. This repair came with a one-year warranty.",
    parts: ["Evaporator coil"],
    tip: "A built-in refrigerator that slowly loses its cooling can point to a refrigerant leak. Leaks tend to grow, so having the sealed system checked early can keep a small problem from turning into a bigger one.",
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
      "A failed condenser fan motor was the cause. Without airflow across the condenser coil, the high-pressure side of the system could not release heat fast enough. The compressor overheated, and its thermal protector shut it off. With the compressor stopped, the evaporator on the low-pressure side warmed up and the temperature inside rose.",
    repair:
      "We opened the machine compartment, removed the failed fan motor and replaced it with a genuine GE part. We also cleaned the condenser coil so air could flow freely again. This repair came with a one-year warranty.",
    parts: ["Condenser fan motor"],
    tip: "Keep the coil area clear of dust and pet hair, and leave a little space behind the refrigerator for air to move. Good airflow helps the condenser release heat and keeps the compressor from working harder than it should.",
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
      "We opened an LG gas dryer for service and found lint around the burner. We vacuumed beneath the drum and cleared the burner area and cabinet.",
    problem:
      "When we opened this LG gas dryer for service, we found lint built up around the burner, in a spot that cannot be seen from outside the machine.",
    diagnosis:
      "Lint collected around the gas burner and beneath the drum, out of sight inside the cabinet. Even if you clean the lint screen after every load, some lint can still get past it. Lint near the burner can ignite. A fire that starts inside the dryer can damage its wiring and other components, then spread beyond the appliance into the home.",
    repair:
      "With the dryer opened up, we vacuumed the lint from beneath the drum and cleared it from around the burner. We finished with the burner area clear and the cabinet clean. No parts were replaced. Cleaning removes the lint that routine filter cleaning leaves behind.",
    parts: [],
    tip: "Clean the lint screen after every load, but know it does not catch everything. Regular cleaning of the inside of the dryer helps reduce fire risk, because lint near a gas burner is a hazard that cannot be seen from outside.",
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
      "The disposal made noise when switched on, but it no longer ground up food scraps. Waste stayed in the sink instead of being cleared down the drain.",
    diagnosis:
      "Corrosion inside the unit was keeping the grinding plate from turning freely. The plate does the work of breaking food into small pieces. When rust and buildup lock it up, the motor can still run and make noise, but nothing gets ground.",
    repair:
      "We removed the corroded disposal from under the sink and installed a new unit in its place. The replacement includes a one-year warranty.",
    parts: ["New garbage disposal"],
    tip: "Watch for rust marks or damp spots on and around the disposal under the sink. Moisture can be an early sign of corrosion, and catching it early gives you time to plan a replacement before the unit stops grinding.",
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
      "We checked the drying system and found everything working except the control board. We tested the board with a multimeter, and its heater relay was not functioning. A relay is an electric switch on the board. When the heater relay does not close, power may never reach the heating circuit, so there is no heat or steam.",
    repair:
      "We took the control board out of the door and replaced it with a new one. Because the fault was on the board, the rest of the drying system did not need to change. This repair comes with a one-year warranty.",
    parts: ["Control board"],
    tip: "If dishes come out wet and the dishwasher never feels warm at the end of a cycle, the heating circuit may not be getting power. Check that the rinse aid is filled first, then have the control checked if the dishes are still wet.",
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
    problem:
      "The built-in refrigerator could not keep its usual cold temperature. It was working, but it was struggling to stay cold.",
    diagnosis:
      "The sealed system was low on refrigerant. The cooling system is a closed loop, so refrigerant that runs low usually points to a leak somewhere in the coil or tubing. We removed the evaporator cover in the freezer, checked the coil and tubing, and connected manifold gauges to read the system.",
    repair:
      "We brought the refrigerant charge back to the proper level and added a leak sealant certified for sealed refrigeration systems. So far the homeowner has been able to avoid a more expensive sealed-system repair. No parts were replaced on this visit.",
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
      "The glass cooktop on a Samsung electric range was cracked. We installed a new glass top and tested every burner to confirm each one heats properly.",
    problem:
      "The glass cooktop on this Samsung electric range was cracked. A crack in the glass can let spills and moisture reach the parts underneath, which is why a cracked top is more than a cosmetic problem.",
    diagnosis:
      "A cracked glass top should not be used. Spills can reach the heating elements and wiring underneath, and a crack can spread with heat and daily use. Replacing the glass is the safe fix.",
    repair:
      "We replaced the glass cooktop and installed the new glass top on the range. Once it was in place, we switched the burners on and tested them. All of the burners were heating on the new glass.",
    parts: ["Glass cooktop"],
    tip: "Stop using a range as soon as you see a crack in the glass top. Spills can reach the elements and wiring underneath. If you can do it safely, switch the range off at the breaker until the glass is replaced.",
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
      "An LG dishwasher was not washing dishes. We pulled it out, tipped it to reach the base and replaced the circulation pump, then reinstalled the unit.",
    problem: "Dishes were coming out of the dishwasher without being properly washed.",
    diagnosis:
      "The circulation pump at the base of the dishwasher pushes water through the spray arms. Without enough force from that pump, the spray arms cannot wash well, and the dishes come out dirty. To check it, we pulled the dishwasher out of its space and tipped it back to reach the pump at the bottom.",
    repair:
      "We replaced the circulation pump with a new one while the dishwasher was pulled out and tipped. Then we reinstalled the dishwasher in its space. With a working pump, water can again move through the spray arms with the force needed to wash a load.",
    parts: ["Circulation pump"],
    tip: "If dishes come out dirty even though the spray arms are clear and the filter is clean, the problem may be inside the dishwasher at the pump. Running more cycles will not fix a part that has failed.",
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
      "A Maytag electric oven’s bake element had failed. We removed the oven floor and replaced the hidden element with a genuine OEM part, with a 180-day warranty.",
    problem:
      "The bake element in this electric oven had failed. The bake element is the main heater that warms the oven from below, so the oven could not do its normal baking.",
    diagnosis:
      "On this oven the bake element is hidden under the oven floor, so it cannot be seen or reached from inside the cavity. Bake elements work like a heavy coil. They get very hot every time you preheat, and over the years that heat and cycling can wear one out. We removed the oven floor to reach it.",
    repair:
      "We replaced the failed bake element under the oven floor with a genuine OEM part. After that the oven was back in service and the range was ready to use. The repair is covered by a 180-day warranty.",
    parts: ["Bake element"],
    tip: "A bake element that is failing can leave an oven slow to heat or unable to heat at all. If your oven stops heating from the bottom, turn it off and have it checked rather than trying to pry up the floor panel.",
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
      "An LG front-load washer was not draining. We opened the cabinet to reach the drain pump at the base and replaced it with a new pump.",
    problem:
      "The LG front-load washer in the laundry room was not draining. A washer that will not drain usually cannot finish its cycle, and the clothes inside stay wet.",
    diagnosis:
      "The drain pump pushes water out of the washer and into the drain hose. When the pump stops working, the water has nowhere to go. A blocked drain filter can look the same, so it is worth checking on many washers. Here the pump itself had to be replaced.",
    repair:
      "We opened up the washer to reach the drain pump, took out the old pump and fitted a new drain pump in its place.",
    parts: ["Drain pump"],
    tip: "Before assuming the pump has failed, check the drain filter, which on many front-loaders sits behind a small door at the lower front. Standing water after a cycle, slow draining or a humming sound without draining are common warning signs.",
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
    problem:
      "The built-in French-door refrigerator stopped cooling. Food in both the fresh food and freezer sections was no longer being kept cold.",
    diagnosis:
      "The system was low on refrigerant. Refrigerant is the fluid that picks up heat from inside the compartments and carries it away. With too little of it in the loop, the evaporator cannot absorb enough heat, and the inside warms up. We emptied the freezer, took off the evaporator panel and inspected the coil and fan.",
    repair:
      "With the freezer cleared for service, we used manifold gauges to bring the refrigerant charge back to the proper level. We then added a leak sealant certified for sealed refrigeration systems. The refrigerator resumed cooling, and the homeowner avoided a more expensive repair for now.",
    parts: [],
    tip: "Warm food, weak cooling or a freezer that no longer holds its cold can be early signs of low refrigerant. Note when it started and whether it is getting worse, because that history helps track down a slow leak.",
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
    symptom: "Dryer ran but gave no heat",
    summary:
      "A Whirlpool electric dryer was not heating. We tested the heating circuit and replaced the heating element with a genuine Whirlpool factory-certified part.",
    problem: "The electric dryer was not heating, so clothes stayed wet no matter how long the cycle ran.",
    diagnosis:
      "We opened the dryer to reach the heater housing and tested the heating circuit with a multimeter. In an electric dryer, the heating element is a coil of wire that glows hot while air flows past it. When the element or its circuit can no longer carry current, the drum may still turn, but no heat is made. The test pointed us to the heating element.",
    repair:
      "We removed the old heating element and installed a new one in its place. The new part came in a box labeled Whirlpool Corporation Factory Certified Parts. We use only OEM parts, never aftermarket, so the dryer is fixed with the part it was built for.",
    parts: ["Heating element"],
    tip: "Genuine OEM parts are made to match the original part’s fit and electrical rating. Aftermarket parts can look the same but may differ in size or specs. When you book a repair, ask which kind of part will be used.",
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
      "One of the surface burners on a GE electric range with a glass cooktop had failed. We raised the glass top, replaced the surface element and tested it.",
    problem:
      "One of the surface burners on this electric range had failed. The range has a glass cooktop, so the burner element is hidden underneath the glass and cannot be reached from above.",
    diagnosis:
      "The failed burner was a radiant surface element, the coil that sits under the glass and glows red to heat the pan. On a glass cooktop these elements can wear out over time, and when one does, that burner stops working while the others may keep going. We raised the glass top to expose the elements underneath.",
    repair:
      "With the glass cooktop raised and the elements exposed, we replaced the failed surface element with a new one. We then tested it. The new element glowed red after the repair, so the burner was heating again.",
    parts: ["Surface element"],
    tip: "If one burner on a glass cooktop stops heating while the others work, the element may be the cause. Do not lift or force the glass top yourself, since the elements underneath are wired to the range.",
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
      "A Maytag refrigerator ice maker was freezing up. We removed the ice maker for inspection and replaced the water inlet valve behind the rear panel.",
    problem:
      "The ice maker in this Maytag refrigerator was freezing up. An ice maker relies on a steady, measured flow of water, so a freeze-up can point to a problem somewhere in the water supply.",
    diagnosis:
      "We removed the ice maker assembly from its compartment for inspection. The repair came down to the water inlet valve behind the rear panel. On many models, a worn inlet valve can drip or fill poorly, and that extra water can freeze in the fill tube or around the ice maker.",
    repair:
      "We replaced the water inlet valve. The new valve went in behind the rear panel, and we made up the water line connections to it. The ice maker assembly, which we had taken out for inspection, then went back into its compartment.",
    parts: ["Water inlet valve"],
    tip: "If ice builds up around the ice maker, do not chip at it with a knife or other sharp tool. Switch the ice maker off and let it thaw first, because sharp tools can damage plastic parts and water lines.",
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
      "A clogged drain filter was the problem on a Samsung FlexWash washer. We pulled a sock, clothing tags and other small items out and cleaned the filter.",
    problem:
      "The drain filter on this Samsung FlexWash washer was clogged. FlexWash is a front-load washer with a small second washer mounted on top. A clog in the filter can slow or stop draining.",
    diagnosis:
      "The filter was packed with a sock and lint, and more socks, clothing tags and small items came out of it. A blocked drain filter slows or stops draining, because water cannot pass through it. Small items can slip past the door seal and end up there.",
    repair:
      "We cleared the filter, pulled out the socks, tags and small items, and cleaned it before putting it back. No parts were replaced, because the blockage was the whole problem.",
    parts: [],
    tip: "Zip small items such as socks into mesh bags and check pockets before each load. Coins, tags and other bits can slip past the door seal and end up in the drain filter, so a quick look inside now and then helps.",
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
      "An LG side-by-side refrigerator stopped cooling. We removed the freezer rear panel to reach the evaporator fan and replaced the evaporator fan motor.",
    problem:
      "This LG side-by-side refrigerator had stopped cooling. When a fridge warms up, the compressor is not always the cause, so the first job is working out where the cold air is being lost.",
    diagnosis:
      "The evaporator fan moves cold air from the evaporator coil through the freezer and into the fresh-food side. When the fan stops, a refrigerator can warm up even while the compressor keeps running. On this job, the evaporator fan motor was the part that needed replacing.",
    repair:
      "We removed the freezer rear panel to reach the evaporator fan, then replaced the evaporator fan motor. Once the new motor was in, we put the freezer back together with the rear panel secured in place.",
    parts: ["Evaporator fan motor"],
    tip: "A new buzzing or scraping noise from the freezer, or food that warms up while the fridge still seems to run, can point to a fan problem. Keep the vents inside free of packages so cold air can move.",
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
      "The ice maker in a Samsung refrigerator door stopped making ice. Ice had built up in its compartment, so we cleared the buildup and left it clear.",
    problem: "The ice maker in the refrigerator door stopped working and was no longer making ice.",
    diagnosis:
      "We looked inside the ice maker compartment in the door and found ice built up in the bottom of it. On many Samsung French-door models, frost and ice buildup in that door compartment is a common reason the ice maker stops. Once ice packs up in that space, the ice maker can no longer work the way it should.",
    repair:
      "We cleared the ice buildup from the compartment in the door. When we finished, the compartment was clear. No parts were replaced on this job, because removing the buildup was the repair.",
    parts: [],
    tip: "If your door ice maker stops, look inside the compartment for ice stuck together at the bottom. Avoid chipping at it with knives or other sharp tools, since they can crack the plastic around it.",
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
      "The oven on a premium induction electric range needed a new temperature sensor. We pulled the range out, removed the rear panel and replaced the sensor.",
    problem:
      "The oven on this premium induction electric range needed a new temperature sensor. The range was installed in the kitchen, so the first step was getting safe access to the back of it.",
    diagnosis:
      "The oven temperature sensor tells the control how hot the oven is, so the control knows when to turn the heat on and off. When a sensor starts to fail, an oven can run at the wrong temperature or show an error code. On this range, the sensor was the part that needed replacing.",
    repair:
      "We pulled the range out and removed the rear panel to reach the sensor. Then we replaced the oven temperature sensor, refitted the panel and slid the range back into place. Afterward the range was back in use in the kitchen.",
    parts: ["Oven temperature sensor"],
    tip: "If an oven bakes unevenly or runs hotter or cooler than the dial says, a sensor may be involved. An oven thermometer set on the middle rack can help you spot a pattern between the setting and the real heat.",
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
      "A GE top-freezer refrigerator had a defrost problem. We repaired the defrost issue and also replaced the evaporator fan motor behind the freezer panel.",
    problem:
      "This GE top-freezer refrigerator had a defrost problem in the freezer, where the evaporator coil sits behind the rear panel.",
    diagnosis:
      "We removed the rear evaporator cover in the freezer to reach the evaporator and the defrost components. When defrost fails, frost can cover the evaporator and block airflow. The evaporator fan moves cold air from the freezer into the fresh-food section, so a weak fan can leave that section warm. We worked on both the defrost system and the fan.",
    repair:
      "We repaired the defrost issue. We also replaced the evaporator fan motor, which was an additional repair on this job. Fixing both parts of the system helps the cold air move through the refrigerator the way it was designed to.",
    parts: ["Evaporator fan motor"],
    tip: "Frost that builds up on the back wall of the freezer can be a sign of a defrost problem. If the fresh-food section starts to warm while the freezer still feels cold, the airflow between them may be the cause.",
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
      "A blocked drain filter was the problem on an LG front-load washer on a pedestal. We removed the blockage and cleaned the filter and the pump housing.",
    problem:
      "This LG front-load washer, which sits on a pedestal, had a blocked drain filter. A blockage in that spot can slow or stop draining and make the drain pump work harder.",
    diagnosis:
      "Small items such as socks, coins and hair ties can get past the drum and collect in the drain filter. To reach the drain system, we took off the front panel. We then pulled the drain pump and filter housing out of the washer to get at the blockage.",
    repair:
      "We removed the blockage and cleaned both the drain filter and the pump housing. No parts were replaced on this job, because clearing and cleaning the drain system was the whole repair.",
    parts: [],
    tip: "Most LG front-loaders have a drain filter behind a small access door at the lower front. Checking it every few months helps you catch coins, socks and hair ties before they build up into a blockage.",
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
      "The drum of an Electrolux front-load washer would not spin. We exposed the drum pulley, replaced the drive belt and set the washer back in place.",
    problem:
      "The drum on this Electrolux front-load washer would not spin. On many washers with this fault, the machine can still fill and drain, so the problem becomes obvious at the spin stage.",
    diagnosis:
      "A drive belt links the motor to the drum pulley. When the belt slips or breaks, the motor can run while the drum stays still, even though the washer can still fill and drain. That is why the belt is one of the first things to check when a drum won’t spin.",
    repair:
      "We exposed the drum pulley and fitted a new drive belt around it. With the belt in place, we returned the washer to its spot and the job was done.",
    parts: ["Drive belt"],
    tip: "A squeal or burning-rubber smell during a spin, or a washer that fills and drains but never spins, can point to belt wear. Avoid overloading the drum, since heavy loads put extra strain on the belt.",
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
    summary:
      "We found heavy lint around the blower and motor and packed under the drum of a dryer, then vacuumed it out of the cabinet as routine dryer maintenance.",
    problem:
      "This job is a reminder to maintain your dryer regularly. When we opened the cabinet, we found heavy lint around the blower and motor, and more lint packed beneath the drum.",
    diagnosis:
      "A lint screen catches most lint, but not all of it. The rest can slip past and settle around the blower, the motor and the drum. Lint inside the cabinet can slow airflow, which often shows up as longer drying times. It is also a fire risk, because it can pile up near hot parts.",
    repair:
      "We vacuumed the lint out of the cabinet, working around the blower and motor and beneath the drum. Nothing was replaced on this job. The work was a cleaning of the inside of the dryer.",
    parts: [],
    tip: "Empty the lint screen after every load, and plan a deeper cleaning inside the cabinet on a regular schedule. Warning signs include longer drying times, clothes that come out hot but still damp, or a cabinet that feels hot to the touch.",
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
export function getRelatedJobs(job: JobLogEntry, count = 3) {
  const score = (other: JobLogEntry) =>
    (other.appliance === job.appliance ? 2 : 0) + (job.brand && other.brand === job.brand ? 1 : 0);
  return JOB_LOG.filter((other) => other.slug !== job.slug)
    .sort((a, b) => score(b) - score(a))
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
