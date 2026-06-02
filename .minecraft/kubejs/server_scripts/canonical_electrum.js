// KubeJS Server Script: Canonical Electrum Unification
// Version: v2.3.1
// This script unifies the Electrum family under Immersive Engineering.

const CANONICAL_ELECTRUM = {
  ingot: 'immersiveengineering:ingot_electrum',
  nugget: 'immersiveengineering:nugget_electrum',
  block: 'immersiveengineering:storage_electrum',
  plate: 'immersiveengineering:plate_electrum',
  wire: 'immersiveengineering:wire_electrum',
  dust: 'immersiveengineering:dust_electrum',
  
  duplicateIngot: 'createaddition:electrum_ingot',
  duplicateNugget: 'createaddition:electrum_nugget',
  duplicateBlock: 'createaddition:electrum_block',
  duplicateSheet: 'createaddition:electrum_sheet',
  duplicateWire: 'createaddition:electrum_wire',
  
  duplicateRecipeIds: [
    'createaddition:crafting/electrum', // descompactar bloco
    'createaddition:crafting/electrum_block', // lingote -> bloco
    'createaddition:crafting/electrum_ingot', // pepita -> lingote
    'createaddition:crafting/electrum_nugget', // lingote -> pepita
    'createaddition:pressing/electrum_ingot', // pressing -> sheet
    'createaddition:rolling/electrum_plate' // rolling -> wire
  ]
}

// 1. Modificações de Tags (Item e Bloco)
ServerEvents.tags('item', event => {
  // Garantir canônico nas tags
  event.add('forge:ingots/electrum', CANONICAL_ELECTRUM.ingot)
  event.add('forge:nuggets/electrum', CANONICAL_ELECTRUM.nugget)
  event.add('forge:storage_blocks/electrum', CANONICAL_ELECTRUM.block)
  event.add('forge:plates/electrum', CANONICAL_ELECTRUM.plate)
  event.add('forge:wires/electrum', CANONICAL_ELECTRUM.wire)
  event.add('forge:dusts/electrum', CANONICAL_ELECTRUM.dust)

  // Remover duplicados das tags
  event.remove('forge:ingots/electrum', CANONICAL_ELECTRUM.duplicateIngot)
  event.remove('forge:nuggets/electrum', CANONICAL_ELECTRUM.duplicateNugget)
  event.remove('forge:storage_blocks/electrum', CANONICAL_ELECTRUM.duplicateBlock)
  event.remove('forge:plates/electrum', CANONICAL_ELECTRUM.duplicateSheet)
  event.remove('forge:wires/electrum', CANONICAL_ELECTRUM.duplicateWire)
})

ServerEvents.tags('block', event => {
  event.add('forge:storage_blocks/electrum', CANONICAL_ELECTRUM.block)
  event.remove('forge:storage_blocks/electrum', CANONICAL_ELECTRUM.duplicateBlock)
})

// 2. Modificações de Receitas
ServerEvents.recipes(event => {
  // Remover receitas duplicadas explícitas
  CANONICAL_ELECTRUM.duplicateRecipeIds.forEach(id => {
    event.remove({ id: id })
  })

  // Substituir inputs e remover outputs para Lingote
  event.replaceInput({}, CANONICAL_ELECTRUM.duplicateIngot, CANONICAL_ELECTRUM.ingot)
  event.remove({ output: CANONICAL_ELECTRUM.duplicateIngot })

  // Substituir inputs e remover outputs para Pepita
  event.replaceInput({}, CANONICAL_ELECTRUM.duplicateNugget, CANONICAL_ELECTRUM.nugget)
  event.remove({ output: CANONICAL_ELECTRUM.duplicateNugget })

  // Substituir inputs e remover outputs para Bloco
  event.replaceInput({}, CANONICAL_ELECTRUM.duplicateBlock, CANONICAL_ELECTRUM.block)
  event.remove({ output: CANONICAL_ELECTRUM.duplicateBlock })

  // Substituir inputs e remover outputs para Chapa (Sheet)
  event.replaceInput({}, CANONICAL_ELECTRUM.duplicateSheet, CANONICAL_ELECTRUM.plate)
  event.remove({ output: CANONICAL_ELECTRUM.duplicateSheet })

  // Substituir inputs e remover outputs para Fio (Wire)
  event.replaceInput({}, CANONICAL_ELECTRUM.duplicateWire, CANONICAL_ELECTRUM.wire)
  event.remove({ output: CANONICAL_ELECTRUM.duplicateWire })

  // 3. Recriar receitas do Create usando itens canônicos
  
  // A. Mistura de Ouro e Prata (Create Mixing)
  event.remove({ id: 'createaddition:mixing/electrum' })
  event.custom({
    type: 'create:mixing',
    ingredients: [
      { tag: 'forge:ingots/gold' },
      { tag: 'forge:ingots/silver' }
    ],
    results: [
      { item: CANONICAL_ELECTRUM.ingot, count: 2 }
    ],
    heatRequirement: 'heated'
  }).id('foundry_frontier:mixing/electrum_canonic')

  // B. Prensagem de Electrum (Create Pressing)
  event.custom({
    type: 'create:pressing',
    ingredients: [{ tag: 'forge:ingots/electrum' }],
    results: [{ item: CANONICAL_ELECTRUM.plate }]
  }).id('foundry_frontier:pressing/electrum_canonic')

  // C. Laminação de Placa para Fio (Create Addition Rolling)
  event.custom({
    type: 'createaddition:rolling',
    input: { tag: 'forge:plates/electrum' },
    result: { item: CANONICAL_ELECTRUM.wire, count: 2 }
  }).id('foundry_frontier:rolling/electrum_wire_canonic')

  // D. Laminação de Lingote para Vareta (Rod)
  // Como o IE não tem rod de electrum, mantemos a createaddition:electrum_rod,
  // mas garantimos que ela use o lingote do IE como entrada.
  event.remove({ id: 'createaddition:rolling/electrum_ingot' })
  event.custom({
    type: 'createaddition:rolling',
    input: { tag: 'forge:ingots/electrum' },
    result: { item: 'createaddition:electrum_rod', count: 2 }
  }).id('foundry_frontier:rolling/electrum_rod_canonic')
})
