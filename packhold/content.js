// The guide's own words: tips and rules that aren't in the mod's lang file, checked against its code.
const HOW = {
  craft: ['Crafting table', 'Craft it at a crafting table.'],
  cut: ["Outfitter's Bench, Cut", 'Right-click the table with the materials, then hold right click on it. Or click the drawer and press Cut. No string needed.'],
  stitch: ["Outfitter's Bench, Stitch", 'Right-click the table with the materials and with string or gilded thread, then hold right click to stitch. Or click the drawer for its screen, which shows your chance of each grade first. One gilded thread does the work of 4 string.'],
  bench: ["Outfitter's Bench", 'Right-click the table with the materials and string, then hold right click on it. Or click the drawer and press the button.'],
  buckle: ["Outfitter's Bench", 'Right-click the table with the materials, then hold right click on it. Or click the drawer and press the button. It has no grade.'],
  strip: ['In the world', 'Right-click any log or wood block with an axe. Each one you strip drops one bark.'],
  tan: ['Tanning Rack', 'Right-click the rack with up to 4 leather and one bark for each. Hold right click to brush them dark, 2 seconds a hide, or wait 30 seconds. Then click a dark hide to take it.'],
  spin: ['Spinning Wheel', 'Right-click the wheel with string and with gold ingots or nuggets. Hold right click to spin, 3 seconds a thread, then click the spool to take the thread.']
};
const TIPS = {
  'p:outfitters_bench': 'A corner bench, 2 by 2 blocks and 2 tall. You can raise the grade of a finished item here too.',
  'p:tanning_rack': 'Takes 3 blocks side by side and 2 up.',
  'p:spinning_wheel': 'Takes 3 blocks side by side and 2 up.',
  'p:magnet_module': 'Filter: items to leave on the ground. Pouches fill first, then the pack.',
  'p:scavenger_module': 'Filter: drops it should never take. Leave it empty to take everything.',
  'p:angler_module': 'With a Recycler on the same pack, a Fine Angler sends junk on the Recycler’s list straight to it.',
  'p:harvester_module': 'Right-click a fully grown crop. The seed for replanting comes from the drops, or from the pack.',
  'p:prospector_module': 'It rings every 3 seconds from the ore itself, so turn your head and listen. High notes mean diamond, emerald or ancient debris. Low notes mean coal.',
  'p:quartermaster_module': 'Filter: only refill these. Leave it empty to refill anything. It leaves the slot empty when you drop the last one yourself. Save puts your hotbar in its memory, and Use lays it out again with items from the pack.',
  'p:courier_module': 'The filter counts for the chest you click. The extra chests at Masterwork only get what they already hold.',
  'p:mason_module': 'Filter: your palette. Put two or more blocks in it and a Fine Mason hands you a random one after each block you place.',
  'p:tool_belt_module': 'Keep your tools in the pack, not only the hotbar. It never picks a tool that is about to break.',
  'p:kiln_module': 'Click its name to open it as a furnace. It also smelts what is in the pack by itself. Burns coal, charcoal, coal blocks, blaze rods, dried kelp blocks and lava buckets from the pack, or lava from a Lava Tank. Filter: only smelt these.',
  'p:press_module': 'Filter: items to leave alone. Rough presses anything that unpacks back into nine. Fine adds four-item blocks: quartz, clay, snowballs, amethyst, glowstone, honeycomb, dripstone, magma cream and resin.',
  'p:recycler_module': 'Filter: what to destroy, for good. It also clears those items from your main inventory, never from the hotbar. An empty filter destroys nothing. Eight plants make one bone meal, and four other items give one XP. Undo gives back up to the last five stacks and takes them off the filter.',
  'p:still_module': 'Click its name to open it as a brewing stand. It also brews what is in the pack by itself. Filter: the ingredient to brew with. Keep single bottles and blaze powder in the pack. One powder lasts 20 brews. A brew takes 20 seconds, or 10 at Masterwork.',
  'p:workbench_module': 'Click its name to open the crafting table, or a picture on its panel for the stonecutter, loom or smithing table. In the crafting table, what is missing from your inventory comes from the pack.',
  'p:anvil_kit_module': 'Click its name to open the anvil, with tabs to the grindstone and cartography table. This anvil never wears out. It still costs levels, and an XP Bank on the same pack pays them for you.',
  'p:provisions_module': 'Filter: food it should never eat. It saves golden food for when you are at 4 hearts or less, and skips risky food like rotten flesh. It cooks raw meat first if the pack holds fuel.',
  'p:apothecary_module': 'Drinks at 4 hearts or less. The empty bottle goes back in the pack.',
  'p:last_stand_module': 'Keep totems in the pack. A totem in your hand is used first, the normal way. It can’t save you from the void.',
  'p:glider_module': 'Jump and glide as you would with elytra. The kit is on the pack, so your chestplate stays on, and it never wears out.',
  'p:scout_module': 'Works once every 5 seconds.',
  'p:mender_module': 'Each XP point repairs 2 durability. It spends XP from an XP Bank first, then your own.',
  'p:xp_bank_module': 'Three buttons: store one level, store all, take one back.',
  'p:homeward_module': 'From Fine, a pack dropped in the void comes back at the world spawn.',
  'p:deep_pockets_module': 'Set its filter and those items leave the grid for bulk storage. Only plain, stackable items go in.',
  'p:ender_link_module': 'Click its name to open your ender chest. Filter: items a Masterwork link sends to the ender chest first.',
  'p:twin_thread_module': 'One craft gives two. Put them in two packs, or give one to a friend, and both open the same stash. To raise the grade, put one at a time on the bench.',
  'p:auto_sort_module': 'It uses the sort order you picked, and leaves kept and remembered slots alone.',
  'p:nesting_module': 'One level deep: a pack that already holds a pack can’t go inside another.',
  'p:music_box_module': 'Put music discs in the pack. Other players near you hear it too.',
  'p:valve_module': 'Set the pack down and put hoppers against it. Filter: what may come out. Leave it empty to let anything out. Each side of the pack can have its own filter: the first button picks the side. With Pull lit, the pack takes items from the chest or machine on that side.',
  'p:team_flag': 'Right-click a pack with the flag on your cursor to tie it on. It flies in the colour the pack is dyed, so friends can spot you. Shears take it off.',
  'p:ore_lure_module': 'Fits the Ore Pouch. Pulls from 6 blocks away.',
  'p:seed_lure_module': 'Fits the Seed Pouch. Pulls from 6 blocks away.',
  'p:food_lure_module': 'Fits the Food Pouch. Pulls from 6 blocks away.',
  'p:compactor_module': 'Fits the Ore Pouch. Nuggets become ingots. Raw metal, coal, gems, lapis and redstone become blocks.',
  'p:sower_module': 'Fits the Seed Pouch. Works on wheat, carrots, potatoes and beetroot on farmland, when you break a full-grown crop.',
  'p:feeder_module': 'Fits the Food Pouch. Feeds you once you are missing 3 hunger drumsticks.',
  'p:water_tank': 'Falling more than 4 blocks, it splashes water under you and scoops it back up, so the catch uses no water. Putting out fire costs one bucket. The splash doesn’t work in the Nether. Hold it and right-click water to fill it, or right-click it with a water bucket in your inventory.',
  'p:lava_tank': 'Open a furnace with something to smelt and an empty fuel slot, and it pours a bucket in. Also fuels a Kiln.',
  'p:milk_tank': 'Uses one bucket each time. It leaves Bad Omen and other omens alone.',
  'p:honey_tank': 'Holds twice as many bottles as other tanks hold buckets: 8, 12 or 16.',
  'p:air_tank': 'Kicks in at your last 2 to 3 bubbles. Above water it refills one breath every 2 seconds.',
  'p:pack_lantern': 'Light level 12, 14 or 15 by grade. The light follows you and leaves nothing behind.',
  'p:pack_compass': 'Shows at the top left of the screen. The settings menu moves it to another corner and changes its size.',
  'p:tool_holster': 'Press H to swap. It takes anything that wears out: tools, swords, bows.',
  'p:pet_perch': 'Sneak and right-click your own tamed parrot or cat with an empty hand. The pack wheel calls one from up to 16 blocks away.',
  'p:ore_pouch': 'Takes ores, raw metal, ingots, nuggets, gems, coal, redstone, lapis, quartz, amethyst and flint, and their storage blocks.',
  'p:seed_pouch': 'Takes seeds, saplings, carrots, potatoes, berries, cocoa beans and nether wart.',
  'p:food_pouch': 'Takes bread, cooked meat and fish, fruit, stews, pies and honey bottles.',
  'p:quiver': 'Takes all arrows and firework rockets. When your bow or crossbow has none left, it hands you the next stack.',
  'p:satchel': 'No metal needed, so you can make one on day one.',
  'p:basic_backpack': 'Make it from scratch, or grow your satchel into one and keep everything inside.',
  'p:reinforced_backpack': 'The first pack that takes Large pouches.',
  'p:gilded_backpack': 'Two pages of five rows. Turn them with the arrows or the mouse wheel. Shift-click fills both pages.',
  'p:master_backpack': 'Two pages of six rows, with diamond buckles. Master is the size of the pack. Masterwork is how well it was stitched.',
  'p:grandmaster_backpack': 'Three pages of six rows, plated with netherite. The biggest pack there is.',
  'p:expedition_frame': 'Lash it onto a backpack with white wool and 4 string for one more socket. It doesn’t fit a satchel.',
  'p:bark': 'Used on the tanning rack, one for each hide.',
  'p:leather_panel': '3 leather make 2 panels. Tanned panels do the same jobs and give better chances.',
  'p:leather_strap': 'Two straps hold a Basic Backpack shut in place of one buckle. You can mix them: one buckle and two straps. Better packs need the metal.',
  'p:tanned_leather': 'It can be cut two ways: 2 make 3 panels, or 1 panel and 4 straps. Click the shears on the bench to change the cut, or pick one on its screen. The lines on the leather show which one it is.',
  'p:tanned_panel': 'Use it wherever a recipe asks for a leather panel. What you stitch from it is more often Fine or Masterwork.',
  'p:outfitters_handbook': 'You get one free the first time you pick up leather.',
  'p:miners_lamp': 'At Masterwork you also mine faster underground.',
  'p:lumberjack': 'Pulls from 6, 9 or 12 blocks away. From Fine you also chop faster while sneaking.',
  'p:divers_patch': 'From Fine you swim faster, and Masterwork adds Conduit Power.',
  'p:runners_patch': 'From Fine you jump higher while sprinting, and Masterwork runs faster still.'
};
const FAMNAME = { gather: 'Gather', move: 'Move', process: 'Process', craft: 'Craft', survive: 'Survive', store: 'Store' };
const FAMSHAPE = { gather: '▼', move: '►', process: '●', craft: '▢', survive: '✚', store: '◆' };
const FAMSAY = { gather: 'Bring things in', move: 'Move items around', process: 'Turn items into others', craft: 'Workshops you carry', survive: 'Keep you and the pack alive', store: 'More room, less mess' };
const STEPS = [
  ['Pick up leather', 'You need 5 for the bench and your first pack. The first one also gives you the Outfitter’s Handbook, free.', ['leather']],
  ['Craft an Outfitter’s Bench', 'Two of the leather, a string, four planks and a crafting table.', ['p:outfitters_bench']],
  ['Cut two leather panels', 'Right-click the bench with 3 leather, then hold right click on the table.', ['p:leather_panel']],
  ['Stitch a satchel', 'Lay down two panels and 2 string, then hold right click to stitch. A better grade opens more slots, and practice improves your chances.', ['p:satchel']],
  ['Put it on', 'Sneak and right-click the air with the satchel. Press B to open it from now on.', []],
  ['Add your first pouch', 'A small one takes 2 leather, 1 string and one sample item. It goes in the satchel’s socket.', ['p:ore_pouch', 'p:seed_pouch', 'p:food_pouch']],
  ['Grow it into a backpack', 'The satchel, two more panels, two copper buckles and 4 string. No copper? Two leather straps do for each buckle. Everything inside stays inside.', ['p:copper_buckle', 'p:leather_strap', 'p:basic_backpack']],
  ['Set up a tanning rack', 'Tanned leather makes the panels for a reinforced pack.', ['p:tanning_rack', 'p:tanned_leather', 'p:reinforced_panel']],
  ['Reinforce it', 'Six rows, four sockets and Large pouches.', ['p:reinforced_backpack']],
  ['Gild it', 'Build a spinning wheel, spin two gilded threads and add two gold ingots. The pack gets a second page.', ['p:spinning_wheel', 'p:gilded_thread', 'p:gilded_backpack']],
  ['Make it a Master pack', 'Two more gilded threads and two diamonds.', ['p:master_backpack']],
  ['Finish with the Grandmaster', 'Four gilded threads and one netherite ingot, for up to 162 slots on three pages.', ['p:grandmaster_backpack']]
];
// Modules that fit on a pouch as well, and then work for that pouch alone
const ANYPOUCH = ['magnet', 'angler', 'quartermaster', 'mason', 'press', 'recycler', 'deep_pockets', 'auto_sort'];
const ONPOUCH = { ore_pouch: ['kiln'], seed_pouch: ['harvester'], food_pouch: ['kiln', 'provisions'], quiver: [] };
const POUCHSAY = {
  magnet: 'Pulls in only what this pouch collects.', angler: 'Catches this pouch collects go straight in.', quartermaster: 'Refills your hotbar from this pouch.', mason: 'Hands you blocks from this pouch.',
  press: 'Presses what is in this pouch.', recycler: 'Destroys what is on its filter, in this pouch only.', deep_pockets: 'Bulk storage for this pouch.', auto_sort: 'Keeps this pouch sorted.',
  kiln: 'Smelts or cooks what is in this pouch. Fuel can come from the rest of the pack.', harvester: 'Seeds go in the pouch and are replanted from it. The rest of the crop goes in the pack.', provisions: 'Feeds you from this pouch.'
};
// Things that do more when they sit on the same pack
const COMBOS = [
  [['p:scavenger_module', 'p:xp_bank_module'], 'Bounty', 'The XP from what you kill goes straight into the bank.'],
  [['p:workbench_module', 'p:press_module'], 'Unpacked for you', 'Short on ingots? The Workbench unpacks a block from the pack.'],
  [['p:anvil_kit_module', 'p:xp_bank_module'], 'The bank pays', 'Anvil work is paid with stored XP.'],
  [['p:mender_module', 'p:xp_bank_module'], 'Repairs on the house', 'Mending spends stored XP before your own.'],
  [['p:provisions_module', 'p:lava_tank'], 'Hot meals', 'Raw meat is cooked before you eat it. Coal or other fuel in the pack works too.'],
  [['p:kiln_module', 'p:lava_tank'], 'Lava-fired kiln', 'The Kiln burns lava straight from the tank.'],
  [['p:angler_module', 'p:recycler_module'], 'No more junk', 'From Fine, junk you fish up goes straight to the Recycler if it is on its filter.']
];
// The pack screen picture: x and y in percent, title, words
const SPOTS_UI = [
  [65.0, 16.2, 'Fill bar', 'How full the pack is.'],
  [50.0, 43.5, 'The pack’s slots', 'This one is a Masterwork, so every slot is open. Slots your stitching didn’t open are sewn shut. On a Gilded pack and better, arrows at the top turn the page.'],
  [4.4, 5.8, 'A pouch', 'Every pouch in a socket opens as a pocket beside the pack and only takes its own kind of thing. Shift-click sends items there first.'],
  [12.9, 5.8, 'The pouch’s own modules', 'Two slots for modules that work for this pouch alone. Here a Kiln and a Press. Right-click one to open its settings.'],
  [20.6, 5.6, 'Move and fold', 'The first arrow hangs the pouch on the other side of the pack. The second folds it to a small bar.'],
  [35.7, 5.3, 'Search', 'Dims everything that doesn’t match.'],
  [56.3, 5.3, 'Sort', 'Click to tidy the pack. Right-click, or scroll over it, to change the order: by name, by stack size or by mod.'],
  [60.8, 5.3, 'Pack settings', 'Opens the settings pages: Slots, Sort and Sockets.'],
  [65.4, 5.3, 'Remember item', 'Click a slot to save its place for one item. Pickups and shift-clicks fill it first.'],
  [70.1, 5.3, 'Keep in place', 'Click a slot and Sort never moves what is in it.'],
  [87.4, 63.3, 'A folded module', 'The Valve is folded to a bar. The green square means it is on.'],
  [12.6, 56.0, 'A module’s switch', 'Every module and piece of gear has its own panel. Turn it on or off here.'],
  [9.7, 70.8, 'A module’s filter', 'This Magnet leaves these items on the ground. Click a slot with an item to add it, or with an empty hand to clear it. Right-click a slot to take a whole group, like all logs: a gold # marks it.'],
  [20.6, 64.2, 'Learn, Copy and Paste', 'The magnifying glass fills the filter with what is in the pack. The other two copy a filter from one module to another.'],
  [20.6, 76.9, 'Damaged and enchanted', 'Click to change the rule. Lit means only those items count. Struck out means they never count.'],
  [87.4, 49.6, 'A module’s own buttons', 'Some modules have buttons. The Quartermaster, called Restock here, saves up to three hotbars and brings them back.'],
  [2.0, 44.3, 'Show or hide a part', 'Click the dot and you no longer see the Magnet on the pack you wear. It keeps working. Click again to show it.'],
  [27.3, 13.0, 'Show or hide everything', 'The dot on the pack does the same for all its parts at once.'],
  [25.2, 37.4, 'Put a side away', 'Each side of the pack has a small tab that puts its panels away, and takes them out again.'],
  [50.0, 82.1, 'Your inventory', 'The bottom row is your hotbar. Modules and lures never empty it.']
];
// The settings menu: page, for whom, picture, what is on it
const SETTINGS = [
  ['Screens', 'Just for you', 'screens', [['Menu look', 'Blocks, Adaptive, Vanilla or Classic. Click a sample to take it.'], ['Style', 'Traveller, Northman or Pilgrim.'], ['Animations', 'Off, quick, normal or slow.'], ['Peek inside', 'Always, only with Shift, or never.'], ['Mouse wheel', 'Moves items, or turns the pages.'], ['Station hints', 'Words under the crosshair at a station.'], ['Shape badges', 'A shape on every module icon, so you can tell them apart without colours.'], ['Hide left or right side', 'Puts a whole column of the pack screen away.']]],
  ['Worn pack', 'Just for you', 'worn', [['Show your pack, others’ packs, or what hangs on them', 'Each has its own switch.'], ['Pack size', 'From 50 to 150%. It holds the same. Very big tall packs only grow wider, so they stay above your knees.'], ['Sway', 'From 0 to 300%. At 0 the pack keeps still.'], ['Outline before placing', 'Shows the room a station takes.'], ['Modules move', 'Whether modules swing when they work.'], ['Particles', 'None, few, normal or many.']]],
  ['Compass', 'Just for you', 'compass', [['Corner', 'Any of the four corners.'], ['Size and background', 'From 50 to 200%, and from clear to dark.'], ['Show position, show last death', 'Each has its own switch.']]],
  ['Keys', 'Just for you', 'keys', [['Four keys', 'Open backpack, swap holstered tool, pack wheel, and open settings, which has no key at first.'], ['A red key', 'Something else in the game uses that key too.']]],
  ['Packs', 'This world', 'packs', [['Balance', 'How many slots packs open and what they cost.'], ['When you die', 'Placed, kept or dropped.'], ['Heavy packs, free weight', 'Whether a full pack slows you down, and from how many stacks.'], ['Leather ageing, lost packs', 'How fast leather darkens, and how often chests hold a lost pack. 0 turns it off.']]],
  ['Crafting', 'This world', 'crafting', [['Grades by chance', 'When off, everything comes out Fine.'], ['Practice', 'How many things to stitch until your chances are at their best: 1 to 200.'], ['Tanning time, spinning time', 'In seconds. Brushing hides is always quicker than waiting.']]],
  ['Modules', 'This world', 'modules', [['Magnet reach', 'From 25 to 300%.'], ['Modules and gear that may be used', 'A switch for each one.']]]
];
const MENU_LOOKS = [
  ['Blocks', 'The look you start with. Like the game’s own menus, made of the leather and metal of the pack you open.'],
  ['Adaptive', 'A painted frame that goes with the pack’s metal.'],
  ['Vanilla', 'Plain gray, like a normal chest.'],
  ['Classic', 'The leather menus of the older versions.']
];
const MENU_PIC = [1200, 873];
const SETTINGS_PIC = [1122, 692];
// Rules with a number in config/packwright.json: key, words, least, most, usual, unit
const RULES = [
  ['practice_needed', 'Things to stitch until your chances are at their best', 1, 200, 30, ''],
  ['aging_speed', 'How fast leather darkens', 0, 1000, 100, '%'],
  ['lost_packs', 'How often chests hold a lost pack', 0, 400, 100, '%'],
  ['tanning_seconds', 'Tanning time', 1, 300, 30, ' s'],
  ['spinning_seconds', 'Spinning time', 1, 30, 3, ' s'],
  ['magnet_reach', 'Magnet reach', 25, 300, 100, '%']
];
