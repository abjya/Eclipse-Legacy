// 梦魇
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:nightmare_mantleofthe_night_')) {
            armorCount++;
        }
    })
    if (armorCount == 4) {
        player.addEffect(new MobEffectInstance('minecraft:strength', 100, 0))
        player.addEffect(new MobEffectInstance('minecraft:slowness', 100, 0))
    }
})

EntityEvents.death(event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:nightmare_mantleofthe_night_')) {
            armorCount++;
        }
    })
    if (armorCount == 4 && Math.random() < 0.5) {
        player.heal(2)
    }
})

// 暗金属
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker || !attacker.isPlayer()) return;

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:dark_metal_armor_')) {
            armorCount++;
        }
    })
    let effects = entity.getActiveEffects();
    let negaCount = -1;
    effects.forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            negaCount++;
        }
    })
    if (armorCount == 4) {
        player.addEffect(new MobEffectInstance('minecraft:absorption', 600, negaCount))
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker) return;

    let AmaxHealth = attacker.getMaxHealth();
    let EmaxHealth = entity.getMaxHealth();
    let amount = event.amount;
    
    if (!attacker.isPlayer() && !entity.isPlayer()) return;

    if (attacker.isPlayer()) {
        let armorCount = 0;
        let armorLst = [attacker.getHeadArmorItem(), attacker.getChestArmorItem(), attacker.getLegsArmorItem(), attacker.getFeetArmorItem()];
        armorLst.forEach(item => {
            if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:dark_metal_armor_')) {
                armorCount++;
            }
        })
        if (amount > AmaxHealth * 0.01) {
            if (armorCount == 4) {
                const effects = attacker.getActiveEffects();
                let count = 0;

                for (const effect of effects) {
                    if (global.isHarmfulEffect(effect)) {
                        count++;
                    }
                }
                const effectInstance = attacker.getEffect('kubejs:darkness_power');
                if (Math.random() < 0.01*(10 + 10 * count)) {
                    if (attacker.hasEffect('kubejs:darkness_power')) {
                        if (effectInstance.getAmplifier() < 3){
                            attacker.addEffect(new MobEffectInstance('kubejs:darkness_power', 60 + count * 40, effectInstance.getAmplifier() + 1));
                        }
                    } else {
                        attacker.addEffect(new MobEffectInstance('kubejs:darkness_power', 60 + count * 40, 0));
                    }
                }
            }
        }
    } if (entity.isPlayer()) {
        let armorCount = 0;
        let armorLst = [entity.getHeadArmorItem(), entity.getChestArmorItem(), entity.getLegsArmorItem(), entity.getFeetArmorItem()];
        armorLst.forEach(item => {
            if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:dark_metal_armor_')) {
                armorCount++;
            }
        })
        if (amount > EmaxHealth * 0.01) {
            if (armorCount == 4) {
                const effects = entity.getActiveEffects();
                let count = 0;

                for (const effect of effects) {
                    if (global.isHarmfulEffect(effect)) {
                        count++;
                    }
                }
                const effectInstance = entity.getEffect('kubejs:darkness_power');
                if (Math.random() < 0.01*(10 + 10 * count)) {
                    if (entity.hasEffect('kubejs:darkness_power')) {
                        if (effectInstance.getAmplifier() < 3){
                            entity.addEffect(new MobEffectInstance('kubejs:darkness_power', count * 40, effectInstance.getAmplifier() + 1));
                        }
                    } else {
                        entity.addEffect(new MobEffectInstance('kubejs:darkness_power', count * 40, 0));
                    }
                }
            }
        }
    }
})

PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;
    let effects = player.getActiveEffects();
    let negaCount = 0;

    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:dark_metal_armor_')) {
            armorCount++;
        }
    })

    effects.forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            negaCount++;
        }
    })

    if (armorCount == 4) {
        player.addEffect(new MobEffectInstance('minecraft:regeneration', 60, Math.floor(negaCount/3) - 1))
    }
})

EntityEvents.death(event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('born_in_chaos_v1:dark_metal_armor_')) {
            armorCount++;
        }
    })
    if (armorCount == 4 && Math.random() < 0.4) {
        player.heal(4)
    }
})

// 红宝石
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;
    let maxHealth = attacker.getMaxHealth();
    let currentHealth = attacker.getHealth()

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('terramity:ruby_armor_')) {
            armorCount++;
        }
    })
    if (armorCount == 4) {
        if (currentHealth < maxHealth) {
            event.amount *= 1.15;
        }
        if (player.persistentData.getBoolean('YH')) {
            event.amount *= 1.25;
            player.persistentData.putBoolean('YH', false);
        }
        if (Math.random() < 0.2) {
            player.heal(0.01 * event.amount);
        }
    }
})

NativeEvents.onEvent(LivingHealEvent, event => {
    let source = event.source;
    if (!source) return;
    let attacker = source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('terramity:ruby_armor_')) {
            armorCount++;
        }
    })
    if (armorCount == 4) {
        event.amount *= 0.5;
        player.persistentData.putBoolean('YH', true);
    }
})

// 诡将
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;
    let maxHealth = attacker.getMaxHealth();
    let currentHealth = attacker.getHealth();

    let player = attacker;
    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('hadean_breathe:enforcer_')) {
            armorCount++;
        }
    })
    if (armorCount == 4) {
        const healthRatio = currentHealth / maxHealth;
        if (isFinite(healthRatio)) {
            event.amount *= 1 + (1 - healthRatio) ** 2;
        }
        if (player.persistentData.getBoolean('DLYZ')) {
            event.amount *= 1.05;
            player.persistentData.putBoolean('DLYZ', false);
        }
        if (currentHealth > maxHealth * 0.8) {
            player.attack(0.005 * maxHealth)
            player.persistentData.putBoolean('DLYZ', true);
        }
    }
})

NativeEvents.onEvent(LivingHurtEvent, event =>{
    let player = event.entity;
    let maxHealth = player.getMaxHealth();
    let currentHealth = player.getHealth();
    if (!player.isPlayer()) return;

    let armorCount = 0;
    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.id.includes('hadean_breathe:enforcer_')) {
            armorCount++;
        }
    })
    if (armorCount == 4) {
        if (currentHealth < maxHealth * 0.3) {
            player.addEffect(new MobEffectInstance('minecraft:resistance', 100, 2))
            player.addEffect(new MobEffectInstance('celestial_core:regen_rate', 400, 2))
        }
    }
})

function SYHHRespawn(level, player) {
    level.spawnParticles(
        'minecraft:end_rod',
        true,
        player.x,
        player.y,
        player.z,
        1, 1, 1,
        120,
        0.3
    );
    player.persistentData.putInt('SYHHCount', player.persistentData.getInt('SYHHCount') + 1);
    if (player.persistentData.getInt('SYHHCount') >= 3) {
        player.persistentData.putInt('SYHHCount', player.persistentData.getInt('SYHHCount') - 3);
        player.persistentData.putBoolean('SYHH', true);

        player.server.scheduleInTicks(1200, () => {
            player.persistentData.putBoolean('SYHH', false);
        });
    }
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    let level = player.level;
    if (!player || !player.isPlayer()) return;
    if (player.getHealth() > event.amount) return;
    if (player.persistentData.getBoolean('SYHH')) return;

    let inventory = player.getInventory();
    let itemLst = [];
    let total = 0;

    for (let i = 0; i < 37; i++) {
        if (inventory.getItem(i).id == 'hadean_breathe:haderite_ingot') {
            itemLst.push(inventory.getItem(i))
            total += inventory.getItem(i).count;
        }
    }

    if (total < 3) return;
    let usedIngot = 0;
    for (const item of itemLst) {
        if (usedIngot === 3) break;
        const need = 3 - usedIngot;
        if (item.count >= need) {
            item.count -= need;
            usedIngot = 3;
            SYHHRespawn(level, player);
            event.amount = 0;
            break;
        } else {
            usedIngot += item.count;
            item.count = 0;
        }
    }
})
