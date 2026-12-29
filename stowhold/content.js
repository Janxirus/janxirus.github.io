// Hand-written words of the guide. Numbers and recipes come from data.js.
const FILMS = [
  ['saw', 'The frame saw cuts a log', 'Put a log on, hold right click, and watch the blade work through it. The boards wait on the other end until you take them.'],
  ['storeroom', 'A walk along a storeroom', 'Chests, crates and drawers joined by a desk, then the Pack Stand with a shulker box, two saws and the bench. A copper golem with its bell walks by.'],
  ['lids', 'Five lids open', 'Basic, Reinforced, Gilded, Master and Grandmaster.'],
  ['line', 'Baskets ride the line', 'One rope goes from the floor to the ceiling, one to the wall and one down to the next chest.'],
  ['gathering', 'The Gathering Chest pulls things in', 'Whatever lands around it ends up inside.'],
  ['stand', 'Packs on the Pack Stand', 'Backpacks from Packhold take turns on the seat.'],
  ['display', 'The Display Chest fills up', 'What you put in lies on the cloth under the glass.'],
  ['special', 'The special chests, one by one', 'From the Guard Chest to the Bottomless Chest, each at its real size.'],
  ['woods', 'All 13 woods', 'The same containers, from oak to warped.'],
];
const KINDS = {
  chest: ['Chest', 'slots', [45, 72, 108, 162, 234]], double: ['Double chest', 'slots', [90, 144, 216, 324, 468]], crate: ['Crate', 'stacks of one item', [64, 256, 1024, 4096, 16384]],
  drawers: ['Drawers', 'stacks in each of 6 drawers', [4, 16, 64, 256, 1024]], cask: ['Cask', 'buckets', [16, 64, 256, 1024, 4096]], rack: ['Show Rack', 'places', [6, 9, 12, 16, 20]],
};
const SPECIAL = { travel_chest: 45, strongbox: 54, display_chest: 27, gathering_chest: 45,
  guard_chest: 27, keepsake_chest: 54, armory_chest: 36, builders_chest: 54, harvest_chest: 108, feeding_chest: 54, memory_chest: 36, trading_post: 18, aging_chest: 27, living_chest: 54, puzzle_chest: 36, walking_chest: 27, bottomless_chest: 0 };
// Special chests: how much room they take, and what more to say. The first words come from the mod.
const SPECIAL_SAY = {
  guard_chest: ['1 block', 'Any meat may tame it, one time in three. Arrows go in its slots.'],
  keepsake_chest: ['2 blocks wide', 'It holds everything you can carry, so it has no larger grades.'],
  armory_chest: ['1 block, 3 tall', 'The stand wears the first set, so you see it from across the room.'],
  builders_chest: ['2 blocks wide', 'It fits 432 stacks of blocks, more when it comes out better.'],
  harvest_chest: ['1 block, 3 tall', ''],
  feeding_chest: ['2 by 2 blocks, 3 tall', 'It stops at 12 animals of a kind until you change it.'],
  memory_chest: ['1 block, 3 tall', 'It remembers seven days.'],
  trading_post: ['3 by 2 blocks, 2 tall', ''],
  aging_chest: ['2 blocks wide, 2 tall', 'Milk turns into cheese and juice into wine here. Every slot shows how far it is.'],
  living_chest: ['1 block, 2 tall', ''],
  puzzle_chest: ['1 block, 2 tall', 'The one who placed it can always break it.'],
  walking_chest: ['1 block', 'It can’t be hurt, it sniffs 24 blocks far, and everything stays inside when you pick it up.'],
  bottomless_chest: ['2 by 2 blocks', 'It has no slots and no menu. Put real chests in its room instead.'],
};
const MENU_LOOKS = [
  ['blocks', 'Blocks', 'The look you start with. Like the game’s own menus, made of the planks of the chest, with a latch in the metal of its tier.'],
  ['adaptive', 'Adaptive', 'A painted frame in the wood and metal of the chest.'],
  ['vanilla', 'Vanilla', 'Plain gray, like a normal chest.'],
  ['classic', 'Classic', 'The dark oak menus of the older versions.'],
];
const STEPS = [
  ['Make the guide book', 'A book and a log on a crafting table. It explains everything in the game too.', ['s:storekeepers_guide']],
  ['Make a frame saw', 'It needs a space two blocks wide and two tall.', ['s:sawhorse']],
  ['Saw a few logs', 'Put a log on, hold right click for about four seconds, then take the six boards from the other end.', ['s:oak_boards']],
  ['Make a joiner’s bench', 'Everything else in the mod is made here, by hand. It is three blocks wide and two tall.', ['s:joiners_bench']],
  ['Build two chests side by side', 'Lay eight boards and two string on the bench, then hold right click. Two chests of the same tier join into a double chest. Sneak while placing to keep them apart.', ['s:basic_chest']],
  ['Label your chests', 'Use paper on a chest. Press Learn and the items inside belong there from now on. Let one chest take Anything else.', ['paper']],
  ['Add a Storekeeper’s Desk', 'Stand it against your chests. Now you can search and craft from all of them at once.', ['s:storekeepers_desk']],
  ['Press Put away', 'Come home, open the desk and press Put away. Each thing goes to the chest that wants it.', []],
  ['Give the bulk stuff its own place', 'A crate for cobblestone, drawers for ores, a cask for lava.', ['s:basic_crate', 's:basic_drawers', 's:basic_cask']],
  ['Fit your first module', 'Use it on a container and it takes its place in the front.', ['s:module_blank', 's:auto_sort_module']],
  ['Move a chest up a tier', 'Use the kit on a chest that stands in the world. Everything inside stays.', ['s:reinforced_kit', 's:master_kit', 's:diamond_kit', 's:grandmaster_kit']],
  ['Join a second room with a basket line', 'Use a lead on one post, then on the other.', ['s:line_post', 'lead']],
];
// id, title, text, pictures [file, caption], items, layout
const STATIONS = [
  ['sawhorse', 'Frame Saw', '', [['saw_half', 'The first, small saw']]],
  ['long_saw', 'Long Frame Saw', '', [['long_saw', '3 wide, 2 deep, 2 tall']]],
  ['joiners_bench', 'Joiner’s Bench', '', [['large_bench', '3 wide, 2 tall']]],
];
const ROOM = [
  ['storekeepers_desk', 'Storekeeper’s Desk', 'Shows everything in the containers that touch it or each other, up to 32 blocks away. Vanilla chests and barrels count too. Your items always stay in the chests. Ten pigeonholes show what you use most. Click one for a stack. Click the book for the menu, and lay something on the tray to put it away.', [['large_desk', '2 wide, 2 tall']]],
  ['joining_beam', 'Joining Beam', 'Joins containers that don’t touch. Lay a row of beams between them, under the floor or behind a wall, and they are one room. A beam holds nothing itself. Two boards and a string make eight.', [['joining_beam', 'The beam']]],
  ['twin_lantern', 'Twin Lanterns', 'They come in pairs. What touches one is in the same room as what touches the other, however far apart, as long as both are in the same dimension. Both burn when they are joined. Open the desk and the far side wakes up after a moment. To pair two loose ones, hold both and right-click.', [['lantern_out', 'Without its twin'], ['lantern_far', 'Its twin, far away']]],
  ['line_post', 'Basket line', 'Posts go on floors, walls and ceilings. Use a lead on one post and then on another, up to 48 blocks away. Up to six lines meet at one post. The rooms at both ends become one, and baskets carry the items across.', [['line_floor', 'On the floor'], ['line_wall', 'On a wall'], ['line_ceiling', 'On the ceiling']]],
  ['pack_hook', 'Pack Stand', 'Set a backpack or a shulker box on the seat. It is emptied into the room and filled with what you list. Take it with an empty hand and it is in your hand, ready to wear. Sneak to open the list.', [['stand_empty', 'Empty'], ['stand_basic_backpack', 'Basic Backpack'], ['stand_reinforced_backpack', 'Reinforced Backpack'], ['stand_gilded_backpack', 'Gilded Backpack'], ['stand_master_backpack', 'Master Backpack'], ['stand_grandmaster_backpack', 'Grandmaster Backpack']]],
  ['hatch', 'Hatch', 'Build it into a wall. Set to take in, whatever you use on it, throw at it or pipe into it is put away. Set to give out, hoppers can fetch what you list. It uses the whole room, unless you press Choose chests on its page: click each container it may use, then the hatch. Those take everything, whatever their labels say, and when they are full your items wait in the hatch.', [['hatch', 'The hatch']]],
  ['golem_bell', 'Golem Bell', 'A copper golem with this bell carries whole stacks from copper chests to the container that wants them. Shears take the bell off.', [['golem_bell', 'The bell']]],
];
const DESK_SPOTS = [
  [16.5, 7.2, 'What the list shows', 'Everything in the room. Click for your favorites, and again for what you put in or took out last.'],
  [23, 22, 'Everything you own', 'All that lies in the room, added up. Click takes a stack, right-click half a stack, and Shift puts it in your inventory.'],
  [45, 7, 'Search', 'Type part of a name to narrow the list.'],
  [61.5, 7.2, 'Sort', 'Click to sort. Right-click or scroll to change the order.'],
  [75, 20, 'Crafting', 'The grid refills itself from your chests, so you can craft many in a row.'],
  [82, 39, 'Put away', 'Sends what you carry to the chests that want it.'],
  [84, 52, 'Kits', 'A kit remembers what you carry. Shift-click to save one. Click it later and you have exactly that again.'],
  [79, 66, 'Standing orders', 'Drop an item here and the desk always keeps that many, crafted from your stock, parts included. A red number means something is missing.'],
  [82, 92, 'Show links', 'Closes the desk and lights up everything it reaches.'],
  [30, 90, 'Slots left alone', 'Alt-click a slot in your inventory and Put away leaves it alone.'],
];
// The settings menu, page by page: id, name, who it is for, [setting, what it does and its range].
const MINE = 'Just for you', WORLD = 'This world';
const SETTINGS = [
  ['chests', 'Chests', MINE, [['Menu look', 'Blocks, Adaptive, Vanilla or Classic.'], ['Sort by', 'What the Sort button goes by: name, amount or mod.'], ['Hide the modules', 'Puts the modules and the label beside a chest away.'], ['Show used slots', 'The number at the top of a chest, like 12/27.'], ['Search shade', 'How dark the other slots get while you search.'], ['Mouse wheel', 'Moves items, or turns the pages.'], ['Keep food, keep torches', 'How many of each Store matching leaves with you.']]],
  ['looks', 'In the world', MINE, [['Detail distance', 'How far away you still see modules, labels and things on racks, 8 to 64 blocks. Less can make the game faster.'], ['Show labels', 'The frames with an item in them.'], ['Show amounts', 'The numbers on crates, drawers and casks.'], ['Full warning', 'When the number on a crate or drawer turns amber: from 75%, from 90%, only red when it is full, or never.'], ['Outline before placing, station hints, crate hint', 'Help on the screen, each with its own switch.'], ['Lids', 'How fast lids open: normal, quick or at once.'], ['Show baskets', 'The baskets that ride on basket lines. The items arrive either way.']]],
  ['finding', 'Finding', MINE, [['Glow time', 'How long chests glow after you use Find, 2 to 60 seconds.'], ['Colour', 'Gold, white, red, green, blue or purple.'], ['Fill', 'How strongly the whole chest is coloured in.'], ['Pulse', 'The glow gets brighter and darker.']]],
  ['keys', 'Keys', MINE, [['Find item in chests', 'V, unless you change it.'], ['Open settings', 'Has no key until you pick one.']]],
  ['rooms', 'Storerooms', WORLD, [['Storeroom size', 'How far away chests still belong to a desk. Usually 32 blocks, 8 to 64.'], ['Find distance', 'How far Find looks. Usually 32 blocks, 8 to 64.'], ['Basket lines', 'The longest line between two posts. Usually 48 blocks, 8 to 96.'], ['Gathering, Harvest, Feeding, Guard and Builder’s Chest', 'How far each of them reaches.'], ['Locks', 'When off, everyone can open everything.'], ['Standing orders', 'Desks craft what is on their list by themselves.']]],
  ['crafting', 'Crafting', WORLD, [['Grades by chance', 'When off, everything comes out Fine.'], ['Practice', 'How many pieces until your chances are at their best. Usually 30, 1 to 200.'], ['Bench time', 'How long a piece takes at the bench, 10% to 300%.'], ['Sawing time', 'Usually 4 seconds a log, 1 to 20.'], ['Boards from a log', 'Usually 6, 1 to 16.']]],
  ['modules', 'Modules', WORLD, [['Module speed', 'How fast modules work by themselves, 25% to 400%.'], ['Vacuum reach', 'How far Vacuum modules pull items from, 25% to 300%.'], ['Modules that may be used', 'Switch any module off for the whole world. It stays where it is, but does nothing.']]],
];
const MENUS = {
  'Chests': [['basic_chest', 'Basic Chest, with its modules and label'], ['diamond_chest', 'Master Chest, 162 slots'], ['double_master_chest', 'Two Gilded Chests joined'], ['label', 'A label that knows two items, and slots that remember'], ['search', 'Searching a chest'], ['overview', 'The overview: each kind of item once']],
  'Special chests': [['guard_chest', 'Guard Chest: feed it, load it and choose who it trusts'], ['armory_chest', 'Armory Chest: a set in each row'], ['builders_chest', 'Builder’s Chest: eight stacks in a slot'], ['harvest_chest', 'Harvest Chest'], ['feeding_chest', 'Feeding Chest: how many of a kind you want'], ['memory_chest', 'Memory Chest: pick a day and go back'], ['trading_post', 'Trading Post: a row for each of you'], ['aging_chest', 'Aging Chest: how far each thing is'], ['living_chest', 'Living Chest'], ['puzzle_chest', 'Puzzle Chest'], ['walking_chest', 'Walking Chest'], ['keepsake_chest', 'Keepsake Chest'], ['travel_chest', 'Travel Chest'], ['strongbox', 'Strongbox'], ['display_chest', 'Display Chest'], ['gathering_chest', 'Gathering Chest']],
  'Show and hide': [['dots', 'Each module has a gold dot'], ['dot_pressed', 'Click the dot and the module hides, but keeps working'], ['side_away', 'The handle folds the side panel away'], ['front_one_hidden', 'Modules on the front'], ['front_all_hidden', 'The same two with modules hidden']],
  'Desk and bench': [['desk', 'Storekeeper’s Desk'], ['desk_favorites', 'Favorites have a gold star'], ['hatch', 'A hatch that uses two chosen containers'], ['bench', 'Joiner’s Bench'], ['bench_better', 'Better chances with a strap, gilded fittings and practice'], ['bench_strap', 'Materials have no grades']],
  'Stations in a chest': [['kiln', 'Kiln: furnace'], ['still', 'Still: brewing stand'], ['crafting', 'Workbench: crafting'], ['stonecutter', 'Workbench: stonecutter'], ['loom', 'Workbench: loom'], ['smithing', 'Workbench: smithing table'], ['anvil', 'Anvil Kit: anvil'], ['grindstone', 'Anvil Kit: grindstone'], ['cartography', 'Anvil Kit: cartography table']],
  'Module settings': [['module_settings', 'Low-stock Bell'], ['xp_bank', 'XP Bank'], ['still_settings', 'Still']],
  'Guide book': [['guide_0', 'First pages'], ['guide_use', 'Pick something and see what you need'], ['guide_first', 'Your first chest and storeroom'], ['guide_chances', 'Your chances'], ['guide_sizes', 'Chest sizes']],
  'Settings': SETTINGS.map(([page, name]) => ['set_' + page, name]),
};
const MODMENU = { kiln: ['kiln'], still: ['still', 'still_settings'], workbench: ['crafting', 'stonecutter', 'loom', 'smithing'], anvil_kit: ['anvil', 'grindstone', 'cartography'], xp_bank: ['xp_bank'], low_stock: ['module_settings'] };
const HOW = {
  bench: ['Joiner’s bench', 'Lay these on the bench and hold right click on its top.'], craft: ['Crafting table', 'Any wood works.'],
  kit: ['Upgrade where it stands', 'Use the kit on the container in the world. Everything inside stays.'], saw: ['Frame saw', 'One log gives six boards. Hold right click until it is through.'],
};
