// KubeJS Server Script: Electricity Integration
// Version: v2.3.1
// This script unifies wires, cutting recipes, gating cables, and resolving redundant items.

ServerEvents.recipes(event => {
  // ==========================================
  // 1. SERRA MECÂNICA (create:cutting) E MOLDES
  // ==========================================
  
  // A. Cobre (Copper)
  event.remove({ id: 'create:cutting/compat/immersiveengineering/wire_copper' })
  event.remove({ id: 'create_new_age:cutting/copper_wire' })
  event.remove({ id: 'powergrid:cutting/copper_wire_cutting' })
  
  event.custom({
    type: 'create:cutting',
    ingredients: [{ tag: 'forge:plates/copper' }],
    processingTime: 50,
    results: [{ count: 4, item: 'immersiveengineering:wire_copper' }]
  }).id('foundry_frontier:cutting/copper_wire_canonic')

  // B. Alumínio (Aluminum)
  event.remove({ id: 'create:cutting/compat/immersiveengineering/wire_aluminum' })
  event.custom({
    type: 'create:cutting',
    ingredients: [{ tag: 'forge:plates/aluminum' }],
    processingTime: 50,
    results: [{ count: 4, item: 'immersiveengineering:wire_aluminum' }]
  }).id('foundry_frontier:cutting/aluminum_wire_canonic')

  // C. Electrum
  event.remove({ id: 'create:cutting/compat/immersiveengineering/wire_electrum' })
  event.custom({
    type: 'create:cutting',
    ingredients: [{ tag: 'forge:plates/electrum' }],
    processingTime: 50,
    results: [{ count: 4, item: 'immersiveengineering:wire_electrum' }]
  }).id('foundry_frontier:cutting/electrum_wire_canonic')

  // D. Chumbo (Lead)
  event.remove({ id: 'create:cutting/compat/immersiveengineering/wire_lead' })
  event.custom({
    type: 'create:cutting',
    ingredients: [{ tag: 'forge:plates/lead' }],
    processingTime: 50,
    results: [{ count: 4, item: 'immersiveengineering:wire_lead' }]
  }).id('foundry_frontier:cutting/lead_wire_canonic')

  // E. Aço (Steel)
  event.remove({ id: 'create:cutting/compat/immersiveengineering/wire_steel' })
  event.custom({
    type: 'create:cutting',
    ingredients: [{ tag: 'forge:plates/steel' }],
    processingTime: 50,
    results: [{ count: 4, item: 'immersiveengineering:wire_steel' }]
  }).id('foundry_frontier:cutting/steel_wire_canonic')

  // F. Ferro (Iron) - Serra Mecânica e Stonecutter
  event.remove({ id: 'powergrid:cutting/iron_wire_cutting' })
  event.custom({
    type: 'create:cutting',
    ingredients: [{ tag: 'forge:plates/iron' }],
    processingTime: 50,
    results: [{ count: 4, item: 'powergrid:iron_wire' }]
  }).id('foundry_frontier:cutting/iron_wire_canonic')

  // Adicionar receita no stonecutter de chapa de ferro -> fio de ferro do Power Grid
  event.stonecutting('4x powergrid:iron_wire', 'create:iron_sheet').id('foundry_frontier:stonecutting/iron_wire')

  // Remover receitas de decalques decorativos do Create Deco no Stonecutter usando a chapa de ferro comum
  event.remove({ type: 'minecraft:stonecutting', input: 'create:iron_sheet' })

  // Recriar os decalques decorativos em receitas shapeless de bancada (papel + corante + iron nugget)
  const decals = [
    { name: 'creeper', dye: '#forge:dyes/yellow' },
    { name: 'cross', dye: '#forge:dyes/yellow' },
    { name: 'down', dye: '#forge:dyes/black' },
    { name: 'down_left', dye: '#forge:dyes/black' },
    { name: 'down_right', dye: '#forge:dyes/black' },
    { name: 'electrical', dye: '#forge:dyes/yellow' },
    { name: 'fire', dye: '#forge:dyes/red' },
    { name: 'fire_diamond', dye: '#forge:dyes/red' },
    { name: 'flow', dye: '#forge:dyes/blue' },
    { name: 'fluid', dye: '#forge:dyes/blue' },
    { name: 'ice', dye: '#forge:dyes/blue' },
    { name: 'left', dye: '#forge:dyes/black' },
    { name: 'no_entry', dye: '#forge:dyes/yellow' },
    { name: 'radioactive', dye: '#forge:dyes/yellow' },
    { name: 'right', dye: '#forge:dyes/black' },
    { name: 'skull', dye: '#forge:dyes/yellow' },
    { name: 'top_left', dye: '#forge:dyes/black' },
    { name: 'top_right', dye: '#forge:dyes/black' },
    { name: 'up', dye: '#forge:dyes/black' },
    { name: 'warning', dye: '#forge:dyes/yellow' }
  ]

  decals.forEach(decal => {
    event.shapeless(`createdeco:decal_${decal.name}`, [
      'minecraft:paper',
      decal.dye,
      '#forge:nuggets/iron'
    ]).id(`foundry_frontier:crafting/decal_${decal.name}`)
  })


  // ==========================================
  // 2. CICLOS DE CONVERSÃO SHAPELESS (1:1)
  // ==========================================
  
  // A. Cobre (5 fios)
  event.shapeless('powergrid:wire', 'immersiveengineering:wire_copper').id('foundry_frontier:conversion/wire_copper_ie_to_pg')
  event.shapeless('create_new_age:copper_wire', 'powergrid:wire').id('foundry_frontier:conversion/wire_copper_pg_to_cna')
  event.shapeless('createaddition:copper_wire', 'create_new_age:copper_wire').id('foundry_frontier:conversion/wire_copper_cna_to_cca')
  event.shapeless('tfmg:copper_wire', 'createaddition:copper_wire').id('foundry_frontier:conversion/wire_copper_cca_to_tfmg')
  event.shapeless('immersiveengineering:wire_copper', 'tfmg:copper_wire').id('foundry_frontier:conversion/wire_copper_tfmg_to_ie')

  // B. Ferro (3 fios)
  event.shapeless('create_new_age:overcharged_iron_wire', 'powergrid:iron_wire').id('foundry_frontier:conversion/wire_iron_pg_to_cna')
  event.shapeless('createaddition:iron_wire', 'create_new_age:overcharged_iron_wire').id('foundry_frontier:conversion/wire_iron_cna_to_cca')
  event.shapeless('powergrid:iron_wire', 'createaddition:iron_wire').id('foundry_frontier:conversion/wire_iron_cca_to_pg')

  // C. Ouro (3 fios)
  event.shapeless('powergrid:golden_wire', 'createaddition:gold_wire').id('foundry_frontier:conversion/wire_gold_cca_to_pg')
  event.shapeless('create_new_age:overcharged_golden_wire', 'powergrid:golden_wire').id('foundry_frontier:conversion/wire_gold_pg_to_cna')
  event.shapeless('createaddition:gold_wire', 'create_new_age:overcharged_golden_wire').id('foundry_frontier:conversion/wire_gold_cna_to_cca')

  // D. Alumínio (2 fios)
  event.shapeless('tfmg:aluminum_wire', 'immersiveengineering:wire_aluminum').id('foundry_frontier:conversion/wire_aluminum_ie_to_tfmg')
  event.shapeless('immersiveengineering:wire_aluminum', 'tfmg:aluminum_wire').id('foundry_frontier:conversion/wire_aluminum_tfmg_to_ie')


  // ==========================================
  // 3. GATING DE CABOS ELÉTRICOS (MEKANISM & POWAH)
  // ==========================================
  
  // A. Mekanism - Universal Cable Básico
  event.remove({ id: 'mekanism:transmitter/universal_cable/basic' })
  event.shaped('8x mekanism:basic_universal_cable', [
    'S#S'
  ], {
    S: '#forge:ingots/steel',
    '#': 'powergrid:insulated_copper_wire'
  }).id('foundry_frontier:mekanism/basic_universal_cable_gated')

  // B. Powah - Removendo crafts alternativos que ignoram upgrades de tiers
  const powahCables = ['basic', 'hardened', 'blazing', 'niotic', 'spirited', 'nitro']
  powahCables.forEach(tier => {
    event.remove({ id: `powah:crafting/cable_${tier}_2` })
  })

  // C. Powah - Gating do Cable Starter
  event.remove({ id: 'powah:crafting/cable_starter' })
  event.shaped('12x powah:energy_cable_starter', [
    'ddd',
    'wtw',
    'ddd'
  ], {
    d: 'powah:dielectric_rod_horizontal',
    w: '#forge:wires/copper',
    t: 'powah:capacitor_basic_tiny'
  }).id('foundry_frontier:powah/cable_starter_gated')


  // ==========================================
  // 4. MORE CREATE BURNERS & COMPATIBILIDADES
  // ==========================================
  
  // A. Desativar Bobinas do More Create Burners
  event.remove({ id: 'moreburners:copper_coil' })
  event.remove({ id: 'moreburners:resistance_coil' })

  // B. Modificar Electric Burner para usar a bobina do Power Grid
  event.remove({ id: 'moreburners:electric_burner' })
  event.shaped('moreburners:electric_burner', [
    'ABA',
    ' C ',
    ' D '
  ], {
    A: 'minecraft:tinted_glass',
    B: 'powergrid:copper_coil',
    C: 'create:andesite_casing',
    D: 'create:empty_blaze_burner'
  }).id('foundry_frontier:moreburners/electric_burner_canonic')

  // C. Modificar Sequenced Assembly do Heat Upgrade para usar a bobina de aquecimento do Power Grid
  // ID original: moreburners:sequenced_assembly/heat_upgrade
  event.remove({ id: 'moreburners:sequenced_assembly/heat_upgrade' })
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'create:sturdy_sheet' },
    transitionalItem: { item: 'moreburners:incomplete_heat_upgrade' },
    loops: 1,
    sequence: [
      {
        type: 'create:filling',
        ingredients: [
          { item: 'moreburners:incomplete_heat_upgrade' },
          { fluid: 'minecraft:lava', amount: 125, nbt: {} }
        ],
        results: [{ item: 'moreburners:incomplete_heat_upgrade' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'moreburners:incomplete_heat_upgrade' },
          { item: 'powergrid:heating_coil' }
        ],
        results: [{ item: 'moreburners:incomplete_heat_upgrade', count: 1 }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'moreburners:incomplete_heat_upgrade' }],
        results: [{ item: 'moreburners:incomplete_heat_upgrade' }]
      }
    ],
    results: [{ item: 'moreburners:heat_upgrade' }]
  }).id('foundry_frontier:moreburners/heat_upgrade_integrated')

  // D. Desativar Ember Burner
  event.remove({ id: 'moreburners:ember_burner' })


  // ==========================================
  // 5. UNIFICAÇÃO DA CHAPA DE ZINCO (Power Grid vs Create Addition)
  // ==========================================
  
  // A. Desativar prensagem da chapa de zinco do Power Grid
  event.remove({ id: 'powergrid:pressing/zinc_sheet' })

  // B. Substituir output nas sequenced assembly do Power Grid
  event.remove({ id: 'powergrid:sequenced_assembly/battery' })
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'powergrid:conductive_casing' },
    transitionalItem: { item: 'powergrid:incomplete_battery' },
    loops: 3,
    results: [
      { chance: 100.0, item: 'powergrid:battery' },
      { chance: 5.0, item: 'powergrid:conductive_casing' },
      { chance: 2.0, item: 'create:copper_sheet' },
      { chance: 2.0, item: 'createaddition:zinc_sheet' } // Corrigido para do Create Addition
    ],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [{ item: 'powergrid:incomplete_battery' }, { tag: 'forge:plates/copper' }],
        results: [{ item: 'powergrid:incomplete_battery' }]
      },
      {
        type: 'create:deploying',
        ingredients: [{ item: 'powergrid:incomplete_battery' }, { tag: 'forge:plates/zinc' }],
        results: [{ item: 'powergrid:incomplete_battery' }]
      },
      {
        type: 'create:filling',
        ingredients: [{ item: 'powergrid:incomplete_battery' }, { amount: 250, fluid: 'powergrid:acid', nbt: {} }],
        results: [{ item: 'powergrid:incomplete_battery' }]
      }
    ]
  }).id('foundry_frontier:powergrid/battery_assembled')

  event.remove({ id: 'powergrid:sequenced_assembly/electrical_gizmo' })
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { tag: 'forge:plates/zinc' },
    transitionalItem: { item: 'powergrid:incomplete_electrical_gizmo' },
    loops: 1,
    results: [
      { chance: 100.0, item: 'powergrid:electrical_gizmo' },
      { chance: 7.0, item: 'createaddition:zinc_sheet' }, // Corrigido para do Create Addition
      { chance: 5.0, item: 'create:polished_rose_quartz' },
      { chance: 3.0, item: 'minecraft:gold_nugget' },
      { chance: 2.0, item: 'create:copper_nugget' },
      { chance: 3.0, item: 'minecraft:repeater' }
    ],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [{ item: 'powergrid:incomplete_electrical_gizmo' }, { tag: 'forge:copper_coils' }],
        results: [{ item: 'powergrid:incomplete_electrical_gizmo' }]
      },
      {
        type: 'create:deploying',
        ingredients: [{ item: 'powergrid:incomplete_electrical_gizmo' }, { item: 'create:electron_tube' }],
        results: [{ item: 'powergrid:incomplete_electrical_gizmo' }]
      },
      {
        type: 'create:deploying',
        ingredients: [{ item: 'powergrid:incomplete_electrical_gizmo' }, { item: 'powergrid:integrated_circuit' }],
        results: [{ item: 'powergrid:incomplete_electrical_gizmo' }]
      },
      {
        type: 'create:deploying',
        ingredients: [{ item: 'powergrid:incomplete_electrical_gizmo' }, { item: 'minecraft:gold_nugget' }],
        results: [{ item: 'powergrid:incomplete_electrical_gizmo' }]
      }
    ]
  }).id('foundry_frontier:powergrid/electrical_gizmo_assembled')
})
