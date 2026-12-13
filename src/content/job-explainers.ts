/**
 * Background for each job page (2026-12-13): why this kind of failure happens and the signs to watch for.
 * General appliance knowledge only; every fact about the job itself stays in `jobs.ts`. `guide` is the written
 * article that goes deeper (internal link).
 */
export type JobExplainer = { why: string; signs: string[]; diy: string; guide: string };

export const JOB_EXPLAINERS: Record<string, JobExplainer> = {
  "whirlpool-dryer-not-drying-clothes": {
    why: "An electric dryer heats air with a coil and pulls it through the drum with a blower. Airflow keeps the coil within its working temperature. When lint packs the blower housing or the vent, the air slows, the coil runs hotter than it should, and over time a spot on it weakens and breaks. The drum still turns because the motor has its own circuit, so the dryer looks like it works, but nothing heats. Replacing the element fixes the heat; cleaning the lint fixes the reason it failed.",
    signs: [
      "Clothes need two or three cycles to dry",
      "The drum turns, but the air inside stays cool",
      "The top of the dryer feels unusually hot during a cycle",
      "Lint collects around the door seal or behind the dryer",
    ],
    diy: "You can clean the lint screen and check the vent for strong airflow outside. Testing and replacing an element means unplugging the dryer and opening the cabinet on a 240-volt appliance, so most people leave that part to a technician.",
    guide: "dryer-not-heating",
  },
  "samsung-refrigerator-evaporator-ice": {
    why: "Every frost-free refrigerator melts the frost off its evaporator coil a few times a day with a defrost heater. If the defrost cycle does not clear all of it, a little frost stays behind each time and slowly turns into a block of ice. Once that ice reaches the evaporator fan, cold air stops moving into the fresh food section, even though the freezer may stay cold for a while. A full manual defrost restores the airflow, and checking the defrost parts helps keep it from coming back.",
    signs: [
      "The fresh food section warms up while the freezer still feels cold",
      "Frost or ice on the back wall inside the freezer",
      "A scraping or ticking sound from the fan behind the freezer panel",
      "Water dripping under the crisper drawers after the ice melts",
    ],
    diy: "A full manual defrost, with the refrigerator unplugged and the doors open for many hours, can bring the cooling back for a while. If the ice returns, a defrost part needs testing, which is a job for a technician.",
    guide: "refrigerator-not-cooling",
  },
  "ge-washer-leaking-door-seal": {
    why: "A front-load washer keeps water in with a rubber door boot that presses against the glass. The boot flexes every time the drum tumbles, and coins, underwire and zippers can wear or nick it. Detergent residue and mold also make the rubber harden over the years. Once the boot has a tear or no longer seals evenly, water escapes at the bottom of the door during the wash or spin. A new boot, installed so it sits evenly all the way around, stops the leak.",
    signs: [
      "Water on the floor in front of the washer after a cycle",
      "A tear, crack or flattened spot in the rubber at the door",
      "Mold or black residue in the folds of the seal",
      "A leak that is worst during the spin cycle",
    ],
    diy: "Wipe the seal after each wash and leave the door open to dry, and check pockets for coins and pins. Replacing a door boot means removing clamps around the door and the drum opening, which is easier with the right tools and experience.",
    guide: "washer-not-draining",
  },
  "whirlpool-dryer-bypassed-thermal-cutoff": {
    why: "Dryers have several safety devices that stop the heater from getting dangerously hot: a cycling thermostat that turns the heat on and off, a high-limit thermostat and a thermal cutoff or fuse. They are layered so that if one fails, the next one stops the heater. Bypassing a cutoff to get heat back quickly removes that layer. When another part then fails, nothing cuts the power, and the heater can overheat until it burns out, or worse. A safe repair replaces the failed parts and restores every safety device.",
    signs: [
      "The dryer stopped heating soon after an earlier repair",
      "A burning smell or scorch marks near the back of the dryer",
      "Clothes that come out hotter than usual before the heat stops",
      "Wires joined around a small part near the heater housing",
    ],
    diy: "Never bypass a fuse or cutoff to get heat back, even for a day. If a safety part has blown, something made the dryer overheat, and that cause, often a blocked vent or a failed thermostat, has to be found and fixed.",
    guide: "dryer-not-heating",
  },
  "samsung-washer-not-draining-5e-error": {
    why: "A drain pump has to empty a full tub within a set time, or the washer stops and shows a drain error such as 5E or 5C on Samsung. A pump can wear gradually: it still hums and moves some water, so it passes a quick test, but it no longer keeps up with a full load. The first sign is often clothes that come out wetter than usual, then a slow drain, then the error. A clogged filter or hose causes the same symptoms, so those are checked before the pump.",
    signs: [
      "Clothes come out heavier and wetter than they used to",
      "Water stays in the drum longer at the end of the wash",
      "A 5E or 5C code, sometimes only on large loads",
      "The pump hums but the water level drops slowly",
    ],
    diy: "Unplug the washer, put towels down and clean the drain filter behind the small door at the bottom front, then check the hose for kinks. If the code still comes back, the pump needs testing.",
    guide: "washer-not-draining",
  },
  "sub-zero-refrigerator-evaporator-leak": {
    why: "A refrigerator moves heat with refrigerant that circulates in a sealed loop. It is not used up, so a low charge means a leak. Over many years, moisture and contaminants can corrode the thin metal of an evaporator coil until pinholes form. The refrigerator then cools less and less as the refrigerant escapes. On a built-in refrigerator, replacing the coil and recharging the system usually costs far less than replacing the unit and the cabinetry around it. This work requires EPA 608 certification.",
    signs: [
      "The refrigerator runs almost all the time but never gets cold enough",
      "Both sections slowly lose cooling over weeks or months",
      "Uneven frost on the evaporator, or no frost where there used to be some",
      "A faint hissing sound near the freezer coil",
    ],
    diy: "You can keep the condenser clean and make sure the doors seal. Anything involving refrigerant, leaks or coils legally requires an EPA 608 certified technician, so this is not a do-it-yourself repair.",
    guide: "refrigerator-not-cooling",
  },
  "ge-refrigerator-condenser-fan-motor": {
    why: "The condenser releases the heat the refrigerator removes from the food. A small fan near the compressor pulls air across the condenser coil to carry that heat away. If the fan stops, or the coil is thick with dust or pet hair, heat builds up, the compressor runs hot and its protector shuts it off. The refrigerator then cycles off and on and slowly warms up. Replacing the fan motor and cleaning the coil restores cooling, and regular coil cleaning helps the new motor last.",
    signs: [
      "The refrigerator warms up and then cools again in cycles",
      "The back or bottom of the refrigerator feels hotter than usual",
      "No fan noise near the compressor while it runs",
      "Clicking from the back as the compressor tries to restart",
    ],
    diy: "Unplug the refrigerator and vacuum the condenser coils behind the kick plate or on the back, then listen for the fan when it restarts. If the fan does not spin, the motor needs replacing.",
    guide: "refrigerator-not-cooling",
  },
  "lg-gas-dryer-lint-cleaning": {
    why: "Lint is made of fine fibers that burn easily. A gas dryer has an open flame inside a burner tube, and lint that slips past the screen can settle around the burner, the blower and under the drum. Over time it slows the airflow, which makes drying take longer, and it puts fuel right next to the flame. Cleaning the inside of the cabinet removes that fuel and restores airflow, which is why it is worth doing every year or two even when the dryer still works.",
    signs: [
      "Drying times have crept up over the past months",
      "A burning or hot smell during a cycle",
      "Lint visible around the front panel or under the dryer",
      "The outside vent flap barely opens while the dryer runs",
    ],
    diy: "Clean the lint screen after every load and the vent duct at least once a year. Opening a gas dryer to clean around the burner should be done by a technician, with the gas turned off.",
    guide: "dryer-vent-cleaning",
  },
  "garbage-disposal-not-spinning": {
    why: "A disposal grinds food with a spinning plate that throws scraps against a grinding ring. Water and food acids sit inside the unit every day, and over years rust and buildup can form around the plate. At first the disposal jams more often; eventually the plate seizes. The motor still gets power, so it hums or makes noise, but it cannot turn. A jam from a single object can be cleared, but a disposal seized by corrosion usually needs replacing.",
    signs: [
      "Humming or buzzing with no grinding",
      "The reset button trips again and again",
      "Rust on the bottom or sides of the unit",
      "Water draining slowly through the disposal",
    ],
    diy: "With the power off, try turning the plate from below with a 1/4-inch hex key and press the reset button. If the plate will not move at all, or the unit is rusted, it needs replacing.",
    guide: "garbage-disposal-not-working",
  },
  "whirlpool-dishwasher-not-drying": {
    why: "Many dishwashers dry with a heating element, and the control board switches that heater on through a relay. If the relay fails, the board can run every other part of the cycle normally while the heater never gets power, so the dishes come out wet with no steam. The same symptom can come from a failed heating element, a high-limit thermostat or simply an empty rinse aid dispenser, which is why each part is tested before anything is replaced.",
    signs: [
      "Dishes are wet at the end of every cycle, not just plastics",
      "No steam when you open the door right after the cycle",
      "The rinse aid dispenser is full, but nothing improves",
      "The dishes are cool to the touch at the end of the cycle",
    ],
    diy: "Fill the rinse aid dispenser and use the heated dry setting, then check whether dishes still come out wet with no steam. Testing the heater and control board requires a meter and access behind the panels.",
    guide: "dishwasher-not-draining",
  },
  "ge-monogram-refrigerator-not-cooling": {
    why: "Refrigerant is not used up during normal operation, so a refrigerator that is low on it has a leak somewhere in the coil or tubing. Small leaks can take months to show, because cooling drops a little at a time. Built-in refrigerators like GE Monogram are worth repairing in place, and depending on the size and location of the leak, a technician can restore the charge, seal small leaks or replace a coil. Any work on the sealed system requires EPA 608 certification.",
    signs: [
      "The refrigerator runs longer and longer to stay cold",
      "Temperatures that drift up even with clean coils and working fans",
      "Little or no frost on the evaporator coil",
      "Food in the fresh food section spoiling faster than usual",
    ],
    diy: "Check that the coils are clean, the vents inside are not blocked and the doors seal. If it still struggles, the sealed system needs an EPA 608 certified technician.",
    guide: "refrigerator-not-cooling",
  },
  "samsung-range-glass-cooktop": {
    why: "Glass-ceramic cooktops handle high heat, but a hard impact, a heavy pot dropped on an edge or a sudden temperature shock can crack them. Once there is a crack, heat and daily use can make it spread, and spills can run through to the elements and wiring underneath. That is why a cracked glass top should not be used. Replacing the glass restores the cooktop; the elements and controls underneath are usually fine and are tested once the new top is in place.",
    signs: [
      "A visible crack or chip anywhere on the glass",
      "Spills seeping under the edge of the cooktop",
      "A burner that heats unevenly near a crack",
      "Sparking or a burning smell near a damaged area",
    ],
    diy: "Stop using a cracked glass top and switch the range off at the breaker if spills have reached underneath. Replacing the glass involves the wiring under the cooktop, so it is a job for a technician.",
    guide: "oven-not-heating",
  },
  "lg-dishwasher-circulation-pump": {
    why: "A dishwasher has two pumps: a drain pump that empties it and a circulation pump that sprays water through the arms during the wash. If the circulation pump weakens or fails, the dishwasher still fills and drains, but the spray arms barely turn, so dishes come out dirty. A clogged filter or blocked spray arm holes can look similar, so those are cleaned first. When the pump itself has failed, replacing it restores full wash pressure.",
    signs: [
      "Dishes come out with food still on them",
      "The dishwasher fills and drains but sounds quieter than usual",
      "Spray arms that barely move or do not move at all",
      "Detergent left undissolved in the dispenser or on dishes",
    ],
    diy: "Clean the filter under the lower spray arm and rinse the holes in the spray arms. If dishes are still dirty and the dishwasher sounds weak, the pump needs testing and usually means pulling the dishwasher out.",
    guide: "dishwasher-not-draining",
  },
  "maytag-oven-bake-element": {
    why: "A bake element heats up and cools down every time the oven is used, and over years that stress can break the wire inside. On older ovens the element sits on the oven floor where you can see the break or a blister. Many newer ovens hide it under a smooth floor panel, which makes the oven easier to clean but means a failed element is invisible: the broiler still works, the oven heats slowly or not at all, and nothing looks wrong inside.",
    signs: [
      "The broiler works but baking does not",
      "The oven takes much longer to preheat than it used to",
      "Food cooks from the top but stays raw underneath",
      "On exposed elements, a visible break, blister or spot that does not glow",
    ],
    diy: "If your element is exposed, look for a break or blister. On ovens with a hidden element, reaching it means removing the oven floor with the power off at the breaker, which most people leave to a technician.",
    guide: "oven-not-heating",
  },
  "lg-washer-drain-pump": {
    why: "The drain pump pushes water from the tub into the drain hose. Pumps can fail from age, from small objects that damage the impeller or from running dry against a blockage. When the pump stops completely, the washer cannot drain or spin and usually shows a drain error such as OE on LG. Since a clogged drain filter causes the same symptoms, the filter is always checked first. If it is clear and the pump is silent or only hums, the pump needs replacing.",
    signs: [
      "Water left in the drum at the end of a cycle",
      "An OE code on the display",
      "Humming from the bottom of the washer with no water moving",
      "The washer stops before the final spin",
    ],
    diy: "Clean the drain filter and check the hose first, with the washer unplugged and towels ready. If the filter is clear and the pump is silent or only hums, the pump needs replacing.",
    guide: "washer-not-draining",
  },
  "viking-refrigerator-not-cooling": {
    why: "A refrigerator moves heat with refrigerant in a sealed loop, and a normal system never needs a top-up. A low charge means refrigerant has escaped somewhere, often through a small leak that took a long time to show. As the charge drops, the evaporator absorbs less heat, so the refrigerator runs longer and the inside slowly warms up. Built-in refrigerators like Viking are usually worth repairing in place, and sealed-system work requires EPA 608 certification.",
    signs: [
      "The refrigerator runs nearly all the time",
      "Both sections slowly lose cooling",
      "Fans and coils check out, but it still will not get cold",
      "Uneven or missing frost on the evaporator coil",
    ],
    diy: "Make sure the vents are not blocked by food and the condenser is clean. Refrigerant work requires an EPA 608 certified technician.",
    guide: "refrigerator-not-cooling",
  },
  "whirlpool-dryer-heating-element": {
    why: "An electric dryer element is a long coil of resistance wire that glows hot every cycle. After years of heating and cooling, the wire can break, and once it does, the circuit is open and the dryer makes no heat at all. Testing the heating circuit with a meter confirms whether the element, a thermostat or a fuse is the open part, so only the failed part is replaced. Checking the vent at the same time matters, because poor airflow shortens element life.",
    signs: [
      "The drum turns but the air stays cold from the start",
      "No heat on any heat setting",
      "Clothes still damp after a full cycle",
      "A tripped half of the dryer's double breaker",
    ],
    diy: "Check both halves of the dryer's double breaker and make sure the vent blows strong air outside. Testing the heating circuit needs a meter and access inside a 240-volt appliance.",
    guide: "dryer-not-heating",
  },
  "ge-range-surface-element": {
    why: "On a glass-top range, each burner is a radiant element under the glass with its own switch. Elements wear out over time and can fail open, so one burner stops heating while the others work normally. The switch that controls it can also fail, which looks the same from the outside. Testing both with a meter shows which part has failed before anything is ordered. Replacing a single element is a common repair and leaves the rest of the range untouched.",
    signs: [
      "One burner stays cold while the others heat normally",
      "A burner that heats only on high or only on low",
      "Part of a burner glows while the rest stays dark",
      "The hot-surface light does not come on for that burner",
    ],
    diy: "Check that the other burners work and that the range has power. Testing the element and its switch means lifting the glass top with the power off at the breaker, which is a technician's job.",
    guide: "oven-not-heating",
  },
  "maytag-ice-maker-freezing-up": {
    why: "The water inlet valve opens for a few seconds to fill the ice maker, then closes. As a valve wears, it can drip after it closes or let in too much water. That extra water freezes in the fill tube or spills around the ice maker, and the ice builds up until the mechanism cannot turn. Thawing it brings the ice back for a while, but the problem returns until the valve is replaced. A freezer set far colder than needed can make it worse.",
    signs: [
      "Ice built up around the ice maker or in the fill tube",
      "Cubes stuck together in a solid block",
      "Ice production that stops, then returns after a thaw, then stops again",
      "Icicles forming where the fill tube enters the freezer",
    ],
    diy: "Switch the ice maker off and let the ice thaw, and check that the freezer is not set colder than about 0°F. If it keeps freezing up, the water inlet valve behind the rear panel usually needs replacing.",
    guide: "ice-maker-not-working",
  },
  "samsung-flexwash-drain-filter-clog": {
    why: "Socks, tags, coins and hair ties can slip past the door gasket of a front-load washer and travel with the water into the drain path. The drain filter is there to catch them before they reach the pump. As items build up, water drains more slowly until the washer stops with a drain error. Cleaning the filter fixes it, and because the filter protects the pump from damage, cleaning it every few months prevents a bigger repair later.",
    signs: [
      "Water draining slower than usual",
      "A drain error code partway through the cycle",
      "Clothes coming out wetter than normal",
      "A rattling sound from the bottom front of the washer",
    ],
    diy: "Unplug the washer, put a shallow pan and towels down and clean the drain filter. Do it every few months, and wash socks and small items in a mesh bag.",
    guide: "washer-not-draining",
  },
  "lg-refrigerator-evaporator-fan-motor": {
    why: "In most side-by-side refrigerators, cold is made in the freezer, and the evaporator fan pushes that cold air through a duct into the fresh food side. When the fan motor fails, the compressor keeps running and the freezer may stay cold for a while, but the fresh food section warms up quickly. Fan motors wear out with age or get stopped by ice when defrost is not working, so the defrost system is checked along with the fan.",
    signs: [
      "The fresh food side warms up while the freezer stays colder",
      "No fan sound when you open the freezer door",
      "A squealing or clicking noise from behind the freezer panel before it stopped",
      "Frost building on the back wall of the freezer",
    ],
    diy: "Open the freezer and listen for the fan with the door switch pressed. If you hear nothing, or see thick frost on the back wall, the fan or the defrost system needs a technician.",
    guide: "refrigerator-not-cooling",
  },
  "samsung-ice-maker-not-working": {
    why: "On many Samsung French-door refrigerators, the ice maker sits in an insulated compartment in the fresh food door, with cold air ducted to it from the freezer. If warm, humid air gets into that compartment, frost and ice build up until the ice maker or the ice bucket can no longer move. Clearing the buildup brings the ice back. If it keeps returning, the compartment door seal and the air path need checking, because the buildup has a cause.",
    signs: [
      "No ice, or only a few cubes stuck together",
      "Frost or a layer of ice at the bottom of the door ice compartment",
      "Water dripping from the ice dispenser chute",
      "A fan or grinding noise from the door when the dispenser is used",
    ],
    diy: "Switch the ice maker off, empty the bucket and let the compartment thaw with the door open, keeping towels ready for water. If the ice builds up again soon, have the compartment and its seals checked.",
    guide: "ice-maker-not-working",
  },
  "induction-range-temperature-sensor": {
    why: "Even on an induction range, the oven below usually heats with elements and relies on a temperature sensor to tell the control how hot it is. The sensor is a probe in the back wall whose resistance changes with temperature. When it drifts or fails, the control gets the wrong reading, so the oven runs too hot or too cold, preheats slowly or shows an error code. Replacing the sensor usually means reaching it from behind, so the range is pulled out and the rear panel removed.",
    signs: [
      "Food burning or undercooking at the set temperature",
      "Preheat that takes far longer than it used to",
      "An oven error code that points to the sensor",
      "An oven thermometer reading far from the set temperature",
    ],
    diy: "An oven thermometer on the middle rack tells you how far off the oven is. Replacing the sensor means pulling the range out and removing the rear panel with the power off, so it is best left to a technician.",
    guide: "oven-not-heating",
  },
  "ge-refrigerator-defrost-evaporator-fan": {
    why: "A top-freezer refrigerator relies on one evaporator coil in the freezer and a fan that sends some of its cold air down to the fresh food section. A defrost heater, thermostat and timer or control melt the frost off that coil several times a day. If any of those parts fails, frost grows until it blocks the fan and the vent, and the fan motor can wear out from the strain. Fixing only one of the two leaves the problem half solved, which is why both were checked.",
    signs: [
      "A thick layer of frost on the back wall of the freezer",
      "The fresh food section warm, the freezer still cold",
      "Fan noise that changes, scrapes or stops",
      "Puddles under the crisper drawers after the frost melts",
    ],
    diy: "A manual defrost can bring cooling back for a while, but if frost returns, a defrost part has failed. Testing the defrost heater, thermostat and fan needs a meter and access behind the freezer panel.",
    guide: "refrigerator-not-cooling",
  },
  "lg-washer-drain-filter-clog": {
    why: "On most front-load washers the drain filter sits behind a small door at the bottom front. On some models, especially with a pedestal, the filter or pump housing is hard to reach from the front, and clearing a stubborn blockage means removing the front panel and taking the pump and filter housing out. Whatever the access, the cause is the same: small items that got past the door seal and collected where the water leaves the tub.",
    signs: [
      "Water left in the drum after the cycle",
      "An OE drain code on an LG washer",
      "Slow draining that gets worse over several loads",
      "A drain filter door that is hard to reach or open",
    ],
    diy: "If the filter door is reachable, clean the filter with the washer unplugged and towels down. If it is hard to reach on a pedestal model, or water still will not drain, call a technician rather than forcing parts.",
    guide: "washer-not-draining",
  },
  "electrolux-washer-not-spinning": {
    why: "On belt-driven washers, the motor turns the drum through a belt and a large pulley on the back of the tub. A belt stretches and wears over time, and heavy or unbalanced loads add strain. When it slips, the drum turns weakly; when it breaks or comes off, the motor runs while the drum stays still. Because the washer can still fill and drain, a broken belt can look like a control problem until the cabinet is opened.",
    signs: [
      "The motor runs but the drum does not turn",
      "A burning rubber smell during the spin",
      "A squealing sound when the drum should speed up",
      "Clothes soaking wet at the end of the cycle",
    ],
    diy: "Balance the load and check that the door locks. If the motor runs but the drum stays still, the belt has likely slipped or broken, and replacing it means opening the cabinet.",
    guide: "washer-not-spinning",
  },
  "dryer-lint-buildup-cleaning": {
    why: "The lint screen catches most lint, but not all of it. Fine fibers get past the screen and settle around the blower, the motor and under the drum, where nobody sees them. As the layer grows, airflow drops, drying takes longer and parts run hotter than they should. Lint is also flammable, and a fire that starts inside the cabinet is out of sight. Cleaning the cabinet every year or two prevents both problems.",
    signs: [
      "Drying times that have slowly increased",
      "The dryer cabinet or clothes feel very hot",
      "Lint around the dryer door, the front panel or the floor",
      "A dusty or burning smell while it runs",
    ],
    diy: "Clean the lint screen after every load and the vent duct once a year. Cleaning inside the cabinet means opening the dryer, which is easiest during a service visit.",
    guide: "dryer-vent-cleaning",
  },
};
