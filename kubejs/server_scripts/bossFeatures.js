// 32 个 BOSS 的影中追思关键词
const BOSS_REMEMBRANCE_FEATURES = {
    // vol.2 坠落的挽歌
    'twilightforest:naga': '蛇环',
    'twilightforest:lich': '诡识',
    'cataclysm:ignis': '劫火',
    'cataclysm:ender_guardian': '终垒',
    'cataclysm:netherite_monstrosity': '熔铸',

    // vol.3 终章
    'terramity:trial_guardian': '不熄',
    'terramity:gob': '镀金',
    'terramity:super_sniffer': '嗅猎',
    'terramity:virtue': '旧判',
    'terramity:enchanter_merlin': '秘仪',
    'terramity:sorceress_circe': '惑咒',
    'terramity:gundalf': '终巫',
    'hadean_breathe:hadean_enforcer': '冥焰',
    'minecraft:ender_dragon': '虚寂',
    'minecraft:wither': '凋零',
    'cataclysm:the_harbinger': '先驱',
    'cataclysm:the_leviathan': '渊窥',
    'cataclysm:ancient_remnant': '骨契',
    'alexscaves:magnetron': '磁核',
    'alexscaves:watcher': '窥心',
    'alexscaves:forsaken': '弃音',
    'alexscaves:licowitch': '糖咒',
    'alexscaves:luxtructosaurus': '暝煌',
    'twilightforest:snow_queen': '霜冠',
    'twilightforest:ur_ghast': '暮痕',
    'twilightfinalexpansion:lord_of_plateau': '纯力',
    'twilightfinalexpansion:cube_of_the_apocalypse': '天启',
    'twilightfinalexpansion:the_sunrise_and_moonset_of_twilight_forest': '破时',
    'cataclysm:scylla': '风暴',
    'cataclysm:maledictus': '寒咒',
    'twilightforest:hydra': '九首',
    'kubejs:void_eye': '蚀日'
}

EntityEvents.spawned(event => {
    let entity = event.entity
    if (!entity) return

    let feature = BOSS_REMEMBRANCE_FEATURES[String(entity.type)]
    if (!feature) return

    entity.persistentData.putString('feature', feature)
})
