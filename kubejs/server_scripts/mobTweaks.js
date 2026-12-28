EntityEvents.death('cataclysm:ender_guardian', event => {
    let entity = event.entity;
    let level = entity.level;
    let server = event.server;
    let killer = event.source.actual;
    
    if (!killer.isPlayer()) return;
    let weapon = killer.getMainHandItem();

    if (weapon.isEmpty()) {
        level.tell('§d终末的壁垒已被击溃，挑战者强大的力量得到了认可。');
        level.tell('§d因此，黑曜石和地狱的链接已被修复。');
        server.persistentData.putBoolean('netherUnlocked', true);
    } else {
        level.tell('§d终末的壁垒已被击溃，用于摧毁它的武器沾染上了一部分力量。');
        level.tell('§d尽管黑曜石和地狱的链接未能修复，但也许学者有话要说。');
        server.persistentData.putString('enderWeapon', weapon.id);
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'entity.kubejs.blight_zombie' && entity.type !== 'entity.kubejs.blight_silverfish') return;

    if (event.source.is(DamageTypes.FALL)) {
        event.amount = 0
    }
})

MEJSEvents.entityTick(event => {
    let entity = event.entity;
    if (entity.type !== 'entity.kubejs.blight_zombie' && entity.type !== 'entity.kubejs.blight_silverfish') return;

    let level = event.level;
    if (level.time % 20 !== 0) return;

    let server = level.server;
    if (!server) return;

    let bmUUID = server.persistentData.getString('bmUUID');
    let eventCondition = server.persistentData.getString('eventCondition');
    let currentEvent = server.persistentData.getString('currentEvent');
    let bmGone = !bmUUID || !level.getEntity(bmUUID);
    let eyeUUID = entity.persistentData.getString('spawnedByEye');
    let eyeGone = !eyeUUID || !level.getEntity(eyeUUID);

    // 远离召唤者的影蚀生物直接清除
    if (eyeUUID) {
        if (!eyeGone) {
            let eye = level.getEntity(eyeUUID);
            if (eye && entity.distanceToEntity(eye) > 30) {
                entity.setHealth(0)
                entity.die(level.damageSources().genericKill())
                return
            }
        }
    } else if (!bmGone) {
        let bm = level.getEntity(bmUUID);
        if (bm && entity.distanceToEntity(bm) > 30) {
            entity.setHealth(0)
            entity.die(level.damageSources().genericKill())
            return
        }
    }

    // 血潮还在进行且统御者 UUID 有效：区块卸载不算统御者死亡
    if (eventCondition === 'process' && currentEvent === 'bloodMoon' && bmUUID) return;

    if (bmGone && eyeGone) {
        entity.setHealth(0)
        entity.die(level.damageSources().genericKill())
    }
})
