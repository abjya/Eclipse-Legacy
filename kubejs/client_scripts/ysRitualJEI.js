// 影蚀叩问仪式 JEI 配方（由 eclipseYS.js 的 RITUALS 生成）
JEIKubeJSEvents.registerCategories(event => {
  event.create('eclipse_legacy:ys_ritual', cat => cat
    .title(Text.of('影蚀叩问'))
    .icon('kubejs:anchor_pillar_active')
    .size(110, 74)
    .inputSlot('offer', 4, 4)
    .inputSlot('m1', 28, 4)
    .inputSlot('m2', 28, 26)
    .inputSlot('m3', 28, 48)
    .arrow(52, 26, 200)
    .outputSlot('out', 78, 26)
    .catalyst('kubejs:anchor_pillar_active'))
})

JEIKubeJSEvents.registerRecipes(event => {
  const RITUALS = [
    { id: 'flame', offer: 'twilightforest:lich_trophy', materials: ['minecraft:blaze_powder', 'moonstone:ectoplasmball', 'iceandfire:fire_stew'], reward: 'cataclysm:flame_eye' },
    { id: 'monsterous', offer: 'born_in_chaos_v1:scarlet_stained_glass', materials: ['minecraft:deepslate', 'legendary_monsters:chiseled_ancient_dripstone_shard', 'moonstone:ectoplasmball'], reward: 'cataclysm:monstrous_eye' },
    { id: 'ender', offer: 'minecraft:ender_eye', materials: ['celestial_artifacts:nebula_cube', 'cataclysm:ignitium_ingot', 'cataclysm:lava_power_cell'], reward: 'cataclysm:void_eye' },
    { id: 'moshizhinao', offer: 'terramity:warden_soul', materials: ['cataclysm:lava_power_cell', 'cataclysm:gauntlet_of_guard', 'moonstone:nightmare_virus'], reward: 'moonstone:nightmare_base_stone_brain' },
    { id: 'erandequanli', offer: 'terramity:prismatic_gauntlet', materials: ['cataclysm:abyssal_egg', 'moonstone:nightmare_virus', 'minecraft:nether_star'], reward: 'moonstone:nightmare_base_start_power' },
    { id: 'lingnianyaojie', offer: 'gobber2:gobber2_ring_nether', materials: ['hadean_breathe:haderite_ingot', 'terramity:band_of_power', 'moonstone:nightmare_virus'], reward: 'moonstone:ring' },
    { id: 'water', offer: 'moonstone:diemug', materials: ['kubejs:wizard_fragment', 'moonstone:nightmare_virus', 'kubejs:fear_fragment'], reward: 'moonstone:nightmarewater' },
    { id: 'luopuo', offer: 'twilightfinalexpansion:solidified_rune', materials: ['moonstone:mayhemcrystal', 'moonstone:nightmare_base_reversal_orb', 'moonstone:nightmare_virus'], reward: 'moonstone:nightmare_base_redemption_down_and_out' },
    { id: 'shenyuanzhisuo', offer: 'celestial_core:warden_sclerite', materials: ['twilightfinalexpansion:fiery_air', 'moonstone:thefruit', 'celestial_core:warden_sclerite'], reward: 'celestial_artifacts:lock_of_abyss' },
    { id: 'shenyuanjianqiao', offer: 'dummmmmmy:target_dummy', materials: ['celestial_artifacts:titan_scabbard', 'terramity:energized_core', 'celestial_artifacts:twisted_scabbard'], reward: 'kubejs:abyss_titan_scabbard' },
    { id: 'beizhouzhedetuteng', offer: 'kubejs:revelation_core', materials: ['celestial_artifacts:life_etching', 'moonstone:thefruit', 'celestial_artifacts:end_etching'], reward: 'celestial_artifacts:cursed_totem' },
    { id: 'killer', offer: 'cataclysm:remnant_skull', materials: ['moonstone:ectoplasmtree', 'moonstone:thefruit', 'gobber2:gobber2_medallion_nether'], reward: 'moonstone:killer' },
    { id: 'final', offer: 'kubejs:eclipse_cata_heart', materials: ['kubejs:eclipse_core_fate_2', 'kubejs:revelation_core', 'terramity:shadowflame_stone'], reward: 'kubejs:eclipse_cata' },
    { id: 'campfire', offer: 'minecraft:campfire', materials: ['minecraft:charcoal', 'kubejs:eclipse_fragment', 'kubejs:wizard_fragment'], reward: 'kubejs:campfire_cook' },
    { id: 'smith', offer: 'minecraft:anvil', materials: ['iceandfire:troll_weapon_hammer', 'kubejs:eclipse_fragment', 'kubejs:wizard_fragment'], reward: 'kubejs:anvil_smith' },
    { id: 'bard', offer: 'iceandfire:dragon_flute', materials: ['minecraft:iron_ingot', 'kubejs:eclipse_fragment', 'kubejs:wizard_fragment'], reward: 'kubejs:wandering_bard' },
    { id: 'enda', offer: 'moonstone:nightmare_virus', materials: ['kubejs:eclipse_cata_heart', 'celestial_artifacts:life_etching', 'kubejs:eclipse_core_fate_3'], reward: 'kubejs:stabilizer_core' },
    { id: 'endb', offer: 'moonstone:thefruit', materials: ['kubejs:eclipse_cata_heart', 'celestial_artifacts:life_etching', 'kubejs:eclipse_core_fate_3'], reward: 'kubejs:stabilizer_core' },
  ]
  for (const ritual of RITUALS) {
    event.add('eclipse_legacy:ys_ritual', r => r
      .slot('offer', ritual.offer)
      .slot('m1', ritual.materials[0])
      .slot('m2', ritual.materials[1])
      .slot('m3', ritual.materials[2])
      .slot('out', ritual.reward))
  }
})
