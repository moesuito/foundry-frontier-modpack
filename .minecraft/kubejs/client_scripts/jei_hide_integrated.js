// KubeJS Client Script: JEI Hide Integrated Items
// Version: v2.3.1
// This script hides redundant and disabled items from JEI to prevent player confusion.

JEIEvents.hideItems(event => {
  const itemsToHide = [
    // 1. Chapa de Zinco duplicada do Power Grid
    'powergrid:zinc_sheet',
    
    // 2. Bobinas e metais redundantes/quebrados do More Create Burners
    'moreburners:copper_coil',
    'moreburners:nickel_coil',
    'moreburners:nickel_ingot',
    'moreburners:nickel_nugget',
    'moreburners:ember_burner',
    
    // 3. Família duplicada de Electrum do Create Crafts & Additions
    'createaddition:electrum_ingot',
    'createaddition:electrum_nugget',
    'createaddition:electrum_block',
    'createaddition:electrum_sheet',
    'createaddition:electrum_wire'
  ]
  
  itemsToHide.forEach(item => {
    event.hide(item)
  })
})
