// 娜迦
PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;

    let aabb = player.boundingBox.inflate(50);
    player.level.getEntitiesWithin(aabb).forEach(entity => {
        if (!(entity instanceof Naga)) return;
        if (entity.isCharging()) {
            player.addEffect(new MobEffectInstance('minecraft:slow_falling', 16, 0))
            player.addEffect(new MobEffectInstance('minecraft:weakness', 30, 0))
        }
    })
})
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    let level_2 = -1;
    if (!source || source.type !== 'twilightforest:naga') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.resistance') {
                level_1 = effect.getAmplifier();
            }
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.strength') {
                level_2 = effect.getAmplifier()
            }
        }
    })
    source.heal(source.getHealth() * 0.2)
    source.addEffect(new MobEffectInstance('minecraft:resistance', -1, level_1 + 1))
    source.addEffect(new MobEffectInstance('minecraft:strength', -1, level_2 + 1))
})
// 巫妖
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'twilightforest:lich') return;

    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let server = event.server;
    if (!server) return;

    if (entity.persistentData.getBoolean('LichInvicible')) {
        entity.persistentData.putBoolean('LichInvicible', false);
        return;
    }

    if (Math.random() > 0.2) return;

    entity.persistentData.putBoolean('LichInvicible', true);

    const MAX_TP = 6;
    const INTERVAL = 10;

    for (let i = 0; i < MAX_TP; i++) {
        server.scheduleInTicks(INTERVAL * (i + 1), tick => {
            if (!entity.persistentData.getBoolean('LichInvicible')) return;
            if (!entity.isAlive()) return;

            const r = Math.random();
            let x, y, z;
            if (r < 0.25) {
                x = attacker.x + 2; y = attacker.y; z = attacker.z;
            } else if (r < 0.5) {
                x = attacker.x - 2; y = attacker.y; z = attacker.z;
            } else if (r < 0.75) {
                x = attacker.x; y = attacker.y; z = attacker.z + 2;
            } else {
                x = attacker.x; y = attacker.y; z = attacker.z - 2;
            }
            entity.teleportTo(x, y, z);

            entity.heal(2.5)
        })
        if (i == MAX_TP) {
            entity.persistentData.putBoolean('LichInvicible', false)
        }
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity || entity.type !== 'twilightforest:lich') return;

    if (entity.persistentData.getBoolean('LichInvicible')) {
        event.setCanceled(true)
    }
})
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    let level_2 = -1;
    if (!source || source.type !== 'twilightforest:lich') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.dark_power') {
                level_1 = effect.getAmplifier();
            }
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.magic_boost') {
                level_2 = effect.getAmplifier();
            }
        }
    })
    source.heal(source.getHealth() * 0.5)
    source.addEffect(new MobEffectInstance('kubejs:dark_power', -1, level_1 + 1))
    source.addEffect(new MobEffectInstance('kubejs:magic_boost', -1, level_2 + 1))
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let originalAmount = event.amount;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'twilightforest:lich') return;

    let MagicLevel = 0;
    let effects = attacker.getActiveEffects();
    effects.forEach(effect => {
        if (!effect) return;
        if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.magic_boost') {
            MagicLevel = effect.getAmplifier();
        }
    })
    
    event.amount = originalAmount * (1 + 0.05 * MagicLevel);
})
// 焰魔
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    if (!source || source.type !== 'cataclysm:ignis') return;
    
    source.persistentData.putInt('IgnisKill', source.persistentData.getInt('IgnisKill') + 1)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'cataclysm:ignis') return;

    if (entity.getHealth() > entity.getMaxHealth() / 2) return;

    if (entity.persistentData.getBoolean('IgnisStrength')) return;

    entity.addEffect(new MobEffectInstance('minecraft:strength', 600, 24))
    entity.persistentData.putBoolean('IgnisStrength', true)
})
MEJSEvents.entityTick(event => {
    let entity = event.entity;
    let level = event.level;

    if (level.time % 20 !== 0) return;

    if (!entity || entity.type !== 'cataclysm:ignis') return;

    level.spawnParticles(
        'minecraft:angry_villager',
        true,
        entity.x, entity.y + 1, entity.z,
        5, 2, 5,
        1 * entity.persistentData.getInt('IgnisKill'),
        1.0
    );
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let source = event.source.actual;
    if (!source || source.type !== 'cataclysm:ignis') return;

    event.amount *= (1 + 0.01 * source.persistentData.getInt('IgnisKill'))
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let source = event.source;
    if (entity.type !== 'cataclysm:ignis') return;

    if (!source || !source.is(DamageTypes.PLAYER_ATTACK)) return;

    //console.log('1')

    if (entity.getBossPhase() == 3) {
        event.amount *= 0.7
    }
})
// 下界合金巨兽
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'cataclysm:netherite_monstrosity') return;

    if (entity.persistentData.getBoolean('hasSpawned')) return;

    if (Math.random() < 0.25) {
        let nm = event.level.createEntity('cataclysm:netherite_ministrosity')

        nm.setPos(entity.x + getRandomArbitrary(-3, 3), entity.y, entity.z + getRandomArbitrary(-3, 3))

        nm.spawn()

        entity.persistentData.putBoolean('hasSpawned', true)
        entity.persistentData.putString('nmUUID', nm.getUuid().toString())
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let level = entity.level;
    let amount = event.amount;
    if (entity.type !== 'cataclysm:netherite_monstrosity') return;

    if (entity.persistentData.getString('nmUUID')) {
        let nm = level.getEntity(entity.persistentData.getString('nmUUID'))
        if (nm) {
            event.amount *= 0.2;
            nm.attack(amount * 0.8)
        } else {
            entity.persistentData.putBoolean('hasSpawned', false)
            entity.persistentData.putString('nmUUID', nm.getUuid().toString())
        }
    }
})
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    if (!source || source.type !== 'cataclysm:netherite_monstrosity') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.resistance') {
                level_1 = effect.getAmplifier();
            }
        }
    })
    source.addEffect(new MobEffectInstance('minecraft:resistance', -1, level_1 + 1))
})
// 末影守卫
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    if (!source || source.type !== 'cataclysm:ender_guardian') return;
    
    if (!source.persistentData.getInt('EGKillCount')) {
        source.persistentData.putInt('EGKillCount', 1)
    } else {
        source.persistentData.putInt('EGKillCount', source.persistentData.getInt('EGKillCount') + 1)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'cataclysm:ender_guardian') return;

    if (entity.persistentData.getInt('EGKillCount') > 0) {
        const dx = getRandomArbitrary(-5, 5)
        const dz = getRandomArbitrary(-5, 5)
        entity.teleportTo(entity.x + dx, entity.y, entity.z + dz)
        entity.heal(Math.max(entity.persistentData.getInt('EGKillCount') * 0.05 * entity.getHealth(), 100))
        entity.persistentData.putInt('EGKillCount', entity.persistentData.getInt('EGKillCount') - 1)
    }
})
// 戈布 疑似不会生效因为tm的怪会自动消失
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1
    if (!source || source.type !== 'terramity:gob') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.resistance') {
                level_1 = effect.getAmplifier();
            }
        }
    })
    source.addEffect(new MobEffectInstance('minecraft:resistance', -1, level_1 + 1))
    
    effects = source.getActiveEffects();
    let ResEffect = new MobEffectInstance('minecraft:resistance', 40, 1)

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.resistance') {
                ResEffect = effect.getEffect()
            }
        }
    })
    if (level_1 == 3) {
        source.removeEffect(ResEffect)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'terramity:gob') return;

    if (Math.random() < 0.05) {
        const itemId = 'kubejs:goblin_coin';
        const x = entity.x;
        const y = entity.y + 0.5;
        const z = entity.z;
        const count = 1;

        entity.level.server.runCommandSilent(`summon minecraft:item ${x} ${y} ${z} {Item:{id:"${itemId}",Count:${count}b}}`);
    }
})
// 德天使
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let source = event.source;
    let attacker = source.actual;
    if (!attacker || attacker.type !== 'terramity:virtue') return;

    if (!source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;

    entity.addEffect(new MobEffectInstance('minecraft:slowness', 30, 9))
    entity.addEffect(new MobEffectInstance('minecraft:blindness', 30, 0))
    entity.addEffect(new MobEffectInstance('minecraft:wither', 30, 0))
    entity.addEffect(new MobEffectInstance('minecraft:nausea', 30, 0))
    entity.addEffect(new MobEffectInstance('minecraft:weakness', 30, 0))
    entity.addEffect(new MobEffectInstance('minecraft:poison',30, 0))
    entity.addEffect(new MobEffectInstance('minecraft:levitation', 30, 0))
})
// 影法师团一
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let attacker = event.source.actual;
    if (!attacker || (attacker.type !== 'terramity:sorceress_circe' && attacker.type !== 'terramity:enchanter_merlin')) return;

    if (Math.random() < 0.5) {
        entity.addEffect(new MobEffectInstance('minecraft:weakness', 20, 9))
        entity.addEffect(new MobEffectInstance('minecraft:slowness', 20, 1))
    }
})
// 先驱者
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    if (!source || source.type !== 'cataclysm:the_harbinger') return;

    let currentHealth = source.getHealth();// 这里也有NullPoint吗
    
    source.heal(currentHealth * 0.01)
    if (currentHealth * 0.01 < 60) {
        source.heal(200)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    let amount = event.amount;
    if (!attacker || attacker.type !== 'cataclysm:the_harbinger') return;

    attacker.heal(amount * 0.02)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'cataclysm:the_harbinger') return;

    let amount = event.amount;
    let server = event.server;
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;
    if (!server) return;

    server.scheduleInTicks(60, tick => {
        if (entity.isAlive()) {
            entity.heal(0.3 * amount)
            attacker.addEffect(new MobEffectInstance('kubejs:magic_boost', 400, 0))
        }
    })
})
// 暮初恶魂
NativeEvents.onEvent(LivingHurtEvent, event => {
    let amount = event.amount
    //console.log(event.entity.isInTantrum())
    if (event.entity.type !== 'twilightforest:ur_ghast') return;
    if (event.entity.isInTantrum()) return;

    if (amount < 20) return;
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let genericSource = entity.damageSources().source(DamageTypes.GENERIC, entity);

    attacker.attack(genericSource, amount)
})
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    if (!source || source.type !== 'twilightforest:ur_ghast') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.resistance') {
                level_1 = effect.getAmplifier();
            }
        }
    })
    source.setHealth(source.getMaxHealth())
    source.addEffect(new MobEffectInstance('minecraft:resistance', -1, level_1 + 1))
    source.addEffect(new MobEffectInstance('born_in_chaos_v1:bone_barrier', -1, 0))
})
// 冰雪女王
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    if (!source || source.type !== 'twilightforest:snow_queen') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.darkness_power') {
                level_1 = effect.getAmplifier();
            }
        }
    })
    source.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, level_1 + 1))
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'twilightforest:snow_queen') return;

    let attacker = event.source.actual;
    let lvl = -1;
    if (!attacker) return;

    if (!entity.hasEffect('kubejs:darkness_power')) return;
    let effects = entity.getActiveEffects();
    effects.forEach(effect => {
        if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.darkness_power') return;
        lvl = effect.getAmplifier()
    })
    entity.removeEffect('kubejs:darkness_power')
    attacker.attack(DamageTypes.GENERIC, 50*lvl)
})
MEJSEvents.entityTick(event => {
    let level = event.level
    if (level.time % 20 !== 0) return;
    
    let entity = event.entity;
    if (!entity || entity.type !== 'twilightforest:snow_queen') return;

    let player = level.getNearestPlayer(entity, 50)
    if (!player) return;

    let iceSource = entity.damageSources().source(DamageTypes.FREEZE, entity);

    if (player.hasEffect('minecraft:slowness')) {
        player.attack(iceSource, 30)
    } else {
        player.addEffect(new MobEffectInstance('minecraft:slowness', 60, 9))
    }
})
// 九头蛇
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    if (!source || source.type !== 'twilightforest:hydra') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.darkness_power') {
                level_1 = effect.getAmplifier();
            }
        }
    })
    source.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, level_1 + 1))
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let source = event.source;
    let amount = event.amount;
    if (!isFinite(amount)) return;
    let attacker = event.source.actual;
    let lvl = -1;
    if (!attacker || attacker.type !== 'twilightforest:hydra') return;

    attacker.setSecondsOnFire(24)

    if (!source.is(DamageTypes.IN_FIRE) && !source.is(DamageTypes.ON_FIRE)) return;
    if (source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;

    if (!entity.hasEffect('kubejs:darkness_power')) return;
    let effects = entity.getActiveEffects();
    effects.forEach(effect => {
        if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.darkness_power') return;
        lvl = effect.getAmplifier()
    })
    event.server.scheduleInTicks(60, tick => {
        attacker.attack(DamageTypes.FELL_OUT_OF_WORLD, amount * 0.05 * lvl)
    })
})
// minghuang龙
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let entity = event.entity;
    if (!source || source.type !== 'alexscaves:luxtructosaurus') return;
    
    source.setHealth(source.getHealth() + 500)
    if (entity.attributes.getValue('attributeslib:crit_chance') > 0.5) {
        entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 11))
    }
})
// 磁控机兵
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    let amount = event.amount;
    if (!isFinite(amount)) return;
    if (!attacker || attacker.type !== 'alexscaves:magnetron') return;

    attacker.heal(amount * 0.3)
})
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    if (!source || source.type !== 'alexscaves:magnetron') return;
    let level_1 = -1;
    let level_2 = -1;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.resistance') {
                level_1 = effect.getAmplifier();
            }
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.darkness_power') {
                level_2 = effect.getAmplifier()
            }
        }
    })

    if (source.isFormed()) {
        source.addEffect(new MobEffectInstance('minecraft:resistance', -1, level_1 + 1))
    }
    if (source.isFunctionallyMultipart()) {
        source.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, level_2 + 1))
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'alexscaves:magnetron') return;

    if (entity.isFormed()) {
        event.amount *= 0.8
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'alexscaves:magnetron') return;

    if (attacker.isFunctionallyMultipart()) {
        event.amount *= 1.6
    }
})
// 利维坦
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    if (!source || source.type !== 'cataclysm:the_leviathan') return;

    source.heal(2)
    source.persistentData.putBoolean('LevKill', true)
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'cataclysm:the_leviathan') return;

    if (!entity.hasEffect('cataclysm:abyssal_burn')) return;
    attacker.heal(event.amount * 0.2)
    event.amount *= 1.35
})
MEJSEvents.entityTick(event => {
    let level = event.level
    if (level.time % 20 !== 0) return;
    
    let entity = event.entity;
    if (!entity || entity.type !== 'cataclysm:the_leviathan') return;
    //console.log(entity.meltDown)

    if (entity.meltDown) {
        entity.addEffect(new MobEffectInstance('minecraft:resistance', -1, 2))
        entity.addEffect(new MobEffectInstance('minecraft:regeneration', -1, 17))
    }
})
// 天启魔方
MEJSEvents.entityMove(event => {
    let entity = event.entity;
    if (entity.type !== 'twilightfinalexpansion:cube_of_the_apocalypse') return;

    entity.heal(entity.getMaxHealth() * 0.01)
})
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    let level_2 = -1;
    if (!source || source.type !== 'twilightfinalexpansion:cube_of_the_apocalypse') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.darkness_power') {
                level_1 = effect.getAmplifier();
            }
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.magic_boost') {
                level_2 = effect.getAmplifier()
            }
        }
    })
    source.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, level_1 + 1))
    source.addEffect(new MobEffectInstance('kubejs:magic_boost', -1, level_2 + 1))
})
// 日升月落
EntityEvents.death('minecraft:player', event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'twilightfinalexpansion:the_sunrise_and_moonset_of_twilight_forest') return;

    if (!entity.hasEffect('twilightfinalexpansion:over_heat')) return;
    entity.persistentData.putBoolean('Fire', true)
})
PlayerEvents.respawned(event => {
    let player = event.player;
    let fireSource = player.damageSources().source(DamageTypes.IN_FIRE);
    if (!player.persistentData.getBoolean('Fire')) return;

    event.server.scheduleInTicks(50, tick => {
        player.attack(fireSource, 20)
        player.persistentData.putBoolean('Fire', false)
    })
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    if (!event.entity.isPlayer()) return;

    let source = event.source;
    let attacker = source.actual;
    let amount = event.amount;
    if (!isFinite(amount)) return;
    if (!attacker || attacker.type !== 'twilightfinalexpansion:the_sunrise_and_moonset_of_twilight_forest' || !source.is(DamageTypes.IN_FIRE)) return;

    attacker.heal(amount * 0.2)
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'twilightfinalexpansion:the_sunrise_and_moonset_of_twilight_forest') return;
    
    if (!entity.isPlayer()) return;

    event.amount *= 1 - 0.1 * countEtching(entity)
})
// 凋灵
EntityEvents.death('minecraft:player', event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'minecraft:wither') return;

    let voidSource = entity.damageSources().source(DamageTypes.FELL_OUT_OF_WORLD, entity);
    attacker.attack(voidSource, 10)
    attacker.persistentData.putBoolean('WitherYZ', true)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'minecraft:wither') return;

    let source = event.source;
    let attacker = source.actual;
    if (!attacker) return;
    if (!entity.persistentData.getBoolean('WitherYZ')) return;

    if (source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;

    let amount = event.amount;
    if (!isFinite(amount)) return;

    let witherSkullSource = entity.damageSources().source(DamageTypes.WITHER_SKULL, entity);
    attacker.attack(witherSkullSource, 0.05 * amount)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    let amount = event.amount;
    if (!isFinite(amount)) return;
    let source = event.source;
    let server = event.server;
    if (!attacker || attacker.type !== 'minecraft:wither') return;

    if (source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;

    let voidSource = entity.damageSources().source(DamageTypes.FELL_OUT_OF_WORLD, attacker);
    server.scheduleInTicks(16, event => {
        entity.attack(voidSource, amount * 0.1)
    })
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'minecraft:wither') return;

    if (attacker.persistentData.getInt('WitherMode') % 2 == 0) return;

    event.amount *= 1.15

    if (Math.random() < 0.05) {
        let entity = event.entity;
        if (!entity.isPlayer()) return;

        entity.addEffect(new MobEffectInstance('kubejs:fated_death', 60, 0))
    }
})
MEJSEvents.entityTick(event => {
    let level = event.level;
    if (level.time % 60 !== 0) return;

    let entity = event.entity;
    if (entity.type !== 'minecraft:wither') return;

    if (entity.persistentData.getInt('WitherMode') % 2 !== 0) {
        let server = level.server;
        if (!server) return;

        let x = entity.x;
        let y = entity.y;
        let z = entity.z;

        server.runCommandSilent(`particle minecraft:dust 1.0 0.5 0.0 1 ${x} ${y + 1} ${z} 0.5 0.5 0.5 0.2 15 force`);
    }

    if (Math.random() > 0.5) return;

    entity.persistentData.putInt('WitherMode', entity.persistentData.getInt('WitherMode') + 1)
})
// 试炼守护者
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'terramity:trial_guardian') return;

    entity.persistentData.putBoolean('BeginBoost', true)
})
MEJSEvents.entityTick(event => {
    if (event.level.time % 40 !== 0) return;

    let entity = event.entity;
    if (entity.type !== 'terramity:trial_guardian') return;

    entity.persistentData.putInt('TrialCount', Math.min(entity.persistentData.getInt('TrialCount') + 1, 70))
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'terramity:trial_guardian') return;

    entity.persistentData.putInt('TrialCount', Math.max(entity.persistentData.getInt('TrialCount') - 3, 0))
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'terramity:trial_guardian') return;

    event.amount *= 1 + 0.02 * entity.persistentData.getInt('TrialCount')
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'terramity:trial_guardian') return;

    if (!attacker.hasEffect('terramity:entity_attacking')) return;
    event.amount *= 0.01;
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let amount = event.amount;
    if (entity.type !== 'terramity:trial_guardian') return;

    event.amount = Math.min(amount, 6000);
})
// 窥心者
EntityEvents.death('minecraft:player', event => {
    let source = event.source.actual;
    let level_1 = -1;
    let level_2 = -1;
    if (!source || source.type !== 'alexscaves:watcher') return;
    
    let effects = source.getActiveEffects();

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.minecraft.speed') {
                level_1 = effect.getAmplifier();
            }
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.darkness_power') {
                level_2 = effect.getAmplifier()
            }
        }
    })
    source.addEffect(new MobEffectInstance('minecraft:speed', -1, level_1 + 1))
    source.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, level_2 + 1))
})
// 遗弃者
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;
    
    let attacker = event.source.actual;
    let level_1 = -1;
    if (!attacker || attacker.type !== 'alexscaves:forsaken') return;

    let effects = attacker.getActiveEffects();
    attacker.persistentData.putBoolean('ForsakenKill', true)

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.darkness_power') {
                level_1 = effect.getAmplifier();
            }
        }
    })

    if (Math.random() < 0.2) {
        attacker.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, level_1 + 1))
    }
})
MEJSEvents.entityTick(event => {
    if (event.level.time % 20 !== 0) return;

    let entity = event.entity;
    if (!entity || entity.type !== 'alexscaves:forsaken') return;

    if (!entity.persistentData.getBoolean('ForsakenKill')) return;
    entity.setDarknessTime(9999)
})
// 甘草女巫
// console.log(DamageTypes.MAGIC)
// console.log(ABYSSAL_MAGIC)
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    let server = event.server;
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    if (!server) return;
    if (!attacker || attacker.type !== 'alexscaves:licowitch') return;

    if (Math.random() > 0.4) return;

    const choice = Math.random();
    const time = getRandomArbitrary(2, 5)

    server.scheduleInTicks(time * 20, tick => {
        if (choice < 0.4) {
            let dt = entity.damageSources().source(DamageTypes.IN_FIRE, attacker);
            entity.attack(dt, 200)
        } else if (choice < 0.9) {
            let dt = entity.damageSources().source(DamageTypes.MAGIC, attacker);
            entity.attack(dt, 100)
        } else {
            let dt = entity.damageSources().source(ABYSSAL_MAGIC, attacker);
            entity.attack(dt, 40)
        }
    })
})
// 咒翼灵骸
const processingHurt = new Set();

NativeEvents.onEvent(LivingHurtEvent, event => {
    const entity = event.entity;
    if (entity.type !== 'cataclysm:maledictus') return;

    const source = event.source;
    const attacker = source.actual;
    if (!attacker) return;

    if (source.is(DamageTypes.FREEZE)) return;

    if (processingHurt.has(entity.uuid)) return;

    const amount = event.amount;
    if (!isFinite(amount)) return;
    const server = event.server;

    processingHurt.add(entity.uuid);
    try {
        server.scheduleInTicks(20, () => {
            if (!entity.isAlive()) return;
            let iceSource = entity.damageSources().source(DamageTypes.FREEZE, attacker);
            entity.attack(iceSource, amount * 0.05);
            entity.heal(amount * 0.05);
        })
    } finally {
        processingHurt.delete(entity.uuid);
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'cataclysm:maledictus') return;

    let effects = entity.getActiveEffects()
    let lvl = -1

    effects.forEach(effect => {
        if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.drakness_power') return;
        lvl = effect.getAmplifier()
    })

    event.amount *= 1 + 0.1 * (lvl + 1)
})
EntityEvents.death('minecraft:player', event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'cataclysm:maledictus') return;

    entity.persistentData.putBoolean('MaleMark', true)
})
EntityEvents.death('cataclysm:maledictus', event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    attacker.persistentData.putBoolean('MaleMark', false)
})
PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;
    if (!player.persistentData.getString('MaleMark')) return;

    player.addEffect(new MobEffectInstance('kubejs:darkness_power', -1, 0))
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'cataclysm:maledictus') return;

    if (!entity.isPlayer()) return;
    if (!entity.hasEffect('kubejs:darkness_power')) return;

    let effects = entity.getActiveEffects();
    let lvl = -1;

    effects.forEach(effect => {
        if (!effect || effect.getEffect().descriptionId !== 'kubejs:darkness_power') {
            lvl = effect.getAmplifier()
        }
    })
    if (lvl == -1) return;

    event.amount *= 1 + 0.1 * lvl
})
// 超级嗅探兽
NativeEvents.onEvent('high', false, LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'terramity:super_sniffer') return;

    if (attacker.persistentData.getBoolean('SuSCritCooling')) return;

    let critChance = 1 - attacker.getHealth() / attacker.getMaxHealth()
    if (!isFinite(critChance)) return;

    if (Math.random() < critChance) {
        let server = attacker.level.server;
        if (!server) return;

        event.amount *= 1.5
        attacker.persistentData.putBoolean('SuSCritCooling', true)

        server.scheduleInTicks(60, tick => {
            attacker.persistentData.putBoolean('SuSCritCooling', false)
        })
    }
})
// mygj
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let source = event.source;
    let attacker = source.actual;
    if (entity.type == 'hadean_breathe:hadean_enforcer') {
        event.amount *= 1.2;
    }
    if (!attacker) return;
    if (attacker.type == 'hadean_breathe:hadean_enforcer' && (source.is(DamageTypes.IN_FIRE) || source.is(DamageTypes.ON_FIRE))) {
        event.amount *= 1 + attacker.persistentData.getInt('HadKillCount') * 0.2
    }
})
EntityEvents.death('minecraft:player', event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'hadean_breathe:hadean_enforcer') return;

    attacker.heal(0.2 * attacker.getMaxHealth())
    if (!attacker.persistentData.getInt('HadKillCount')) {
        attacker.persistentData.putInt('HadKillCount', 1)
    } else {
        attacker.persistentData.putInt('HadKillCount', attacker.persistentData.getInt('HadKillCount') + 1)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'hadean_breathe:hadean_enforcer') return;

    if (!entity.persistentData.getInt('HadHurtCount')) {
        entity.persistentData.putInt('HadHurtCount', 1)
    } else {
        entity.persistentData.putInt('HadHurtCount', entity.persistentData.getInt('HadHurtCount') + 1)
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;
    
    if (entity.type == 'hadean_breathe:hadean_enforcer') {
        event.amount *= 1 + entity.persistentData.getInt('HadHurtCount') * 0.05
    }
    if (attacker.type == 'hadean_breathe:hadean_enforcer') {
        event.amount *= 1 + attacker.persistentData.getInt('HadHurtCount') * 0.05
    }
})
// 斯库拉
EntityEvents.death('minecraft:player', event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'cataclysm:scylla') return;

    attacker.heal(0.09 * attacker.getMaxHealth())
    attacker.persistentData.putBoolean('ScyllaKill', true)
})
TimelessGunEvents.entityHurtByGunPre(event => {
    let entity = event.getHurtEntity();
    if (entity.type !== 'cataclysm:scylla') return;

    event.setBaseAmount(event.getBaseAmount() * 0.4)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'cataclysm:scylla') return;

    //console.log(entity.getChainAnchor() + '和' + entity.getParryCount())

    if (!entity.getChainAnchor()) return;

    event.amount *= 0.5
    event.amount *= 1 - 0.07 * Math.min(entity.getParryCount(), 6)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker || attacker.type !== 'cataclysm:scylla') return;

    if (!attacker.persistentData.getBoolean('ScyllaKill')) return;

    if (Math.random < 0.2) {
        entity.removeAllEffects();
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker || attacker.type !== 'cataclysm:scylla') return;

    if (!attacker.persistentData.getBoolean('ScyllaKill')) return;

    event.amount *= 1.5
})
// 远古遗魂
EntityEvents.death('minecraft:player', event => {
    let attacker = event.source.actual;
    if (!attacker || attacker.type !== 'cataclysm:ancient_remnant') return;

    if (!attacker.persistentData.getInt('AnRKillCount')) {
        attacker.persistentData.putInt('AnRKillCount', 1)
    } else {
        attacker.persistentData.putInt('AnRKillCount', attacker.persistentData.getInt('AnRKillCount') + 1)
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity || entity.type !== 'cataclysm:ancient_remnant') return;

    if (event.amount < entity.getHealth()) return

    if (!entity.persistentData.getInt('AnRKillCount')) return;

    entity.persistentData.putInt('AnRKillCount', entity.persistentData.getInt('AnRKillCount') - 1)
    event.setCanceled(true)
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let source = event.source;
    let entity = event.entity;
    if (!entity || entity.type !== 'cataclysm:ancient_remnant') return;

    if (!source.is(DamageTypes.MAGIC) && !source.is(DamageTypes.INDIRECT_MAGIC)) return;

    event.amount *= 1.35
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (entity.type !== 'cataclysm:ancient_remnant') return;

    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return
    if (entity.persistentData.getBoolean('isReflecting')) {
        entity.persistentData.putInt('ReflectingHurtCount', entity.persistentData.getInt('ReflectingHurtCount') + 1)
        if (entity.persistentData.getInt('ReflectingHurtCount') == 10) {
            entity.persistentData.putInt('ReflectingHurtCount', 0)
            entity.persistentData.putInt('AnRHurtCount', 0)
            entity.persistentData.putBoolean('isReflecting', false)
        }
        return;
    }

    entity.persistentData.putInt('AnRHurtCount', entity.persistentData.getInt('AnRHurtCount') + 1)

    if (entity.persistentData.getInt('AnRHurtCount') == 5) {
        entity.persistentData.putInt('ReflectingHurtCount', 0)
        entity.persistentData.putInt('AnRHurtCount', 0)
        entity.persistentData.putBoolean('isReflecting', true)
        attacker.setStatusMessage('§e远古遗魂正在反转子弹之外的所有弹射物...')
    }
})
TimelessGunEvents.entityHurtByGunPre(event => {
    let entity = event.getHurtEntity()
    if (entity.persistentData.getBoolean('isReflecting')) {
        event.setBaseAmount(event.getBaseAmount() * 0.55)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let source = event.source
    if (source.is(BULLET) || source.is(DamageTypeTags.IS_PROJECTILE)) return;

    event.amount *= 1.5
})