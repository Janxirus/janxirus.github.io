// The workstations step by step, and what the last versions brought.
// Station: item, name, what it is, film (films/) or else pic (img/), size, steps [title, text], good to know.
const HOWTO = [
  { id: 'outfitters_bench', film: 'outfitters_bench', name: 'Outfitter’s Bench', say: 'Here you cut leather, bend metal and stitch every pack, pouch, module and piece of gear.', pic: 'large_outfitters_bench', size: 'a corner bench, 2 by 2 blocks and 2 tall. You stand in the corner.',
    steps: [
      ['Lay out the materials', 'Right-click the table with a material and it goes in the tray at your left. String and gilded thread go on the spool.'],
      ['Hold right click on the mat', 'The bench cuts, bends or hammers what the materials make. Let go to pause.'],
      ['Take it', 'When it is done, let go. Then click the finished thing on the mat to pick it up.'],
      ['Stitch', 'Lay out panels and thread and hold again. Now the needle sews. It comes out Rough, Fine or Masterwork, and waits on the mat until you take it.'],
      ['Open the drawer', 'Click the drawer under the mat and it slides open. Pattern paper in it names what you will get and your chances, and a button does the same work.']],
    tips: ['Tanned leather can be cut two ways: 2 make 3 panels, or 1 panel and 4 straps. Click the shears to change the cut.', 'Press + in the drawer to make up to 8 of the same in a row. Keep holding, and it goes on until something runs out.', 'Sneak and right-click with an empty hand to take your materials back. On an empty table, that lays out the last thing again.', 'It keeps your materials when you walk away.'] },
  { id: 'tanning_rack', film: 'tanning_rack', name: 'Tanning Rack', say: 'It turns leather into tanned leather, which makes better work likelier and which Reinforced packs need. It has no screen.', pic: 'large_tanning_rack', size: '3 blocks wide, 1 deep, 2 tall.',
    steps: [
      ['Get some bark', 'Strip a log with an axe and a piece of bark falls off. You need one for each hide.'],
      ['Hang leather and add bark', 'Right-click with leather to hang up to 4 hides side by side. Right-click with bark to fill the trough below.'],
      ['Hold right click', 'You brush the hides dark one after the other, 2 seconds each. Or leave them, and they are ready after 30 seconds.'],
      ['Take the leather', 'Let go, then right-click a dark hide. Keep holding to take them all.']],
    tips: ['Sneak and right-click with an empty hand to take back raw hides and bark.'] },
  { id: 'spinning_wheel', film: 'spinning_wheel', name: 'Spinning Wheel', say: 'It spins string and gold into gilded thread. You need that for Gilded packs and better, and one gilded thread does the work of 4 string. It has no screen.', pic: 'large_spinning_wheel', size: '3 blocks wide, 1 deep, 2 tall.',
    steps: [
      ['Put on string', 'Right-click the tall stick with string, up to 8.'],
      ['Add gold', 'Right-click the leather pocket with gold nuggets or ingots, up to 18 nuggets’ worth.'],
      ['Hold right click', 'The wheel turns. Each thread takes 3 seconds, 1 string and 2 gold nuggets. Let go to pause.'],
      ['Take the thread', 'It winds onto the spool, up to 8. Let go, then click the spool to take it.']],
    tips: ['Sneak and right-click with an empty hand to take back string and gold.'] },
];
const ALL_STATIONS = ['Words under the crosshair say what a click will do on the part you look at.', 'While you hold a station you see an outline of the blocks it takes. White fits. Red shows what is in the way.', 'Small stations that already stand in your world keep working, with everything on them. Break one and set it down again to get this size.'];
const INSIDE = [
  ['open_45c_crafting_table', 'Workbench Roll', 'A crafting table that takes what is missing from the pack. Fine adds a stonecutter and a loom, Masterwork a smithing table.', 'p:workbench_module'],
  ['open_45e_furnace', 'Kiln', 'A furnace. It also smelts what is in the pack by itself.', 'p:kiln_module'],
  ['open_45b_brewing_stand', 'Still', 'A brewing stand. It also brews what is in the pack by itself.', 'p:still_module'],
  ['open_45_stations_pack', 'Anvil Kit and the others together', 'Every name with a line under it opens. The Anvil Kit is a field anvil.', 'p:anvil_kit_module'],
];
// Newest first: version, then [title, text] for each thing.
const NEWS = [
  ['Version 0.19', [
    ['Menus made of blocks', 'Menus now have the shapes of the game’s own, made of the leather of the pack you open. The older looks are still in the settings.'],
    ['Stations in a pack match', 'The crafting table, furnace, brewing stand and anvil in a pack are each drawn in their own material.']]],
  ['Version 0.18', [
    ['The pack harness', 'Hang a bed, lantern, bowl, campfire and wool on the outside of a pack. Five harnesses and five fittings.']]],
  ['Version 0.17', [
    ['Choose your menu look', 'Four looks in the settings menu. It is your own choice, also on a server.'],
    ['Clearer search', 'On 26.3, items that don’t match are faded again while you search.']]],
  ['Version 0.16', [
    ['A new name', 'Packwright became Packhold. Items, commands and worlds stay the same.'],
    ['Large stations', 'The bench, the rack and the wheel are bigger and worked by hand. You see an outline before you place one. Small ones in your world keep working.'],
    ['Search the whole pack', 'Search looks through every page and every pouch.'],
    ['The mouse wheel moves items', 'Down sends one away and up gets one.'],
    ['A project page in the handbook', 'It collects what you want to make and counts what is still missing.'],
    ['One version for everyone', 'On 1.20.1, a server and all its players need the same version of the mod.']]],
];
