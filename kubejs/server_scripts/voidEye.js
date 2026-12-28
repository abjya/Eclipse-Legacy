// 回血
MEJSEvents.entityTick(event => {
    let level = event.level;
    if (level.time % 20 !== 0) return;

    let entity = event.entity;
    if (entity.type.toString() !== 'entity.kubejs.void_eye') return;

    let uuidStr = entity.persistentData.getString('player');
    if (!uuidStr || uuidStr === '') return;

    let uuid = entity.persistentData.getString('player')
    if (!uuid) return;

    let p = level.getPlayerByUUID(uuid);
    if (!p) return;

    let maxHealth = p.getMaxHealth();
    if (!maxHealth || maxHealth <= 0) return;
    let pHealthReduced = 1 - p.getHealth() / maxHealth;
    if (pHealthReduced < 0) pHealthReduced = 0;
    if (pHealthReduced > 1) pHealthReduced = 1;

    let ifEquipped = false;
    try {
        ifEquipped = p.isCuriosEquipped('celestial_artifacts:life_etching');
    } catch (e) {
        ifEquipped = false;
    }

    let healBase;
    if (!ifEquipped) {
        healBase = 1500;
    } else if (countEtching(entity) >= 4) {
        healBase = 700;
    } else {
        healBase = 1000;
    }

    entity.heal(healBase * (1 + pHealthReduced));
})
// 提高最终伤害
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'entity.kubejs.void_eye') return;

    let effects = attacker.getActiveEffects();
    if (!effects) return;

    let negaCount = 0;
    effects.forEach(effect => {
        if (!effect || !global.isHarmfulEffect(effect)) return;
        negaCount ++
    })

    event.amount *= 1 + 0.01 * negaCount
})
// 减伤
// 免疫窒息也写在这里边得了
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity || entity.type !== 'entity.kubejs.void_eye') return;

    let uuid = entity.persistentData.getString('player')
    if (!uuid) return;

    let p = entity.level.getPlayerByUUID(uuid)
    if (!p) return;

    let source = event.source;
    if (source.is(DamageTypes.FELL_OUT_OF_WORLD)) {
        if (p.isCuriosEquipped('celestial_artifacts:nihility_etching')) {
            event.amount *= 0.65
        } else {
            event.amount *= 0.9
        }
    } else if (source.is(ABYSSAL_MAGIC)) {
        event.amount *= 0.8
    } else if (source.is(DamageTypes.IN_WALL)) {
        event.setCanceled(true)
    } else {
        event.amount *= 0.1
    }
})
// 锁定
function enderlz(level, x, y, z) {
    level.spawnParticles('minecraft:portal', true, x, y, z, 15, 0.5, 0.5, 0.5, 0.1);
}
MEJSEvents.entityTick(event => {
    let level = event.level;
    if (level.time % 20 !== 0) return;

    let entity = event.entity;
    if (!entity || entity.type !== 'entity.kubejs.void_eye') return;

    if (level.dimension !== 'minecraft:the_end') {
        level.tell('§7影蚀的意志渐渐消散了，它对追逐不感兴趣......')
        event.entity.discard()

        return;
    }

    if (!entity.persistentData.getString('player')) return;

    let p = level.getPlayerByUUID(entity.persistentData.getString('player'))
    if (!p) return;

    let jg;
    let ifEquipped = false;
    try {
        if (p.isCuriosEquipped('celestial_artifacts:desire_etching')) {
            ifEquipped = true
        }
    } catch(e) {
        ifEquipped = false
    }

    if (!ifEquipped) {
        jg = 70
    } else if (countEtching(entity) >= 4)  {
        jg = 300
    } else {
        jg = 100
    }

    if (level.time % jg == 0) {
        // 撞击逻辑也在这里
        p.setStatusMessage('§5§o有什么东西正在靠近……')
        level.playSound(null, p.x, p.y, p.z, 'minecraft:entity.warden.heartbeat', 'hostile', 1.0, 1.5)
        level.spawnParticles('minecraft:reverse_portal', true, p.x, p.y + 1, p.z, 0, 0, 0, 60, 1.2)
        entity.triggerAnim('VE', 'charge_cast')
        entity.teleportTo(p.x, p.y, p.z)
        enderlz(level, p.x, p.y + 1, p.z)
    } else {
        // 正常跟随
        if (entity.distanceToEntity(p) < 10) return;

        entity.teleportTo(p.x + getRandomArbitrary(-5, 5), p.y + getRandomArbitrary(1, 2), p.z + getRandomArbitrary(-5, 5))
        entity.lookAt(EntityAnchor.EYES, p.pos)

        enderlz(level, entity.x, entity.y + 1, entity.z);
    }
})
// 撞
MEJSEvents.entityCollision(event => {
    let entity = event.entity;
    let Centity = event.collidedEntity;
    if (!entity || !Centity) return;

    if (entity.type == 'entity.kubejs:void_eye') {
        let now = entity.level.time;
        let last = entity.persistentData.getInt('lastHit');
        if (now - last < 20) return;
        entity.persistentData.putInt('lastHit', now);
        entity.triggerAnim('VE', 'slam_impact')

        let genericSource = entity.damageSources().source(DamageTypes.GENERIC, entity);
        Centity.attack(genericSource, 50)

        if (Centity.isPlayer()) {
            let level = entity.level;
            let cx = entity.x;
            let cy = entity.y + 1;
            let cz = entity.z;
            let radius = 1.5;
            for (let i = 0; i < 60; i++) {
                let theta = Math.random() * Math.PI * 2;
                let phi = Math.acos(2 * Math.random() - 1);
                let px = cx + radius * Math.sin(phi) * Math.cos(theta);
                let py = cy + radius * Math.cos(phi);
                let pz = cz + radius * Math.sin(phi) * Math.sin(theta);
                level.spawnParticles('minecraft:crit', true, px, py, pz, 1, 0, 0, 0, 0);
            }
        }
    }
})
// 免疫非锁定伤害
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'entity.kubejs.void_eye') return;

    let uuid = entity.persistentData.getString('player')
    if (!uuid) return;

    let p = entity.level.getPlayerByUUID(uuid)
    if (!p) return;

    let attacker = event.source.actual;
    if (attacker !== p) {
        if (attacker.isPlayer()) {
            attacker.setStatusMessage('§7你没有资格攻击虚空之眼')
        }
        event.setCanceled(true)
    }
})
// 看向虚空之眼的人掉血！
// 结果到头来还是得用这种写法防报错啊
function isEquippedCata(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:eclipse_cata').isPresent();
}

// 伤害区间
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;
    if (entity.type !== 'entity.kubejs.void_eye') return;

    if (event.amount > 10000) {
        event.amount -= 2000
    } else if (event.amount < 2000) {
        attacker.addEffect(new MobEffectInstance('minecraft:slowness', 40, 9))
        entity.addEffect(new MobEffectInstance('born_in_chaos_v1:bone_barrier', -1, 0))
    }
})
// 召唤小怪
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type.toString() !== 'entity.kubejs.void_eye') return;

    let phase = entity.persistentData.getInt('summonPhase')
    if (entity.getHealth() < 0.25 * entity.getMaxHealth()) {
        if (phase >= 2) return;
        for (let i = 0; i< 16; i++) {
            let e = event.level.createEntity('kubejs:blight_zombie')

            let {x, y, z} = findSafePosition(entity)
            
            e.setPos(x, y, z)
            e.persistentData.putString('spawnedByEye', entity.getUuid().toString())

            e.spawn()
        }

        entity.persistentData.putInt('summonPhase', 2)
        entity.persistentData.putLong('phaseAnimAt', entity.level.time)
        entity.triggerAnim('VE', 'phase_shift')
    } else if (entity.getHealth() < 0.75 * entity.getMaxHealth()) {
        if (phase >= 1) return;
        for (let i = 0; i< 14; i++) {
            let e = event.level.createEntity('kubejs:blight_zombie')

            let {x, y, z} = findSafePosition(entity)
            
            e.setPos(x, y, z)
            e.persistentData.putString('spawnedByEye', entity.getUuid().toString())

            e.spawn()
        }

        entity.persistentData.putInt('summonPhase', 1)
        entity.persistentData.putLong('phaseAnimAt', entity.level.time)
        entity.triggerAnim('VE', 'phase_shift')
    }
})
// 召唤蚀影之球
function findSafePositionVOID(player) {
    let level = player.level
    let x = player.x
    let y = player.y + 3
    let z = player.z

    for (let i = 0; i< 100; i++) {
        x = player.x + (Math.random() - 0.5) * 2 * getRandomArbitrary(5, 12)
        y = player.y + getRandomArbitrary(-1, 3)
        z = player.z + (Math.random() - 0.5) * 2 * getRandomArbitrary(5, 12)

        if (level.getBlock(x, y, z).id == 'minecraft:air') {
            break;
        }
    }

    return {x: x, y: y, z: z};
}
MEJSEvents.entityTick(event => {
    let level = event.level;
    let entity = event.entity;
    if (!entity || entity.type !== 'entity.kubejs.void_eye') return;

    let uuid = entity.persistentData.getString('player')
    if (!uuid) return;

    let p = entity.level.getPlayerByUUID(uuid)
    if (!p) return;
    
    if (!p.isCuriosEquipped('celestial_artifacts:origin_etching')) {
        if (Math.random() > 0.9) return;
    } else if (countEtching(entity) >= 4)  {
        if (Math.random() > 0.5) return;
    } else {
        if (Math.random() > 0.7) return;
    }
    if (level.time % 100 !== 0) return;

    for (let i = 0; i < 4; i++) {
        let v = level.createEntity('kubejs:void_breath')

        let {x, y, z} = findSafePositionVOID(entity)
            
        v.setPos(x, y, z)
        v.setNoGravity(true)

        v.spawn()
    }    
})
MEJSEvents.entityCollision(event => {
    let entity = event.entity;
    if (!entity) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (affixes) {
        if (!listTagContainsString(affixes, '蚀影') && entity.type !== 'entity.kubejs.void_breath') return;
    } else {
        if (entity.type !== 'entity.kubejs.void_breath') return;
    }

    if (event.collidedEntity.isPlayer()) {
        if (
            event.collidedEntity.isCuriosEquipped('celestial_artifacts:nihility_etching') 
            && countEtching(event.collidedEntity) >= 4
        ) {
            return;
        }
    }

    try {// 你一定要对弹射物setHealth吗kjs
        event.collidedEntity.setHealth(event.collidedEntity.getHealth() - 1)
    } catch(e) {
        return;
    }
})
NativeEvents.onEvent(LivingAttackEvent, event => {
    let entity = event.entity;
    if (entity.type == 'entity.kubejs.void_breath') {
        event.setCanceled(true)
    }
})
EntityEvents.spawned('kubejs:void_breath', event => {
    let server = event.server;
    if (!server) return;

    server.scheduleInTicks(400, tick => {
        event.entity.discard()
    })
})
// 出生设置
EntityEvents.spawned('kubejs:void_eye', event => {
    let entity = event.entity;
    entity.setNoGravity(true)
    
    let level = event.level
    let nearPlayer = level.getNearestPlayer(entity, 50)
    
    if (nearPlayer) {
        entity.persistentData.putString('player', nearPlayer.getUuid().toString())
        let server = entity.level.server
        if (server) {
            server.scheduleInTicks(2, tick => {
                if (entity && entity.isAlive()) entity.triggerAnim('VE', 'spawning')
            })
        } else {
            entity.triggerAnim('VE', 'spawning')
        }
        return;
    }

    entity.kill()
    level.tell('§4虚空之眼没有在其视线范围内找到值得攻击的存在......')
})
EntityJSEvents.addGoalSelectors("kubejs:void_eye", event => {
    event.lookAtEntity(1, Player, 50, 1, false)
})
EntityJSEvents.addGoals('kubejs:void_eye', event => {
    let mob = event.entity;
    let followRange = mob.getAttribute("minecraft:generic.follow_range").value;
    event.nearestAttackableTarget(1, Player, 50, true, false, mob => true, mob.boundingBox.inflate(followRange, 25, followRange));
})

// 七个刻蚀板概念\
// 我真懒得改了，报错就报错吧不影响玩就行）
// 混沌
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;

    if (entity.type == 'entity.kubejs.void_eye') {
        if (!attacker.isPlayer()) return;

        if (attacker.isCuriosEquipped('celestial_artifacts:chaotic_etching')) return;

        let healthPct = entity.getHealth() / entity.getMaxHealth();
        if (!isFinite(healthPct)) return;
        let reduction = (1 - healthPct) * 0.5;
        if (reduction > 0.95) reduction = 0.95;

        event.amount *= 1 - reduction;
        return;
    }

    if (entity.isPlayer() && attacker.type == 'entity.kubejs.void_eye') {
        if (countEtching(entity) < 4) return;
        if (!entity.isCuriosEquipped('celestial_artifacts:chaotic_etching')) return;

        let healthPct = entity.getHealth() / entity.getMaxHealth();
        if (!isFinite(healthPct)) return;
        let reduction = (1 - healthPct) * 0.2;
        if (reduction > 0.95) reduction = 0.95;

        event.amount *= 1 - reduction;
    }
})
// 真理及减伤逻辑
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;

    if (entity.type == 'entity.kubejs.void_eye') {
        if (!attacker.isPlayer()) return;

        if (attacker.isCuriosEquipped('celestial_artifacts:truth_etching')) return;

        event.amount = Math.min(event.amount, 3000)

        return;
    }

    if (entity.isPlayer() && attacker.type == 'entity.kubejs.void_eye') {
        if (countEtching(entity) < 4) return;
        if (!entity.isCuriosEquipped('celestial_artifacts:truth_etching')) return;

        event.amount = Math.min(event.amount, 40)
    }
})

// 终焉
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'entity.kubejs.void_eye') return;

    let uuid = attacker.persistentData.getString('player')
    if (!uuid) return;

    let p = attacker.level.getPlayerByUUID(uuid)
    if (!p) return;

    if (p.isCuriosEquipped('celestial_artifacts:end_etching')) return;

    attacker.heal(0.01 * (attacker.getMaxHealth() - attacker.getHealth()))
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'entity.kubejs.void_eye') return;

    if (entity.isCuriosEquipped('celestial_artifacts:end_etching') && countEtching(entity) >= 4) {
        entity.heal(0.01 * (entity.getMaxHealth() - entity.getHealth()))
    }
})

// 死亡特效
EntityEvents.death(event => {
    let entity = event.entity;
    if (entity.type !== 'entity.kubejs.void_eye') return;

    event.level.spawnParticles(
        'farmersdelight:star', 
        true, 
        entity.x, entity.y, entity.z, 
        2, 2, 2,
        100, 
        2
    )
})

// 视线伤害：被虚空之眼注视时会持续灼伤
MEJSEvents.entityTick(event => {
    let level = event.level;
    if (level.time % 20 !== 0) return;
    let entity = event.entity;
    if (!entity || entity.type !== 'entity.kubejs:void_eye') return;

    let uuid = entity.persistentData.getString('player');
    if (!uuid) return;
    let p = level.getPlayerByUUID(uuid);
    if (!p || !p.isAlive()) return;

    let toEye = entity.position().subtract(p.getEyePosition()).normalize();
    let look = p.getViewVector(1.0).normalize();
    if (toEye.dot(look) < 0.93) return;
    if (!p.hasLineOfSight(entity)) return;

    p.hurt(level.damageSources().magic(), 3);
    level.spawnParticles('minecraft:portal', true, p.x, p.y + 1.2, p.z, 0, 0, 0, 12, 0.6);
    level.playSound(null, p.x, p.y, p.z, 'minecraft:entity.warden.heartbeat', 'hostile', 0.6, 1.8);
})

// 受击回弹：避开阶段转换那一击，限制触发频率
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity
    if (!entity || entity.type !== 'entity.kubejs:void_eye') return
    if (event.amount <= 0) return

    let now = entity.level.time
    if (now - entity.persistentData.getLong('phaseAnimAt') < 2) return
    if (now - entity.persistentData.getLong('lastHurtAnim') < 10) return

    entity.persistentData.putLong('lastHurtAnim', now)
    entity.triggerAnim('VE', 'hurt_recoil')
})
