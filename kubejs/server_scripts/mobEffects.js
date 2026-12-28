EntityEvents.spawned('twilightforest:naga', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:fire_resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:medium_rampage', -1, 0))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 1))
})
EntityEvents.spawned('twilightforest:lich', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 1))
    entity.addEffect(new MobEffectInstance('cofh_core:magic_resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:medium_rampage', -1, 0))
    entity.addEffect(new MobEffectInstance('kubejs:eclipse_resistance', -1, 0))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:vampiric_touch', -1, 24))
})
EntityEvents.spawned('cataclysm:ignis', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 6))
})
EntityEvents.spawned('cataclysm:netherite_monstrosity', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
})
EntityEvents.spawned('cataclysm:ender_guardian', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 4))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 0))
})
EntityEvents.spawned('terramity:gob', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 2))
    entity.addEffect(new MobEffectInstance('kubejs:eclipse_resistance', -1, 2))
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 0))
})
// 德天使
EntityEvents.spawned('terramity:virtue', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:strength', -1, 2))
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 4))
})
EntityEvents.spawned('terramity:gundalf', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 0))
})
// 影法师一阶段
EntityEvents.spawned('terramity:sorceress_circe', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
})
EntityEvents.spawned('terramity:enchanter_merlin', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 2))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 6))
})
EntityEvents.spawned('cataclysm:the_harbinger', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 5))
})
EntityEvents.spawned('twilightforest:ur_ghast', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 0))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 4))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 2))
})
EntityEvents.spawned('twilightforest:snow_queen', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 2))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 1))
})
EntityEvents.spawned('twilightforest:hydra', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 1))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 14))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 0))
})
EntityEvents.spawned('alexscaves:luxtructosaurus', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 4))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 4))
})
// 磁控机兵
EntityEvents.spawned('alexscaves:magnetron', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 4))
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 4))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 4))
})
// 利维坦，脱水改成获得十层抗性提升了，不再无敌
EntityEvents.spawned('cataclysm:the_leviathan', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 24))
})
NativeEvents.onEvent(LivingHurtEvent, event =>{
    const entity = event.entity;
    if (entity.type !== 'cataclysm:the_leviathan') return;

    if (!entity.isInWater()) {
        entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 9))
    }
})
EntityEvents.spawned('twilightfinalexpansion:lord_of_plateau', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('cofh_core:magic_resistance', -1, 3))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 1))
})
EntityEvents.spawned('twilightfinalexpansion:cube_of_the_apocalypse', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 3))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 4))
})
EntityEvents.spawned('twilightfinalexpansion:the_sunrise_and_moonset_of_twilight_forest', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 4))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 4))
})
// 凋灵
// 试炼守护者，帮我启动雷霆限伤模式
EntityEvents.spawned('terramity:trial_guardian', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 0))
})
EntityEvents.spawned('alexscaves:watcher', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 49))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 0))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:bone_barrier', -1, 0))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:medium_rampage', -1, 3))
})
EntityEvents.spawned('alexscaves:forsaken', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 9))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 2))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:bone_barrier', -1, 0))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:medium_rampage', -1, 1))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:vampiric_touch', -1, 9))
    entity.addEffect(new MobEffectInstance('hadean_breathe:demonize', -1, 2))
})
EntityEvents.spawned('alexscaves:licowitch', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 7))
    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 4))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:vampiric_touch', -1, 4))
    entity.addEffect(new MobEffectInstance('alexscaves:sugar_rush', -1, 1))
})
// 咒翼灵骸，帮我关掉你自己的药水效果
EntityEvents.spawned('cataclysm:maledictus', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:speed', -1, 5))
})
// mygj受到火焰伤害x1.5
EntityEvents.spawned('hadean_breathe:hadean_enforcer', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 10))
    entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 4))
    entity.addEffect(new MobEffectInstance('minecraft:speed', -1, 2))
    entity.addEffect(new MobEffectInstance('born_in_chaos_v1:light_rampage', -1, 5))
})
EntityEvents.spawned('cataclysm:scylla', event => {
    const entity = event.entity;
    entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 6))
})