/**
 * Background for each job page (2026-12-13): why this kind of failure happens and the signs to watch for.
 * General appliance knowledge only; every fact about the job itself stays in `jobs.ts`. `guide` is the written
 * article that goes deeper (internal link).
 */
export type JobExplainer = { why: string; signs: string[]; diy: string; guide: string };

export const JOB_EXPLAINERS: Record<string, JobExplainer> = {
  "whirlpool-dryer-not-drying-clothes": {
    why: "An electric dryer heats air with a coil and pulls it through the drum with a blower. That airflow keeps the coil within its working temperature. When lint packs the blower housing or the vent, the air slows, the coil runs hotter than it should, and over time a spot on it weakens and breaks. The drum still turns because the motor is on a separate circuit, so the dryer seems to work, but nothing heats.",
    signs: [
      "Clothes need two or three cycles to dry",
      "The drum turns, but the air inside stays cool",
      "The top of the dryer feels unusually hot during a cycle",
      "Lint collects around the door seal or behind the dryer",
    ],
    diy: "Partly: you can clean the lint screen and check that air blows strongly from the outside vent while the dryer runs; testing and replacing the heating element means opening a 240-volt appliance, so leave that to a technician.",
    guide: "dryer-not-heating",
  },
  "samsung-refrigerator-evaporator-ice": {
    why: "Many Samsung French-door refrigerators cool the fresh food section with its own evaporator coil and fan, behind the rear panel of that section, separate from the freezer's. A defrost heater melts the frost off the coil on a schedule. If a defrost cycle does not clear all of it, a little frost stays behind each time and slowly turns into a block of ice. On some Samsung models, the design of the defrost system can let frost build up this way over time. Once the ice reaches the evaporator fan, cold air stops moving through the fresh food section, while the freezer, which has its own coil, keeps working normally.",
    signs: [
      "The fresh food section warms up while the freezer still feels cold",
      "Frost or ice behind the vents on the back wall of the fresh food section",
      "A scraping or ticking sound from the fan behind that rear panel",
      "Water dripping under the crisper drawers after the ice melts",
    ],
    diy: "Partly: a full manual defrost, with the refrigerator unplugged and the doors open for many hours, can bring the cooling back for a while. If the ice returns, a defrost part needs testing by a technician.",
    guide: "refrigerator-not-cooling",
  },
  "ge-washer-leaking-door-seal": {
    why: "A front-load washer keeps water in with a rubber door boot that presses against the glass. The boot flexes every time the drum tumbles, and coins, underwire and zippers can wear or nick it. Detergent residue and mold also make the rubber harden over the years. Once the boot has a tear or no longer seals evenly, water escapes at the bottom of the door during the wash or spin.",
    signs: [
      "Water on the floor in front of the washer after a cycle",
      "A tear, crack or flattened spot in the rubber at the door",
      "Mold or black residue in the folds of the seal",
      "A leak that is worst during the spin cycle",
    ],
    diy: "No, not easily: replacing a door boot means taking off the front panel and the clamps that hold the seal at the door and around the drum opening. Before you call, check that nothing, such as a sock, is caught between the seal and the glass.",
    guide: "repair-or-replace",
  },
  "whirlpool-dryer-bypassed-thermal-cutoff": {
    why: "Dryers guard against overheating in layers. A cycling thermostat switches the heater on and off during normal drying, and a high-limit thermostat and a thermal cutoff or fuse stand behind it in case it fails. A thermal cutoff works only once: when it blows, the dryer has overheated, often because of a blocked vent or a failed thermostat. Bypassing the blown part with a jumper wire brings the heat back, but it leaves that cause in place and removes the protection meant to catch it.",
    signs: [
      "The dryer stopped heating soon after an earlier repair",
      "A burning smell or scorch marks near the back of the dryer",
      "Clothes that come out hotter than usual before the heat stops",
      "Wires joined around a small part near the heater housing",
    ],
    diy: "Partly: you can check that air blows strongly from the outside vent and that both halves of the dryer's breaker are on. Testing the thermostats and the thermal cutoff takes a meter and access inside the cabinet, which is a technician's job.",
    guide: "dryer-not-heating",
  },
  "samsung-washer-not-draining-5e-error": {
    why: "A washer gives its drain pump a set amount of time to empty the tub. If the water is not out in time, the control stops the cycle and shows a drain error, such as 5E or 5C on Samsung. Drain pumps can wear gradually, moving less water each year before they stop altogether. A clogged drain filter or a kinked hose slows the water in the same way and triggers the same error.",
    signs: [
      "Clothes come out heavier and wetter than they used to",
      "Water stays in the drum longer at the end of the wash",
      "A 5E or 5C code, sometimes only on large loads",
      "The pump hums but the water level drops slowly",
    ],
    diy: "Partly: with the washer unplugged and towels down, you can clean the drain filter behind the small door at the bottom front and check the drain hose for kinks. If the 5E code still comes back, the pump needs testing by a technician.",
    guide: "washer-not-draining",
  },
  "sub-zero-refrigerator-evaporator-leak": {
    why: "A refrigerator moves heat with refrigerant that circulates in a sealed loop. The refrigerant is not used up, so a low charge means a leak. The evaporator is the coil inside the freezer that absorbs heat from the air, and over many years moisture and contaminants can corrode its thin metal until pinholes form. As refrigerant escapes, the coil absorbs less heat and the refrigerator cools less and less. On a built-in refrigerator, a sealed-system repair usually costs far less than replacing the unit and the cabinetry around it.",
    signs: [
      "The refrigerator runs almost all the time but never gets cold enough",
      "Both sections slowly lose cooling over weeks or months",
      "Uneven frost on the evaporator, or no frost where there used to be some",
      "A faint hissing sound near the freezer coil",
    ],
    diy: "No: work on refrigerant, leaks or the evaporator coil has to be done by an EPA 608 certified technician. What you can do is keep the condenser clean and make sure the doors seal.",
    guide: "refrigerator-not-cooling",
  },
  "ge-refrigerator-condenser-fan-motor": {
    why: "The condenser coil releases the heat the refrigerator pulls out of the food compartments, and a small fan next to the compressor draws room air across it. That fan runs whenever the compressor runs, so after years of use its motor can wear out until it slows or stops. Dust and pet hair on the coil cut the airflow too, even when the fan still works, and make the whole system run hotter.",
    signs: [
      "The refrigerator warms up and then cools again in cycles",
      "The back or bottom of the refrigerator feels hotter than usual",
      "No fan noise near the compressor while it runs",
      "Clicking from the back as the compressor tries to restart",
    ],
    diy: "Partly: you can check whether the condenser fan near the compressor spins while the refrigerator runs. If it does not, replacing the motor is best left to a technician, who can also check that the compressor was not harmed by overheating.",
    guide: "refrigerator-not-cooling",
  },
  "lg-gas-dryer-lint-cleaning": {
    why: "Lint is made of fine fibers that burn easily, and the lint screen does not catch all of it. In a gas dryer, the fibers that get past it can settle around the burner, where the flame is, as well as around the blower and under the drum. Lint near the burner can ignite, and a fire that starts inside the dryer can damage its wiring and other parts, then spread beyond the appliance into the home. The same buildup also slows the airflow, so drying takes longer.",
    signs: [
      "Drying times have crept up over the past months",
      "A burning or hot smell during a cycle",
      "Lint visible around the front panel or under the dryer",
      "The outside vent flap barely opens while the dryer runs",
    ],
    diy: "Partly: you can clean the lint screen after every load and the vent duct at least once a year. Cleaning around the burner means opening a gas appliance with the gas shut off, which is a job for a technician.",
    guide: "dryer-vent-cleaning",
  },
  "garbage-disposal-not-spinning": {
    why: "A disposal grinds food with a spinning plate that throws scraps against a grinding ring. Water and food acids sit inside the unit every day, and over the years rust and buildup can form around the plate. At first the disposal jams more often; eventually the plate seizes. The motor still gets power, so it hums or makes noise, but it cannot turn the plate.",
    signs: [
      "Humming or buzzing with no grinding",
      "The reset button trips again and again",
      "Rust on the bottom or sides of the unit",
      "Water draining slowly through the disposal",
    ],
    diy: "Partly: with the power to the disposal off, try turning the plate from below with a 1/4-inch hex key, then press the reset button. If the plate will not budge, the disposal usually needs replacing.",
    guide: "garbage-disposal-not-working",
  },
  "whirlpool-dishwasher-not-drying": {
    why: "Many dishwashers dry with a heating element, and the control board switches that heater on through a relay, a small electric switch on the board. If the relay fails, the board can run every other part of the cycle normally while the heater never gets power, so nothing warms the dishes during the dry. A failed heating element or high-limit thermostat causes the same symptom, so the heating circuit has to be tested part by part to find the fault.",
    signs: [
      "Dishes are wet at the end of every cycle, not just plastics",
      "No steam when you open the door right after the cycle",
      "No change when you turn on the heated dry option",
      "The dishes are cool to the touch at the end of the cycle",
    ],
    diy: "Partly: make sure the rinse aid dispenser is full, because an empty one also leaves dishes wet. If that changes nothing, the heater and control board need testing with a meter behind the panels, which is a technician's job.",
    guide: "repair-or-replace",
  },
  "ge-monogram-refrigerator-not-cooling": {
    why: "Refrigerant circulates in a closed loop and is not used up, so a refrigerator that is low on it has a leak somewhere in the coil or tubing. Slow leaks can take months to show, because cooling drops only a little at a time, and the leak itself is often too small to see.",
    signs: [
      "The refrigerator runs longer and longer to stay cold",
      "Temperatures that drift up even with clean coils and working fans",
      "Little or no frost on the evaporator coil",
      "Food in the fresh food section spoiling faster than usual",
    ],
    diy: "No: anything involving refrigerant or the sealed system has to be done by an EPA 608 certified technician. Before you call, check that the condenser coils are clean, the vents inside are not blocked and the doors seal.",
    guide: "refrigerator-not-cooling",
  },
  "samsung-range-glass-cooktop": {
    why: "Glass-ceramic cooktops handle high heat, but a hard impact, a heavy pot dropped on an edge or a sudden temperature shock can crack them. Once there is a crack, heat and daily use can make it spread, and spills can run through to the elements and wiring underneath.",
    signs: [
      "A visible crack or chip anywhere on the glass",
      "Spills seeping under the edge of the cooktop",
      "A burner that heats unevenly near a crack",
      "Sparking or a burning smell near a damaged area",
    ],
    diy: "No: replacing the glass means disconnecting the wiring under the cooktop, so it is a job for a technician. Until then, stop using the cooktop, and switch the range off at the breaker if spills have reached underneath.",
    guide: "repair-or-replace",
  },
  "lg-dishwasher-circulation-pump": {
    why: "Most dishwashers have two pumps: a drain pump that empties the tub and a circulation pump that pushes water through the spray arms during the wash. If the circulation pump weakens or fails, the dishwasher still fills and drains, but the water reaches the spray arms with too little force to clean, so dishes come out dirty.",
    signs: [
      "Dishes come out with food still on them",
      "The dishwasher fills and drains but sounds quieter than usual",
      "Spray arms that barely move or do not move at all",
      "Detergent left undissolved in the dispenser or on dishes",
    ],
    diy: "Partly: clean the filter under the lower spray arm and rinse out the spray-arm holes, since a clog there also leaves dishes dirty. If that does not help, the pump needs testing, which usually means pulling the dishwasher out, a job for a technician.",
    guide: "repair-or-replace",
  },
  "maytag-oven-bake-element": {
    why: "The bake element is the main heater that warms the oven from below. It heats up and cools down every time the oven is used, and over the years that stress can break the wire inside. On older ovens the element sits on the oven floor, where you can see a break or a blister. Many newer ovens hide it under a smooth floor panel, which makes the oven easier to clean but means a failed element is invisible: nothing looks wrong inside, even when the oven no longer heats from below.",
    signs: [
      "The broiler works but baking does not",
      "The oven takes much longer to preheat than it used to",
      "Food cooks from the top but stays raw underneath",
      "On exposed elements, a visible break, blister or spot that does not glow",
    ],
    diy: "No, not when the element is hidden under the oven floor: reaching it means switching off the breaker and taking the floor out, which is a job for a technician.",
    guide: "oven-not-heating",
  },
  "lg-washer-drain-pump": {
    why: "The drain pump pushes water from the tub out through the drain hose. Pumps wear out with age, and an object that reaches the impeller or a long run against a blockage can damage one sooner. When the pump stops completely, the washer can neither drain nor spin.",
    signs: [
      "Water left in the drum at the end of a cycle",
      "An OE code on the display",
      "Humming from the bottom of the washer with no water moving",
      "The washer stops before the final spin",
    ],
    diy: "Partly: you can rule out a clogged drain filter, which causes the same symptoms, by cleaning it with the washer unplugged and towels down. If the filter is clear and the pump only hums or stays silent, the pump needs replacing by a technician.",
    guide: "washer-not-draining",
  },
  "viking-refrigerator-not-cooling": {
    why: "Refrigerant is the fluid that picks up heat inside the compartments and carries it out to the condenser. It circulates in a sealed loop and is never used up, so a low charge means some has escaped through a leak. As the charge drops, the evaporator absorbs less heat and the inside slowly warms up. Built-in refrigerators like Viking are usually worth repairing in place.",
    signs: [
      "The refrigerator runs nearly all the time",
      "Both sections slowly lose cooling",
      "Fans and coils check out, but it still will not get cold",
      "Uneven or missing frost on the evaporator coil",
    ],
    diy: "No: refrigerant work has to be done by an EPA 608 certified technician. You can rule out simpler causes first by making sure food is not blocking the vents and the condenser coil is clean.",
    guide: "refrigerator-not-cooling",
  },
  "whirlpool-dryer-heating-element": {
    why: "An electric dryer element is a long coil of resistance wire that glows hot every cycle. After years of heating and cooling, the wire can break, and once it does, the circuit is open and the dryer makes no heat at all. A tripped thermal cutoff or a worn-out cycling thermostat breaks that same heating circuit with the same result, so the element is not always the cause. (On this design the thermal fuse is wired to the motor, not the heater: when it goes, the drum does not turn at all.) Poor airflow from a clogged vent also shortens element life.",
    signs: [
      "The drum turns but the air stays cold from the start",
      "No heat on any heat setting",
      "Clothes still damp after a full cycle",
      "A tripped half of the dryer's double breaker",
    ],
    diy: "Partly: you can check both halves of the dryer's double breaker and make sure the vent blows strong air outside; testing and replacing the element means opening a 240-volt appliance, so leave that to a technician.",
    guide: "dryer-not-heating",
  },
  "ge-range-surface-element": {
    why: "On a glass-top range, each burner is a radiant element, a coil under the glass that glows red to heat the pan, with its own control switch. Elements wear out over time and can fail open, so one burner stops heating while the others work normally. The switch that controls it can also fail, which looks the same from the outside. Testing both with a meter shows which part has failed before anything is ordered.",
    signs: [
      "One burner stays cold while the others heat normally",
      "A burner that heats only on high or only on low",
      "Part of a burner glows while the rest stays dark",
      "The hot-surface light does not come on for that burner",
    ],
    diy: "No: testing and replacing a surface element or its switch means lifting the glass top with the power off at the breaker, which is a job for a technician.",
    guide: "repair-or-replace",
  },
  "maytag-ice-maker-freezing-up": {
    why: "An ice maker relies on a steady, measured flow of water. The water inlet valve opens for a few seconds to fill it, then closes. As a valve wears, it can drip after it closes or let in too much water. That extra water freezes in the fill tube or spills around the ice maker, and the ice builds up until the mechanism cannot turn.",
    signs: [
      "Ice built up around the ice maker or in the fill tube",
      "Cubes stuck together in a solid block",
      "Ice production that stops, then returns after a thaw, then stops again",
      "Icicles forming where the fill tube enters the freezer",
    ],
    diy: "Partly: make sure the freezer is set near 0°F, because a much colder setting can freeze the fill tube. If the ice maker keeps freezing up, the water inlet valve needs testing, and replacing it means working on the water line behind the refrigerator, a job for a technician.",
    guide: "ice-maker-not-working",
  },
  "samsung-flexwash-drain-filter-clog": {
    why: "In a front-load washer, socks and other small items can slip past the edge of the door seal and leave the drum with the water. The drain filter sits in front of the pump to catch them, and as items build up, the water drains more slowly until the washer stops with a drain error.",
    signs: [
      "Water draining slower than usual",
      "A drain error code partway through the cycle",
      "Clothes coming out wetter than normal",
      "A rattling sound from the bottom front of the washer",
    ],
    diy: "Yes, in most cases: the drain filter sits behind a small door at the bottom front. Unplug the washer, put a shallow pan and towels down, and unscrew the filter slowly to let the water out first.",
    guide: "washer-not-draining",
  },
  "lg-refrigerator-evaporator-fan-motor": {
    why: "In most side-by-side refrigerators, the cold is made in the freezer, and the evaporator fan pushes that cold air through a duct into the fresh food side. When the fan motor fails, the compressor keeps running and the freezer may stay colder for a while, but the fresh food section warms up quickly, which is why a warm refrigerator does not always mean a compressor problem. Fan motors wear out with age or get stopped by ice when the defrost system is not working, so a failed fan can also point to a defrost problem.",
    signs: [
      "The fresh food side warms up while the freezer stays colder",
      "No fan sound when you open the freezer door",
      "A squealing or clicking noise from behind the freezer panel before it stopped",
      "Frost building on the back wall of the freezer",
    ],
    diy: "Partly: you can open the freezer, press the door switch and listen for the fan. If it is silent, or there is thick frost on the back wall, the fan or the defrost system needs a technician.",
    guide: "refrigerator-not-cooling",
  },
  "samsung-ice-maker-not-working": {
    why: "On many Samsung French-door refrigerators, the ice maker sits in an insulated compartment in the fresh food door, with cold air ducted to it from the freezer. If warm, humid air gets into that compartment, frost and ice build up until the ice maker or the ice bucket can no longer move. That makes ice buildup in the door compartment a common reason these ice makers stop.",
    signs: [
      "No ice, or only a few cubes stuck together",
      "Frost or a layer of ice at the bottom of the door ice compartment",
      "Water dripping from the ice dispenser chute",
      "A fan or grinding noise from the door when the dispenser is used",
    ],
    diy: "Yes, for a one-time buildup: switch the ice maker off, empty the bucket and let the compartment thaw with the door open, with towels ready for the water. If the ice comes back soon, have the compartment's seal and air path checked.",
    guide: "ice-maker-not-working",
  },
  "induction-range-temperature-sensor": {
    why: "Even on an induction range, the oven below usually heats with elements and relies on a temperature sensor to tell the control how hot it is. The sensor is a probe in the back wall whose resistance changes with temperature. When it drifts or fails, the control gets the wrong reading and heats the oven to the wrong temperature.",
    signs: [
      "Food burning or undercooking at the set temperature",
      "Preheat that takes far longer than it used to",
      "An oven error code that points to the sensor",
      "An oven thermometer reading far from the set temperature",
    ],
    diy: "Partly: an oven thermometer on the middle rack shows how far off the oven runs, but testing and replacing the sensor is a job for a technician.",
    guide: "oven-not-heating",
  },
  "ge-refrigerator-defrost-evaporator-fan": {
    why: "A top-freezer refrigerator relies on one evaporator coil in the freezer and a fan that sends some of its cold air down to the fresh food section. A defrost heater, a thermostat and a timer or control regularly melt the frost off that coil. If any of those parts fails, frost grows until it blocks the fan and the vent, and the fan motor can wear out from the strain.",
    signs: [
      "A thick layer of frost on the back wall of the freezer",
      "The fresh food section warm, the freezer still cold",
      "Fan noise that changes, scrapes or stops",
      "Puddles under the crisper drawers after the frost melts",
    ],
    diy: "Partly: unplugging the refrigerator and leaving the freezer door open until the frost melts brings the cooling back for a while. If the frost returns, a defrost part has failed and needs testing by a technician.",
    guide: "refrigerator-not-cooling",
  },
  "lg-washer-drain-filter-clog": {
    why: "A drain filter does its job by holding on to whatever reaches it: coins, socks, hair ties and lint. Lint wraps around the larger items, so a few of them can grow into a solid plug, and smaller debris can work its way past into the pump housing behind the filter.",
    signs: [
      "Water left in the drum after the cycle",
      "An OE drain code on an LG washer",
      "Slow draining that gets worse over several loads",
    ],
    diy: "Usually yes, if the filter door at the bottom front is easy to reach and you unplug the washer and put towels down first. On a pedestal model where it is hard to get to, or if the water still will not drain, call a technician rather than forcing parts.",
    guide: "washer-not-draining",
  },
  "electrolux-washer-not-spinning": {
    why: "On belt-driven washers, the motor turns the drum through a belt and a large pulley on the back of the tub. A belt stretches and wears over time. When it slips, the drum turns weakly; when it breaks or comes off, the motor runs while the drum stays still. Because the washer can still fill and drain, a broken belt can look like a control problem until the cabinet is opened.",
    signs: [
      "The motor runs but the drum does not turn",
      "A burning rubber smell during the spin",
      "A squealing sound when the drum should speed up",
      "Clothes soaking wet at the end of the cycle",
    ],
    diy: "No: the belt sits inside the cabinet, so replacing it is a job for a technician. Before you call, redistribute the load and check that the door closes and locks, because an unbalanced load or an unlatched door can also stop the spin.",
    guide: "washer-not-spinning",
  },
  "dryer-lint-buildup-cleaning": {
    why: "The lint screen catches most lint, but not all of it. Fine fibers get past it and settle inside the cabinet, out of sight. As the layer grows, airflow drops, drying takes longer and parts run hotter than they should. Lint also burns easily, so a thick layer inside the cabinet is a fire risk.",
    signs: [
      "Drying times that have slowly increased",
      "The dryer cabinet or clothes feel very hot",
      "Lint around the dryer door, the front panel or the floor",
      "A dusty or burning smell while it runs",
    ],
    diy: "Only partly: the lint screen after every load and the vent duct once a year are yours to clean. Cleaning inside the cabinet means taking panels off, which is best done by a technician during a service visit.",
    guide: "dryer-vent-cleaning",
  },
};
