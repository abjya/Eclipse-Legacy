const MYSTERIOUS_ITEM = 'moonstone:nightmare_base_reversal_mysterious';

// 神秘之物
function isEquippedMysterious(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, MYSTERIOUS_ITEM).isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let target = event.entity;

    if (attacker && attacker.isPlayer() && isEquippedMysterious(attacker)) {
        let targetType = String(target.type);
        if (targetType.includes('blight') || target.persistentData.getBoolean('isBlight')) {
            let original = event.amount;
            event.amount = original * 1.1;
        }
    }
});

// 落魄
function isEquippedLP(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmare_base_redemption_down_and_out').isPresent();
}

NativeEvents.onEvent(ApothCriticalStrikeEvent, event => {
    const attacker = event.getAttacker();
    const target = event.getEntity();
    const currentHealth = target.getHealth();
    const amount = event.getOriginalDamage();

    if (!attacker || !attacker.isPlayer()) return;
    if (!isEquippedLP(attacker)) return;

    target.setHealth(currentHealth - amount * 0.2);
});

// 大天使光环
function isEquippedAG(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'terramity:archangel_halo').isPresent();
}

PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    let tick = event.level.time;
    let level = event.level;
    if (!isEquippedAG(player)) return;

    if (tick % 20 !== 0 || level.getBlock(player.x, player.y - 1, player.z) !== 'minecraft:air') return;
    player.heal(player.getMaxHealth() * 0.01);
})

// 不灭苞荚
function isEquippedBM(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmare_base_start_pod').isPresent();
}

PlayerEvents.respawned(event => {
    let player = event.player;
    if (!isEquippedBM(player)) return;

    player.addEffect(new MobEffectInstance('kubejs:eclipse_resistance', 20 * 60 * 20, 1));
})

// 愕然的权力
// 是挺愕然的
function isEquippedRight(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmare_base_start_power').isPresent();
}

function getRight(player) {
    if (!player) return null;

    const optional = curiosHelper.findFirstCurio(player, 'moonstone:nightmare_base_start_power');

    if (!optional.isPresent()) {
        return null;
    }

    const slotResult = optional.get();
    const itemStack = slotResult.stack();

    return itemStack;
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    if (!isEquippedRight(attacker)) return;

    if (attacker.getAttribute('eclipse_legacy:erosion_index') < 0.5) return;

    event.amount *= 1.6;
})

// 我讨厌空值判断
PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    if (event.level.time % 20 !== 0) return;
    if (!isEquippedRight(player)) return;

    let item = getRight(player);
    if (!item) return;

    if (item.nbt) {
        item.nbt.remove('ifEnabled');
        item.nbt.remove('negaLst');
        item.nbt.remove('negaCount');
        item.nbt.remove('benelvl');
    }
    if (!item.nbt) item.nbt = {};
    item.nbt.putBoolean('ifEnabled', true);
    item.nbt.putInt('negaCount', 0);

    let positiveEffects = [];
    let negaSet = new Set();
    const effects = player.getActiveEffects();

    effects.forEach(function(effect) {
        const effectName = getEffectName(effect);
        const beneficial = effect.getEffect().isBeneficial();

        if (effectName === 'minecraft:resistance') return;

        if (beneficial) {
            positiveEffects.push({
                name: effectName,
                duration: effect.getDuration(),
                effectObj: effect.getEffect()
            })
        } else {
            negaSet.add(effectName);
        }
    })

    positiveEffects.forEach(e => {
        player.removeEffect(e.effectObj);
    })

    const negaArray = Array.from(negaSet);
    const list = new ListTag();
    negaArray.forEach(name => list.add(StringTag.valueOf(name)));
    item.nbt.put('negaLst', list);
    item.nbt.putInt('negaCount', negaArray.length);

    const benelvl = Math.floor(negaArray.length / 2);
    item.nbt.putInt('benelvl', benelvl);

    positiveEffects.forEach(e => {
        const effectObj = BuiltInRegistries.MOB_EFFECT.get(new ResourceLocation(e.name));
        if (effectObj === null) return;
        player.addEffect(new MobEffectInstance(effectObj, e.duration, benelvl));
    });
});

// 孤狼
function isEquippedWolf(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:wolf').isPresent();
}

NativeEvents.onEvent(CriticalHitEvent, event => {
    let player = event.entity;
    if (!isEquippedWolf(player)) return;

    event.setDamageModifier(event.getDamageModifier() - 0.2);
})

// 终结者头骨
function isEquippedKiller(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:killer').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker || !entity) return;
    if (!attacker.isPlayer() || entity.isPlayer()) return;

    if (!isEquippedKiller(attacker)) return;
    let Ahealth = attacker.getHealth();
    let Ehealth = entity.getHealth();
    let EMaxHealth = entity.getMaxHealth();
    if (Ehealth >= Ahealth) return;

    if (!isFinite(EMaxHealth) || !isFinite(Ehealth)) return;
    let newMaxHealth = Math.max(EMaxHealth * 0.98, 1);
    entity.setMaxHealth(newMaxHealth);
    entity.setHealth(Math.min(Ehealth * 0.99, newMaxHealth));
})

// 毁灭者徽章
function isEquippedDe(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'celestial_artifacts:destroyer_badge').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let amount = event.amount;
    if (!attacker || !attacker.isPlayer()) return;

    if (isEquippedDe(attacker) && isEquippedKiller(attacker)) {
        event.amount = amount * 1.1;
        attacker.heal(Math.max((event.amount * 0.008), 1));
    }
})

// 古代殉葬品
function isEquippedAn(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'celestial_artifacts:sacrificial_object').isPresent();
}

function isEquippedBS(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'celestial_artifacts:undead_charm').isPresent();
}

function isEquippedJD(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'terramity:focus_scarf').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let amount = event.amount;
    if (!entity || !entity.isPlayer()) return;

    if (isEquippedAn(entity)) {
        if (isEquippedBS(entity) || isEquippedJD(entity)) {
            event.amount = amount * 0.95;
        }
    }
})

// 深渊石球
function isEquippedMoai(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmaremoai').isPresent();
}

NativeEvents.onEvent(PickupXpEvent, event => {
    let player = event.entity;
    let server = player.level.server;
    if (isEquippedMoai(player) && isEquippedAbyss(player)) {
        player.persistentData.put('Moai', true);

        server.scheduleInTicks(100, () => {
            player.persistentData.put('Moai', false);
        });
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    let amount = event.amount;
    if (!player || !player.isPlayer()) return;

    if (player.persistentData.getBoolean('Moai')) {
        event.amount = amount * 0.9;
    }
})

// 深渊护符
function isEquippedCharm(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmarecharm').isPresent();
}

PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    let server = player.server;
    let time = server.tickCount;
    
    if (!player || !isEquippedCharm(player) || !isEquippedAbyss(player)) return;
    if (time % 140 == 0) {
        server.runCommandSilent(`summon minecraft:experience_orb ${player.x} ${player.y + 0.5} ${player.z}`)
    }
})

NativeEvents.onEvent(PickupXpEvent, event => {
    let player = event.entity;
    let server = player.level.server;
    if (isEquippedCharm(player)) {
        player.persistentData.put('Charm', true);

        server.scheduleInTicks(10, () => {
            player.persistentData.put('Charm', false);
        });
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    if (!player || !player.isPlayer()) return;

    if (player.persistentData.getBoolean('Charm')) {
        event.setCanceled(true);
    }
})

// 万腐之心
function isEquippedRotten(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmarerotten').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker || !entity) return;

    if (attacker.isPlayer()) {
        if (isEquippedRotten(attacker) && isEquippedAbyss(attacker)) {
            const effects = entity.getActiveEffects();
            let count = 0;

            for (const effect of effects) {
                if (global.isHarmfulEffect(effect)) {
                    count++;
                }
            }
            const effectInstance = entity.getEffect('moonstone:dead');
            if (Math.random() < 0.01 * (20 + count)) {
                if (entity.hasEffect('moonstone:dead')) {
                    if (effectInstance.getAmplifier() < 3){
                        entity.addEffect(new MobEffectInstance('moonstone:dead', 100, effectInstance.getAmplifier() + 1));
                    }
                } else {
                    entity.addEffect(new MobEffectInstance('moonstone:dead', 100, 0));
                }
            }
        }
    }
})

// 暗染
function isEquippedOrb(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmare_orb').isPresent();
}
function isEquippedCube(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmare_cube').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.source.actual;
    if (!player || !player.isPlayer()) return;

    let entity = event.entity;
    let server = player.level.server;

    if (player.persistentData.getBoolean('CubeCooling')) return;

    if (!isEquippedOrb(player) || !isEquippedCube(player) || !isEquippedAbyss(player)) return;

    let attr = player.getAttribute('minecraft:generic.attack_damage');
    let attackDamage = attr ? attr.getValue() : 0;
    let extraDamage = 50 + attackDamage;
    let currentHealth = entity.getHealth();
    let newHealth = currentHealth - extraDamage;

    if (isNaN(newHealth) || newHealth < 0) {
        entity.setHealth(0);
    } else {
        entity.setHealth(newHealth);
    }

    player.persistentData.putBoolean('CubeCooling', true);
    server.scheduleInTicks(60, () => {
        player.persistentData.putBoolean('CubeCooling', false);
    });
});

// 噬咒护符
function isEquippedTalis(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'celestial_artifacts:cursed_talisman').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    let amount = event.amount;
    if (!player || !player.isPlayer()) return;
    if (!isEquippedTalis(player)) return;

    let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
    let totalDurability = 0;
    armorLst.forEach(item => {
        if (!item.isEmpty() && item.isDamageableItem()) {
            totalDurability += (item.maxDamage - item.damageValue);
        }
    });

    let progress = Math.min(totalDurability / 2000, 1);
    let factor = 1 - 0.2 * progress;
    event.amount = amount * factor;

    if (totalDurability >= 2000) {
        player.addEffect(new MobEffectInstance('minecraft:strength', 100, 4));
    }

});

// 悯鹿护符
function isEquippedAmulet(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:deer_inscribed_amulet').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    if (!player || !player.isPlayer()) return;

    if (player.getHealth() > event.amount) return;
    if (!isEquippedAmulet(player)) return;

    // 改用 server.tickCount
    let now = player.server.tickCount;

    if (now < player.persistentData.getLong('DeerAmuletCooldownEnd')) return;

    event.amount = 0;
    player.setHealth(2);

    player.level.spawnParticles(
        'minecraft:end_rod',
        true,
        player.x, player.y, player.z,
        1, 1, 1,
        200, 0.3
    );

    player.addEffect(new MobEffectInstance('minecraft:resistance', 40, 0));

    player.persistentData.putLong('DeerAmuletCooldownEnd', now + 2400);
})

EntityEvents.death(event => {
    let player = event.entity;
    if (!player || !player.isPlayer()) return;
    if (!isEquippedAmulet(player)) return;

    player.persistentData.putLong('DeerAmuletCooldownEnd', 0);
})

// 大天使之证
function isEquippedHoly(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:holy_sword').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    let originalAmount = event.amount;
    let maxHealth = player.getMaxHealth();
    if (!player.isPlayer()) return;

    if (!isEquippedHoly(player)) return;

    if (originalAmount * 1.2 > maxHealth * 0.05) {
        event.amount = originalAmount * 0.8
    } else if (originalAmount * 1.2 > maxHealth * 0.03){
        event.amount = originalAmount * 0.9
    } else {
        event.amount = originalAmount * 1.2
    }
})

// 下界合金戒指
function isEquippedNeRn(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:netherite_ring').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    let dimension = player.level.dimension;
    let originalAmount = event.amount;
    if (!player.isPlayer()) return;

    if (dimension !== 'twilightforest:twilight_forest') return;

    if (!isEquippedNeRn(player)) return;
    event.amount = originalAmount * 0.9;
})

// 精灵的四件套
function isEquippedSBag(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:spirit_arrow_bag').isPresent();
}
function isEquippedSNeck(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:spirit_necklace').isPresent();
}
function isEquippedSCrown(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:spirit_crown').isPresent();
}
function isEquippedSBrace(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:spirit_bracelet').isPresent();
}

TimelessGunEvents.entityHurtByGunPre(event => {
    let attacker = event.getAttacker();
    let curioCount = 0

    if (isEquippedSBag(attacker)) {
        curioCount ++
    }
    if (isEquippedSNeck(attacker)) {
        curioCount ++
    }
    if (isEquippedSCrown(attacker)) {
        curioCount ++
    }
    if (isEquippedSBrace(attacker)) {
        curioCount ++
    }

    event.setBaseAmount(event.getBaseAmount() * (1 + 0.1 * curioCount))
})

// 深渊遗物
function isEquippedACore(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:abyss_core').isPresent();
}
function isEquippedALock(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:lock_of_abyss').isPresent();
}
function isEquippedAWill(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'celestial_artifacts:abyss_will_badge').isPresent();
}

PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    const player = event.player;
    if (!player.isAlive()) return;

    let mult = 1;
    if (isEquippedACore(player) && (isEquippedALock(player) || isEquippedAWill(player))) {
        const ratio = player.getHealth() / player.getMaxHealth();
        if (!isFinite(ratio)) return;
        mult = Math.min(1.4 - 0.4 * ratio, 1.2);

        let slotResult = curiosHelper.findFirstCurio(player, 'celestial_artifacts:abyss_core');
        if (!slotResult.isPresent()) return;

        let curio = slotResult.get().stack();

        curio.getOrCreateTag().putFloat('CurrentMuilt', mult);
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.entity;
    if (!player || !player.isPlayer()) return;

    let optional = curiosHelper.findFirstCurio(player, '...');
    if (!optional.isPresent()) return;
    let slotResult = optional.get();

    let curio = slotResult.stack();

    if (!curio) return;

    event.amount *= curio.getOrCreateTag().getFloat('CurrentMuilt');
})

NativeEvents.onEvent(LivingHealEvent, event => {
    let player = event.entity;
    if (!player || !player.isPlayer()) return;

    let optional = curiosHelper.findFirstCurio(player, '...');
    if (!optional.isPresent()) return;
    let slotResult = optional.get();

    let curio = slotResult.stack();

    if (!curio) return;

    event.amount *= curio.getOrCreateTag().getFloat('CurrentMuilt');
})

// 灵念药戒
function isEquippedRing(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'moonstone:ring').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let player = event.source.actual;
    let entity = event.entity;
    let count = 0;
    if (!player || !player.isPlayer()) return;

    if (!isEquippedRing(player)) return;

    let effects = entity.getActiveEffects();
    if (!effects) return;
    effects.forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            count++;
        }
    })

    let multiple = 1.0 + (0.6 * count) / (count + 10.0);
    event.amount *= multiple;
})

// 夺舍挂坠
function isEquippedBetray(player) {
    if (!player) return false;
    return curiosHelper.findFirstCurio(player, 'moonstone:nightmare_base_fool_betray').isPresent();
}
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker || !attacker.isPlayer()) return;

    if (!isEquippedBetray(attacker)) return;
    let effects = attacker.getActiveEffects();
    let negaEffects = [];
    effects.forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            negaEffects.push(effect)
        }
    })
    if (negaEffects.length === 0) return;
    
    negaEffects.forEach(effectIns => {
        const newEffect = new MobEffectInstance(
            effectIns.getEffect(),
            effectIns.getDuration(),
            effectIns.getAmplifier()
        )
        entity.addEffect(newEffect)
    })
})
// 卑微之酿
function isEquippedWater(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'moonstone:nightmarewater').isPresent();
}

PlayerEvents.tick(event => {
    if (event.level.time & 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;
    if (!isEquippedWater(player)) return;
    
    player.addEffect(new MobEffectInstance('born_in_chaos_v1:magic_depletion', 5, 0))
    player.addEffect(new MobEffectInstance('born_in_chaos_v1:infernal_flame', 5, 0))
    player.addEffect(new MobEffectInstance('minecraft:fire_resistance', 5, 0))
})
