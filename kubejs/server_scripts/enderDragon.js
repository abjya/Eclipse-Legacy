// 末影龙不受到虚空之外的伤害
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let source = event.source;
    if (source.is(DamageTypes.FELL_OUT_OF_WORLD) || entity.type !== 'minecraft:ender_dragon') return;

    event.setCanceled(true);
})
// 转阶段
// 一阶段逻辑
// 半血转阶段
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'minecraft:ender_dragon') return;

    if (entity.persistentData.getBoolean('PhaseSwitched')) return;

    let halfHealth = entity.getMaxHealth() * 0.5;
    if (entity.getHealth() - event.amount > halfHealth) return;

    event.setCanceled(true);

    let level = entity.level;
    let server = level.server;
    let x = entity.x;
    let y = entity.y;
    let z = entity.z;

    entity.discard();

    level.spawnParticles('minecraft:portal', false, x, y, z, 0, 0, 0, 1500, 3);

    server.scheduleInTicks(80, tick => {
        level.spawnParticles('minecraft:explosion', false, x + 5, y, z, 0, 0, 0, 20, 0.8);
        level.spawnParticles('minecraft:explosion', false, x - 5, y, z, 0, 0, 0, 20, 0.8);
        level.spawnParticles('minecraft:explosion', false, x, y, z + 5, 0, 0, 0, 20, 0.8);
        level.spawnParticles('minecraft:explosion', false, x, y, z - 5, 0, 0, 0, 20, 0.8);
        level.spawnParticles('minecraft:explosion', false, x, y + 5, z, 0, 0, 0, 20, 0.8);
        level.spawnParticles('minecraft:explosion', false, x, y - 5, z, 0, 0, 0, 20, 0.8);

        server.scheduleInTicks(10, tick => {
            let newDragon = level.createEntity('minecraft:ender_dragon');
            newDragon.setPosition(x, Math.max(y, 70), z);
            newDragon.persistentData.putBoolean('PhaseSwitched', true)
            newDragon.persistentData.putBoolean('Invincible', true)

            newDragon.spawn()

            server.scheduleInTicks(400, tick => {
                if (newDragon.isAlive()) {
                    newDragon.persistentData.putBoolean('Invincible', false);
                }
            })
        })
    })
})
// 无敌
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'minecraft:ender_dragon') return;

    if (!entity.persistentData.getBoolean('Invincible')) return;

    event.setCanceled(true);
})
// 概率施加虚空灼烧
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || (!entity.isPlayer() && !attacker.isPlayer())) return;

    if (Math.random() < 0.1) {
        if (entity.type == 'minecraft:ender_dragon') {
            attacker.addEffect(new MobEffectInstance('kubejs:void_burning', 40, 0))
        }
        if (attacker.type == 'minecraft:ender_dragon') {
            entity.addEffect(new MobEffectInstance('kubejs:void_burning', 40, 0))
        }
    }
})
// 虚空灼烧时对末影龙伤害提高
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;
    if (entity.type !== 'minecraft:ender_dragon') return;

    if (!attacker.hasEffect('kubejs:void_burning')) return;

    event.amount *= 3
})
// 对无敌期间的攻击目标施加程序错误
MEJSEvents.entityTick(event => {
    if (event.level.time % 30 !== 0) return;

    let entity = event.entity;
    let level = event.level;
    if (!entity || entity.type !== 'minecraft:ender_dragon') return;

    if (!entity.persistentData.getBoolean('Invincible')) return;
    let player = level.getNearestPlayer(entity, 300)

    if (!player) return;

    player.addEffect(new MobEffectInstance('terramity:misprogrammed', 5, 0))
})
// 二阶段：以末影龙为中心 200 格内的弹射物会被反转，距离越近反转后越快
ProjectileEvents.tick(event => {
    let projectile = event.projectile
    if (!projectile || !projectile.isAlive()) return

    let type = String(projectile.type)
    if (type.includes('bullet') || type === 'minecraft:dragon_fireball') return
    if (projectile.persistentData.getBoolean('DragonReflected')) return

    let level = event.level
    let server = level.server
    if (!server) return

    let dragon = level.getEntity(server.persistentData.getString('EnderDragon'))
    if (!dragon || !dragon.isAlive() || !dragon.persistentData.getBoolean('PhaseSwitched')) return
    if (projectile.level != dragon.level) return

    let distance = projectile.distanceToEntity(dragon)
    if (distance > 200) return

    let vx = projectile.motionX
    let vy = projectile.motionY
    let vz = projectile.motionZ
    let speed = Math.sqrt(vx * vx + vy * vy + vz * vz)
    if (speed < 0.001) return

    let reflectedSpeed = speed + (200 - distance) * 0.05
    let factor = -reflectedSpeed / speed
    projectile.setMotionX(vx * factor)
    projectile.setMotionY(vy * factor)
    projectile.setMotionZ(vz * factor)
    projectile.persistentData.putBoolean('DragonReflected', true)
})
// 概率大幅减伤
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let source = event.source;
    if (entity.type !== 'minecraft:ender_dragon') return;

    if (entity.persistentData.getBoolean('PhaseSwitched')) {
        if (Math.random() < 0.05) {
            event.amount *= 0.01
        }
    }
})
// 被龙息打中
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let source = event.source;
    if (!source.is(DamageTypes.DRAGON_BREATH)) return;

    entity.addEffect(new MobEffectInstance('kubejs:void_burning', 200, 0));
    entity.level.spawnParticles('minecraft:end_rod', true,
        entity.x, entity.y + 1, entity.z,
        0.5, 0.5, 0.5, 20, 0.1);
})
// 二阶段致命伤后的亡语结算
NativeEvents.onEvent(LivingDeathEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'minecraft:ender_dragon') return;

    if (entity.persistentData.getBoolean('AllowDeath')) {
        entity.persistentData.putBoolean('AllowDeath', false);
        return;
    }

    if (entity.persistentData.getBoolean('DeathPaused')) {
        event.cancel();
        entity.setHealth(1);
        return;
    }

    if (!entity.persistentData.getBoolean('PhaseSwitched')) return;

    event.cancel();
    entity.setHealth(1);
    entity.setNoAi(true);
    entity.persistentData.putBoolean('DeathPaused', true);
    entity.persistentData.putBoolean('Invincible', true);
    entity.persistentData.putBoolean('AllowDeath', false);
    entity.persistentData.putInt('DeathElapsed', 0);
    entity.persistentData.remove('HurtCount');

    let level = entity.level;
    if (!level) return;

    let nearest = level.getNearestPlayer(entity, 500);
    if (nearest) {
        entity.persistentData.putString('playerUUID', nearest.uuid.toString());
    } else {
        entity.persistentData.putString('playerUUID', '');
    }

    let server = level.server;
    if (!server) return;

    server.scheduleInTicks(600, () => {
        if (!entity.isAlive()) return;

        let uuidStr = entity.persistentData.getString('playerUUID');
        let player = null;
        if (uuidStr) {
            try {
                player = entity.level.getEntity(UUID.fromString(uuidStr));
            } catch (e) {
            }
        }

        let success = !!player && player.isAlive() && player.level.dimension === 'minecraft:the_end';

        entity.persistentData.putBoolean('DeathPaused', false);
        entity.persistentData.putBoolean('Invincible', false);
        entity.persistentData.remove('playerUUID');
        entity.persistentData.remove('DeathElapsed');

        if (success) {
            entity.persistentData.putBoolean('AllowDeath', true);
            entity.setNoAi(false);
            entity.setHealth(0);
        } else {
            entity.persistentData.putBoolean('AllowDeath', false);
            entity.setNoAi(false);
            entity.setHealth(1);
        }
    })
})
// 亡语期间每秒造成 20 点虚空伤害，第 10、20 秒额外尝试一次 2 倍最大生命常规伤害
MEJSEvents.entityTick(event => {
    if (event.level.time % 20 !== 0) return;

    let entity = event.entity;
    if (!entity || entity.type !== 'minecraft:ender_dragon') return;

    let level = event.level;
    if (!level || level.isClientSide()) return;
    if (!entity.persistentData.getBoolean('DeathPaused')) return;

    let elapsed = entity.persistentData.getInt('DeathElapsed') + 1;
    entity.persistentData.putInt('DeathElapsed', elapsed);
    if (elapsed > 30) return;

    let uuidStr = entity.persistentData.getString('playerUUID');
    if (!uuidStr) return;

    let player = null;
    try {
        player = level.getEntity(UUID.fromString(uuidStr));
    } catch (e) {
        return;
    }
    if (!player || !player.isAlive()) return;
    if (player.level.dimension !== 'minecraft:the_end') return;

    let voidSource = entity.damageSources().source(DamageTypes.FELL_OUT_OF_WORLD, entity);
    let genericSource = entity.damageSources().source(DamageTypes.GENERIC, entity);

    player.attack(voidSource, 20);
    if (elapsed % 10 === 0 && elapsed <= 20) {
        player.invulnerableTime = 0;
        if (player.isAlive()) {
            player.attack(genericSource, 2 * player.getMaxHealth());
        }
    }
})
// 击杀回血
EntityEvents.death('minecraft:player', event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'minecraft:ender_dragon') return;

    attacker.setHealth(attacker.getMaxHealth())
})
// 蚀日之眼
NativeEvents.onEvent(MobEffectExpireEvent, event => {
    let entity = event.entity;
    let effectInstance = event.effectInstance;
    let effectId = effectInstance.getEffect().descriptionId;
    if (effectId !== 'effect.kubejs.eclipse_eye') return;

    if (entity.persistentData.getBoolean('EclipseEyeBypass')) {
        entity.persistentData.putBoolean('EclipseEyeBypass', false);
        entity.persistentData.putFloat('EyeAmount', 0);
        return;
    }

    entity.addEffect(new MobEffectInstance('kubejs:fated_death', 180, 0))
    entity.persistentData.putFloat('EyeAmount', 0)
})
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'minecraft:ender_dragon') return;

    if (Math.random() < 0.02 && !entity.hasEffect('kubejs:eclipse_eye')) {
        entity.addEffect(new MobEffectInstance('kubejs:eclipse_eye', 1000, 0))
        entity.persistentData.putFloat('EyeAmount', 0)
        entity.persistentData.putBoolean('EclipseEyeBypass', false)
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'minecraft:ender_dragon') return
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    if (!attacker.hasEffect('kubejs:eclipse_eye')) return;
    attacker.persistentData.putFloat('EyeAmount', attacker.persistentData.getFloat('EyeAmount') + event.amount)

    if (attacker.persistentData.getFloat('EyeAmount') >= 10000) {
        attacker.persistentData.putBoolean('EclipseEyeBypass', true)
        attacker.removeEffect('kubejs:eclipse_eye')
        attacker.persistentData.putBoolean('EclipseEyeBypass', false)
        attacker.persistentData.putFloat('EyeAmount', 0)
    }
})
