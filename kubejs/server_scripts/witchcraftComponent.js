// 蚀痕刻印
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem();
    let entity = event.getHurtEntity();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '蚀痕刻印') {
        let lvl = -1
        let effects = entity.getActiveEffects();
        
        effects.forEach(effect => {
            if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.erosion_trace') return;
            lvl = effect.getAmplifier()
        })

        entity.addEffect(new MobEffectInstance('kubejs:erosion_trace', 100, Math.min(lvl + 1, 1)))
    }
})
TimelessGunEvents.gunReload(event => {
    let player = event.entity;
    let item = event.getGunItemStack()

    if (item.getOrCreateTag().getString('wComponent') == '蚀痕刻印') {
        if (Math.random() < 0.1) {
            player.setStatusMessage('§5不可控的魔力影响了本次装弹......')
            event.cancel()
        }
    }
})
// 苦痛反哺
TimelessGunEvents.entityHurtByGunPre(event => {
    let attacker = event.attacker;
    let amount = event.getBaseAmount();
    let item = attacker.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '苦痛反哺') {
        let effects = attacker.getActiveEffects();
        let negaCount = 0
        
        effects.forEach(effect => {
            if (!effect || !global.isHarmfulEffect(effect)) return;
            negaCount ++;
        })

        event.setBaseAmount(Math.min(amount * (1 + 0.12 + 0.03 * (negaCount - 1)), 1.18))
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    let item = entity.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '苦痛反哺') {
        let effects = entity.getActiveEffects();
        let negaCount = 0
        
        effects.forEach(effect => {
            if (!effect || !global.isHarmfulEffect(effect)) return;
            negaCount ++;
        })

        event.amount *= 1 + 0.03 * negaCount
    }
})
// 咒印扩散
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem();
    let entity = event.getHurtEntity();
    let level = entity.level;

    if (item.id !== 'tacz:modern_kinetic_gun') return;

    let wComponent = item.getOrCreateTag().getString('wComponent');

    if (wComponent === '咒印扩散') {
        let negaList = [];
        let effects = entity.getActiveEffects();

        effects.forEach(effect => {
            if (global.isHarmfulEffect(effect)) {
                negaList.push(effect)
            }
        })

        if (negaList.length === 0) return;

        if (Math.random() < 0.2) {
            let radius = 100;
            let aabb = entity.boundingBox.inflate(radius);
            let conditions = Java.loadClass('net.minecraft.world.entity.ai.targeting.TargetingConditions').forNonCombat();
            conditions.range(radius);

            conditions.selector((target, level) => {
                return !target.isPlayer();
            })

            let nextEntity = level.getNearestEntity(
                Java.loadClass('net.minecraft.world.entity.LivingEntity'),
                conditions,
                entity,
                entity.x, entity.y, entity.z,
                aabb
            )

            if (nextEntity) {
                negaList.forEach(effectIns => {
                    let newEffect = new MobEffectInstance(
                        effectIns.getEffect(),
                        effectIns.getDuration(),
                        effectIns.getAmplifier(),
                        effectIns.isAmbient(),
                        effectIns.isVisible(),
                        effectIns.showIcon()
                    )
                    nextEntity.addEffect(newEffect);
                })
            }
        }
    }
})
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem();
    let entity = event.getHurtEntity();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '咒印扩散') {
        entity.persistentData.putBoolean('ZyDebuff', true)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker) return;
    
    if (!attacker.persistentData.getBoolean('ZyDebuff')) return;

    event.amount *= 0.9
})
TimelessGunEvents.gunReload(event => {
    let item = event.getGunItemStack()

    if (item.getOrCreateTag().getString('wComponent') == '咒印扩散') {
        if (Math.random() < 0.2) {
            if (Math.random() < 0.5) {
                item.nbt.putInt('GunCurrentAmmoCount', item.nbt.getInt('GunCurrentAmmoCount') + 5)
            } else {
                item.nbt.putInt('GunCurrentAmmoCount', Math.max(item.nbt.getInt('GunCurrentAmmoCount') - 5, 4))
                event.cancel()
            }
        }
    }
})
// 暗蚀献祭
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem();
    let entity = event.getHurtEntity();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '暗蚀献祭') {
        if (Math.random() > 0.35) return;

        let lvl = -1
        let effects = attacker.getActiveEffects();
        
        effects.forEach(effect => {
            if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.offering') return;
            lvl = effect.getAmplifier()
        })

        attacker.addEffect(new MobEffectInstance('kubejs:offering', 400, Math.min(lvl + 1, 19)))
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker) return;

    let lvl = -1
    let effects = attacker.getActiveEffects();
        
    effects.forEach(effect => {
        if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.offering') return;
        lvl = effect.getAmplifier()
    })

    if (lvl == -1) return;

    event.amount *= 1 + (lvl + 1) * 0.01
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;

    let lvl = -1
    let negaCount = 0;
    let effects = entity.getActiveEffects();
        
    effects.forEach(effect => {
        if (!effect) return;
        if (effect.getEffect().descriptionId == 'effect.kubejs.offering') {
            lvl = effect.getAmplifier()
        }
        if (global.isHarmfulEffect(effect)) {
            negaCount ++
        }
    })

    if (lvl == -1) return;

    if (lvl == 19) {
        event.amount *= Math.max(1.4 - 0.1 * (negaCount + 1), 0.2)
    } else if (lvl >= 10) {
        if (Math.random() < 0.4) {
            event.setCanceled(true);
        }
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;

    let lvl = -1
    let negaCount = 0;

    if (!attacker) return;
    let effects = attacker.getActiveEffects();
        
    effects.forEach(effect => {
        if (!effect) return;
        if (effect.getEffect().descriptionId == 'effect.kubejs.offering') {
            lvl = effect.getAmplifier()
        }
        if (global.isHarmfulEffect(effect)) {
            negaCount ++
        }
    })

    if (lvl == -1) return;

    if (lvl == 19 && negaCount > 4) {
        event.amount *= 1 + 0.1 * (lvl + 1)
    } else if (lvl >= 9) {
        event.amount *= 0.9
    }
})

// 血饮枪膛
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '血饮枪膛') {
        attacker.heal(0.025)
    }
})
// 殒命回响
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '殒命回响') {
        attacker.heal(0.1)
        attacker.addEffect(new MobEffectInstance('minecraft:regeneration', 60, 0))
        if (attacker.getHealth() < 0.25 * attacker.getMaxHealth()) {
            attacker.addEffect(new MobEffectInstance('kubejs:darkness_power', 40, 0))
        }
    }
})
TimelessGunEvents.gunFire(event => {
    let item = event.getGunItemStack()

    if (item.getOrCreateTag().getString('wComponent') == '殒命回响') {
        if (Math.random() < 2) {
            event.cancel()
        }
    }
})
// 战意汲取
TimelessGunEvents.entityHurtByGunPost(event => {
    let attacker = event.attacker;
    let entity = event.getHurtEntity()
    let item = attacker.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '战意汲取') {
        attacker.persistentData.putInt('ZYJQcount', attacker.persistentData.getInt('ZYJQcount') + 1)
        if (attacker.persistentData.getInt('ZYJQcount') >= 3) {
            attacker.persistentData.putInt('ZYJQcount', attacker.persistentData.getInt('ZYJQcount') - 3)
            let lvl = -1
            let effects = entity.getActiveEffects();
            
            effects.forEach(effect => {
                if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.darkness_power') return;
                lvl = effect.getAmplifier()
            })

            entity.addEffect(new MobEffectInstance('kubejs:darkness_power', 40, Math.min(lvl + 1, 2)))

            let Alvl = -1
            let Aeffects = attacker.getActiveEffects();
            
            Aeffects.forEach(effect => {
                if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.darkness_power') return;
                Alvl = effect.getAmplifier()
            })

            attacker.addEffect(new MobEffectInstance('kubejs:darkness_power', 40, Math.min(Alvl + 1, 2)))
        }
    }
})
NativeEvents.onEvent(LivingHealEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;

    let item = entity.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '战意汲取') {
        event.amount *= 1.5
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;

    let item = entity.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '战意汲取') {
        if (entity.getHealth() - event.amount < entity.getMaxHealth() * 0.4 && entity.persistentData.getBoolean('canAvoidByZY')) {
            entity.persistentData.putBoolean('canAvoidByZY', false)
            entity.level.server.scheduleInTicks(600, tick => {
                entity.persistentData.putBoolean('canAvoidByZY', true)
            })

            entity.addEffect(new MobEffectInstance('minecraft:resistance', 60, 5))
            event.setCanceled(true)
        }
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let item = attacker.getMainHandItem()
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '战意汲取') {
        if (attacker.getHealth() > attacker.getMaxHealth() * 0.8) {
            event.amount *= 0.2
        }
        if (attacker.persistentData.getBoolean('Aiming')) {
            event.amount *= 0.8
        }
    }
})
// 深渊的呼唤
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let item = attacker.getMainHandItem()
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    let lostHealth = attacker.getMaxHealth() - attacker.getHealth()

    if (item.getOrCreateTag().getString('wComponent') == '深渊的呼唤......') {
        event.amount += lostHealth * 0.5
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let item = attacker.getMainHandItem()
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    let lostHealth = attacker.getMaxHealth() - attacker.getHealth()

    if (item.getOrCreateTag().getString('wComponent') == '深渊的呼唤......') {
        event.amount *= 1 + lostHealth * 0.002
    }
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;

    let item = entity.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '深渊的呼唤......') {
        if (entity.getHealth() - event.amount <= 0) {
            let lvl = -1
            let effects = entity.getActiveEffects();
            
            effects.forEach(effect => {
                if (!effect || effect.getEffect().descriptionId !== 'effect.minecraft.weakness') return;
                lvl = effect.getAmplifier()
            })

            entity.addEffect(new MobEffectInstance('minecraft:weakness', 600, lvl + 1))
            event.amount = 0
        }
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;

    let item = entity.getMainHandItem();
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '深渊的呼唤......') {
        let server = entity.server;
        if (!server) return;

        server.scheduleInTicks(40, tick => {
            entity.heal(Math.min(event.amount * 0.05, 20))
        })
    }
})
TimelessGunEvents.entityHurtByGunPre(event => {
    let attacker = event.attacker;
    let item = attacker.getMainHandItem()
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '深渊的呼唤......') {
        if (attacker.synIsAiming) {
            event.setBaseAmount(event.getBaseAmount() * 0.8)
        }
    }
})
