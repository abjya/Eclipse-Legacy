let Villager = Java.loadClass("net.minecraft.world.entity.npc.Villager");
let Player = Java.loadClass("net.minecraft.world.entity.player.Player");

// 影蚀尸
EntityJSEvents.addGoalSelectors("kubejs:blight_zombie", event => {

    event.meleeAttack(4, 4, false);

    event.randomLookAround(5);
})

EntityJSEvents.addGoals("kubejs:blight_zombie", event => {
    let mob = event.entity;
    let followRange = mob.getAttribute("minecraft:generic.follow_range").value;
    event.nearestAttackableTarget(1, Player, 20, true, false, mob => true, mob.boundingBox.inflate(followRange, 25, followRange));
    event.nearestAttackableTarget(2, Villager, 20, true, false, mob => true, mob.boundingBox.inflate(followRange, 25, followRange));
})

// 蚀巢虫
EntityJSEvents.addGoalSelectors("kubejs:blight_silverfish", event => {

    event.meleeAttack(2, 4, false);

    event.randomLookAround(5);
})

EntityJSEvents.addGoals("kubejs:blight_silverfish", event => {
    let mob = event.entity;
    let followRange = mob.getAttribute("minecraft:generic.follow_range").value;
    event.nearestAttackableTarget(1, Player, 20, true, false, mob => true, mob.boundingBox.inflate(followRange, 25, followRange));
})

// 影蚀统御者
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    if (entity.type.toString() !== 'entity.kubejs.sovereign') return;

    let x = entity.x
    let y = entity.y
    let z = entity.z
    let server = event.server;
    if (!server) return;

    let attacker = event.source.actual;
    if (!attacker) return;

    for (let i = 0; i < getRandomArbitrary(2, 12); i++) {
        server.scheduleInTicks(4*i, tick => {
            if (!entity || !entity.isAlive()) return
            entity.teleportTo(x + getRandomArbitrary(-2, 2), y + getRandomArbitrary(-2, 2), z + getRandomArbitrary(-2, 2))
        })
    }
})

// 防止统御者被阴死
// 什么我居然没找到kjs自带的attack事件
NativeEvents.onEvent(LivingDamageEvent, event => {
    let sovereign = event.entity;
    if (String(sovereign.type) !== 'entity.kubejs.blight_sovereign') return;

    let source = event.source.actual;
    if (!source) return;

    let dx = sovereign.x - source.x;
    let dy = sovereign.y - source.y;
    let dz = sovereign.z - source.z;
    let dist = Math.sqrt(dx*dx + dy*dy + dz*dz);// 似乎只能开方🤔

    let maxDist = 50;
    let multiplier = 1 - dist / maxDist;
    if (multiplier < 0) multiplier = 0;

    if (multiplier <= 0) {
        if (source.isPlayer()) {
            source.tell('§7距离引发的衰减似乎使它没有受到任何伤害......');
        }
        event.cancel();
        return;
    }

    let original = event.amount
    if (original >= 100) return;
    event.amount = Math.min(original * multiplier , 40);
})

// 影蚀生物窒息时无敌
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type.toString().includes('blight')) {
        if (entity.isInWall()) {
            event.setCanceled(true)
        }
    }
})

//NPCs
NativeEvents.onEvent(LivingAttackEvent, event => {
    let entityDI = event.entity.type.toString();
    if (entityDI == 'entity.kubejs.scholar' 
        || entityDI == 'entity.kubejs.campfire_cook'
        || entityDI == 'entity.kubejs.wandering_bard'
        || entityDI == 'entity.kubejs.anvil_smith'
    ) {
        event.setCanceled(true)
    }
})