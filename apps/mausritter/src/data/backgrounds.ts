export type Background = {
  hp: number
  pips: number
  name: string
  itemA: string
  itemB: string
}

// One row per HP then pips: 1/1, 1/2 ... 1/6, 2/1 ... 6/6.
const ROWS: [name: string, itemA: string, itemB: string][] = [
  ['Test subject', 'Spell: Magic missile', 'Lead coat (Heavy armour)'],
  ['Kitchen forager', 'Shield & jerkin (Light armour)', 'Cookpots'],
  ['Cage dweller', 'Spell: Be understood', 'Bottle of milk'],
  ['Hedge witch', 'Spell: Heal', 'Incense stick'],
  ['Leatherworker', 'Shield & jerkin (Light armour)', 'Shears'],
  ['Street tough', 'Dagger (Light, d6)', 'Flask of coffee'],
  ['Mendicant priest', 'Spell: Restore', 'Holy symbol'],
  ['Beetleherd', 'Hireling: Loyal beetle', 'Pole, 6"'],
  ['Ale brewer', 'Hireling: Drunken torchbearer', 'Small barrel of ale'],
  ['Fishermouse', 'Net', 'Needle (Light, d6)'],
  ['Blacksmith', 'Hammer (Medium, d6/d8)', 'Metal file'],
  ['Wireworker', 'Wire, spool', 'Electric lantern'],
  ['Woodcutter', 'Axe (Medium, d6/d8)', 'Twine, roll'],
  ['Bat cultist', 'Spell: Darkness', 'Bag of bat teeth'],
  ['Tin miner', 'Pickaxe (Medium, d6/d8)', 'Lantern'],
  ['Trash collector', 'Trashhook (Heavy, d10)', 'Mirror'],
  ['Wall rover', 'Fishhook', 'Thread, spool'],
  ['Merchant', 'Hireling: Pack rat', '20p IOU from a noblemouse'],
  ['Raft crew', 'Hammer (Medium, d6/d8)', 'Wooden spikes'],
  ['Worm wrangler', 'Pole, 6"', 'Soap'],
  ['Sparrow rider', 'Fishhook', 'Goggles'],
  ['Sewer guide', 'Metal file', 'Thread, spool'],
  ['Prison guard', 'Chain, 6"', 'Spear (Heavy, d10)'],
  ['Fungus farmer', 'Dried mushroom (as rations)', 'Spore mask'],
  ['Dam builder', 'Shovel', 'Wooden spikes'],
  ['Cartographer', 'Quill & ink', 'Compass'],
  ['Trap thief', 'Block of cheese', 'Glue'],
  ['Vagabond', 'Tent', 'Treasure map, dubious'],
  ['Grain farmer', 'Spear (Heavy, d10)', 'Whistle'],
  ['Message runner', 'Bedroll', 'Documents, sealed'],
  ['Troubadour', 'Musical instrument', 'Disguise kit'],
  ['Gambler', 'Set of loaded dice', 'Mirror'],
  ['Sap tapper', 'Bucket', 'Wooden spikes'],
  ['Bee keeper', 'Jar of honey', 'Net'],
  ['Librarian', 'Scrap of obscure book', 'Quill & ink'],
  ['Pauper noblemouse', 'Felt hat', 'Perfume'],
]

export const BACKGROUNDS: Background[] = ROWS.map(([name, itemA, itemB], i) => ({
  hp: Math.floor(i / 6) + 1,
  pips: (i % 6) + 1,
  name,
  itemA,
  itemB,
}))
