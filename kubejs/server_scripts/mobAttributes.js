// 戈布
EntityEvents.spawned('terramity:gob', event => {
    const wither = event.entity;

    wither.setMaxHealth(2000)
    wither.setHealth(2000)
})
// 德天使
EntityEvents.spawned('terramity:virtue', event => {
    const wither = event.entity;

    wither.setMaxHealth(5000)
    wither.setHealth(5000)
}) 
MEJSEvents.entityTick(event => {
    const entity = event.entity;
    if (event.level.time % 20 !== 0) return;

    if (!entity || entity.type !== 'terramity:virtue') return;

    entity.heal(15)
})
// 甘道夫
EntityEvents.spawned('terramity:gundalf', event => {
    const wither = event.entity;

    wither.setMaxHealth(9000)
    wither.setHealth(9000)
})
// 影法师
EntityEvents.spawned('terramity:sorceress_circe', event => {
    const wither = event.entity;

    wither.setMaxHealth(2000)
    wither.setHealth(2000)
})
EntityEvents.spawned('terramity:enchanter_merlin', event => {
    const wither = event.entity;

    wither.setMaxHealth(3000)
    wither.setHealth(3000)
})
// minhuang龙
MEJSEvents.entityTick(event => {
    const entity = event.entity;
    if (event.level.time % 20 !== 0) return;
    
    if (!entity || entity.type !== 'alexscaves:luxtructosaurus') return;

    entity.heal(200)
})
// 凋灵
EntityEvents.spawned('minecraft:wither', event => {
    const wither = event.entity;

    const server = event.server;
    server.scheduleInTicks(225, tick => {
        wither.setMaxHealth(9200)
        wither.setHealth(9200)
    })
})
MEJSEvents.entityTick(event => {
    const entity = event.entity;
    if (event.level.time % 20 !== 0) return;
    if (!entity || entity.type !== 'minecraft:wither') return;

    entity.heal(320)
})
// 试炼守护者
EntityEvents.spawned('terramity:trial_guardian', event => {
    const wither = event.entity;

    wither.setMaxHealth(3900)
    wither.setHealth(3900)
})
// 超级嗅探兽
EntityEvents.spawned('terramity:super_sniffer', event => {
    const wither = event.entity;

    wither.setMaxHealth(8000)
    wither.setHealth(8000)
})
// 末影龙
EntityEvents.spawned('minecraft:ender_dragon', event => {
    const server = event.server;
    const uuid = event.entity.getUuid()// 奇怪啊为什么.UUID就不行

    server.persistentData.putString('EnderDragon', uuid)
})
MEJSEvents.entityTick(event => {
    const entity = event.entity;
    const level = event.level;
    if (level.time % 20 !== 0) return;
    if (!entity || entity.type !== 'minecraft:ender_dragon') return;

    entity.heal(5000)
})
// 远古遗魂
MEJSEvents.entityTick(event => {
    const entity = event.entity;
    if (event.level.time % 20 !== 0) return;
    if (!entity || entity.type !== 'cataclysm:ancient_remnant') return;

    entity.heal(80)
})

// 暮色森林本体BOSS：属性修改不生效，改用运行时设置
EntityEvents.spawned('twilightforest:naga', event => {
    const entity = event.entity;
    if (entity.persistentData.getBoolean('twilightHpSet')) return;
    entity.persistentData.putBoolean('twilightHpSet', true);
    entity.setMaxHealth(120)
    entity.setHealth(120)
})
EntityEvents.spawned('twilightforest:lich', event => {
    const entity = event.entity;
    if (entity.persistentData.getBoolean('twilightHpSet')) return;
    entity.persistentData.putBoolean('twilightHpSet', true);
    entity.setMaxHealth(100)
    entity.setHealth(100)
})
EntityEvents.spawned('twilightforest:ur_ghast', event => {
    const entity = event.entity;
    if (entity.persistentData.getBoolean('twilightHpSet')) return;
    entity.persistentData.putBoolean('twilightHpSet', true);
    entity.setMaxHealth(1111)
    entity.setHealth(1111)
})
EntityEvents.spawned('twilightforest:snow_queen', event => {
    const entity = event.entity;
    if (entity.persistentData.getBoolean('twilightHpSet')) return;
    entity.persistentData.putBoolean('twilightHpSet', true);
    entity.setMaxHealth(1200)
    entity.setHealth(1200)
})
EntityEvents.spawned('twilightforest:hydra', event => {
    const entity = event.entity;
    if (entity.persistentData.getBoolean('twilightHpSet')) return;
    entity.persistentData.putBoolean('twilightHpSet', true);
    entity.setMaxHealth(1100)
    entity.setHealth(1100)
})


// 结局2：随时间累积的全局强度
EntityEvents.spawned(event => {
    let entity = event.entity
    if (!entity || !entity.monster) return
    let tier = 0
    try {
        let EndingData = Java.loadClass('com.abjya.eclipse_legacy.ritual.EndingData')
        tier = EndingData.get(event.level).getTier()
    } catch (err) {
        tier = 0
    }
    if (tier <= 0) return
    let bonus = tier * 0.5
    try {
        let hp = entity.getAttribute('minecraft:generic.max_health')
        if (hp) hp.setBaseValue(hp.getBaseValue() * (1 + bonus))
        let atk = entity.getAttribute('minecraft:generic.attack_damage')
        if (atk) atk.setBaseValue(atk.getBaseValue() * (1 + bonus * 0.6))
    } catch (e) {}
})
