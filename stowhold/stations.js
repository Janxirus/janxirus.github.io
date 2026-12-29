// The stations step by step, and what the last versions brought.
// Station: item, name, what it is, film (films/) or else pic (img/), size, steps [title, text], good to know.
const HOWTO = [
  { id: 'sawhorse', film: 'sawhorse', name: 'Frame Saw', say: 'The first saw you make. It saws one log at a time, six boards from each. It has no menu.', pic: 'saw_half', shown: 'game', size: '2 blocks wide, 1 deep, 2 tall.',
    steps: [
      ['Put a log on', 'Right-click the saw with a log. Any wood works, and the boards get the colour of that wood.'],
      ['Hold right click', 'About four seconds. The log moves through the blade while you hold, and stops when you let go.'],
      ['Take the boards', 'Let go, then click the six boards at the other end.']],
    tips: ['You need 8 boards of one wood and 2 string for a Basic Chest, so two logs are enough.', 'Sneak and right-click with an empty hand to take a log back.'] },
  { id: 'long_saw', film: 'long_saw', name: 'Long Frame Saw', say: 'It saws up to 10 logs, one after another, while you keep holding. It has no menu. You craft it from 2 iron ingots, 4 planks, 2 sticks and a Frame Saw.', pic: 'long_saw', size: '3 blocks wide, 2 deep, 2 tall, with a gap to stand in.',
    steps: [
      ['Lay logs on the cradle', 'It is at your left. Hold right click with logs in your hand, up to 10.'],
      ['Hold right click on the saw', 'It saws them one after another. Let go to pause.'],
      ['Take the boards', 'They land on the shelf at your right. Click the shelf to take them.']],
    tips: ['When the shelf is full, or holds another wood, empty it before you saw on.', 'Sneak and right-click with logs in your hand, and it takes only the logs your project needs.', 'Sneak and right-click with an empty hand to take the logs back.'] },
  { id: 'joiners_bench', film: 'joiners_bench', name: 'Joiner’s Bench', say: 'Here you build every chest, crate, drawer, cask, module, kit and part.', pic: 'large_bench', size: '3 blocks wide, 1 deep, 2 tall.',
    steps: [
      ['Open the plan', 'Click the plan at your right, or the front. The menu unrolls like a sheet of paper. Pick a piece and a wood, and see your chance of each grade.'],
      ['Lay it out', 'Press Lay it out and the materials you carry go in the tray at your left. Or skip the menu and right-click the top with each material.'],
      ['Hold right click on the mat', 'A chest is sawn first and then goes up in four stages, in about five seconds. Modules, kits and parts take half as long. Let go to pause.'],
      ['Take it', 'Let go, then click the finished piece to pick it up.']],
    tips: ['Put a finished piece on the shelf above the plan and the bench copies it, grade and all.', 'Press + in the menu to make up to 8 of the same in a row. The finished pieces wait on the bench.', 'Sneak and right-click with an empty hand to take your materials back. On an empty bench, that lays out the last thing again.', 'An iron strap, gilded fittings and practice raise your chances. Try them below.'] },
  { id: 'storekeepers_desk', film: 'storekeepers_desk', name: 'Storekeeper’s Desk', say: 'It shows everything in the containers that touch it or each other, up to 32 blocks away, and crafts from it. Vanilla chests and barrels count too.', pic: 'large_desk', size: '2 blocks wide, 1 deep, 2 tall.',
    steps: [
      ['Put it against a chest', 'Containers that touch are one storeroom. The desk has to touch one of them.'],
      ['Lay something on the tray', 'It goes to its chest by itself.'],
      ['Click a pigeonhole', 'The ten pigeonholes show the things you use most. Click one to take a stack.'],
      ['Click the open book', 'The menu is a book too, and opens from its fold. You see all you own in one list, and craft from it.']],
    tips: ['In the list, click takes a stack, right-click half a stack, and Shift puts it in your inventory.', 'Press Put away in the menu, and everything you carry goes to the chests that want it.', 'Your items always stay in the chests.'] },
];
const ALL_STATIONS = ['Words under the crosshair say what a click will do on the part you look at.', 'While you hold a station you see an outline of the blocks it takes. White fits. Red shows what is in the way.', 'A small bench or desk that already stands in your world keeps working, with everything on it. Break it and set it down again to get this size.'];
const INSIDE = [
  ['menus/crafting', 'Workbench', 'A crafting table. Better grades add a stonecutter, a loom and a smithing table.', 's:workbench_module'],
  ['menus/kiln', 'Kiln', 'A furnace. It also smelts by itself, with coal from the storeroom.', 's:kiln_module'],
  ['menus/still', 'Still', 'A brewing stand. It also brews the potions you list when they run short.', 's:still_module'],
  ['menus/anvil', 'Anvil Kit', 'An anvil. Better grades add a grindstone and a cartography table.', 's:anvil_kit_module'],
];
// Newest first: version, then [title, text] for each thing.
const NEWS = [
  ['Version 0.15', [
    ['Menus made of planks', 'Every menu has the shapes of the game’s own, made of the wood of the chest you open. The older looks are still in the settings.'],
    ['Pages like a double chest', 'Since 0.15.2 a page is six rows at every GUI scale. Bigger chests have more page buttons at the side.'],
    ['A window for special chests', 'Eleven of them show in their menu what they do.'],
    ['Aging you can follow', 'Each slot shows how far it is, and the tooltip says what it becomes and when.']]],
  ['Version 0.14', [
    ['Six more special chests', 'Trading Post, Aging, Living, Puzzle, Walking and Bottomless Chest.'],
    ['Cheese, wine and juice', 'The Aging Chest ripens them.']]],
  ['Version 0.13', [
    ['Choose your menu look', 'Four looks in the settings menu. It is your own choice, also on a server.']]],
  ['Version 0.12', [
    ['Seven special chests', 'Guard, Keepsake, Armory, Builder’s, Harvest, Feeding and Memory Chest.']]],
  ['Version 0.11', [
    ['Large stations', 'The bench, the long saw and the desk are bigger and worked by hand. Small ones in your world keep working.'],
    ['Chest pages', 'Big chests get tabs, and search looks through all of them.'],
    ['Faster moving', 'The mouse wheel, exact amounts and Store matching.'],
    ['Crates and drawers like shelves', 'Left click takes, right click stores.'],
    ['A project page in the guide book', 'Collect up to 12 things you want to build. It counts what you carry and what is in the room, and shows what is still missing.'],
    ['One version for everyone', 'On 1.20.1, a server and all its players need the same version of the mod.']]],
];
