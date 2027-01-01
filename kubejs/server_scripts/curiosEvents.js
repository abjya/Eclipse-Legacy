const UUID_HEALTH = 'a9b0c1d2-e3f4-4a67-2345-789012345678';
const UUID_ATTACK = 'b1c2d3e4-f5a6-4789-abcd-ef1234567890';
const UUID_CRIT_CHANCE = 'c2d3e4f5-a6b7-4890-bcde-f12345678901';
const UUID_CRIT_DAMAGE = 'd3e4f5a6-b7c8-4901-cdef-123456789012';

// 基础影蚀核心
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;

    if (!entity.isPlayer() || !attacker) return;

    let attackerType = String(attacker.type);
    if (!attackerType.includes('blight') && !attacker.persistentData.getBoolean('isBlight')) return;

    // 这里其实是影蚀生物的凋零给予功能，但没地方放索性就塞进来了
    entity.addEffect(new MobEffectInstance('minecraft:wither', 40, 1));

    if (global.isEquippedCore(entity)) {
        let original = event.amount;
        let newAmount = original * 0.6;
        event.amount = newAmount;
    }
});

// 侵蚀之种
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    if (global.isEquippedSeed(attacker)) {
        let mtp = 0;
        if (attacker.getAttribute('eclipse_legacy:erosion_index') > 0) mtp = Math.abs(attacker.getAttribute('eclipse_legacy:erosion_index'))
        event.amount *= (0.3 + mtp);
    }
})

// 吞噬之核
const ABYSS_EYE_UUID = UUID.fromString('00000000-0000-0000-0000-00000000ab55')
const SlotOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')

PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return

    let player = event.player
    if (!player.isAlive()) return

    let handler = curiosHelper.getCuriosHandler(player).orElse(null)
    if (handler == null) return

    let hasHeart = curiosHelper.findFirstCurio(player, 'kubejs:devouring_heart').isPresent()
    let stacksHandler = handler.getStacksHandler('abyss_eye').orElse(null)
    let slots = stacksHandler != null ? stacksHandler.getStacks().getSlots() : 0

    if (hasHeart) {
        if (slots <= 0) {
            try {
                handler.addPermanentSlotModifier('abyss_eye', ABYSS_EYE_UUID, 'devouring_heart_slot', 1.0, SlotOperation.ADDITION)
            } catch (err) {
            }
        }
    } else {
        try {
            handler.removeSlotModifier('abyss_eye', ABYSS_EYE_UUID)
        } catch (err) {
        }
    }
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let entity = event.entity;
    let entityMh = entity.getMaxHealth();
    let entityH = entity.getHealth();

    if (attacker && attacker.isPlayer() && global.isEquippedHeart(attacker)) {
        event.amount *= 0.7;
    }

    if (entity && entity.isPlayer() && global.isEquippedHeart(entity)) {
        let multiple = 1;
        if (event.amount * 1.3 < entityMh * 0.5) {
            multiple += 0.3;
        }
        multiple -= Math.min((entityMh - entityH)/entityMh, 0.7);

        event.amount *= multiple;
    }
})

TimelessGunEvents.entityHurtByGunPre(event => {
    if (event.isHeadShot()) {
        if (event.attacker.isPlayer() && global.isEquippedHeart(event.attacker)) {
            let mtp = 0;
            if (event.attacker.getAttribute('eclipse_legacy:erosion_index') < 0) mtp = Math.abs(event.attacker.getAttribute('eclipse_legacy:erosion_index'));
            event.setBaseAmount(event.getBaseAmount() + (event.attacker.getMaxHealth() - event.attacker.getHealth()) * (1 + mtp))
        }
    }
})

NativeEvents.onEvent(LivingEntityUseItemEvent$Finish, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;
    let player = entity;

    if (!global.isEquippedHeart(player)) return;

    let item = event.item;
    let foodProps = item.getFoodProperties(player);
    if (!foodProps) return;

    let nutrition = foodProps.getNutrition();
    let saturationModifier = foodProps.getSaturationModifier();
    let gainedSaturation = nutrition * saturationModifier;
    if (gainedSaturation <= 0) return;

    let deducted = gainedSaturation * 0.8;

    let foodData = player.getFoodData();
    let currentSaturation = foodData.getSaturationLevel();
    let newSaturation = Math.max(0, currentSaturation - deducted);
    foodData.setSaturation(newSaturation);
});

NativeEvents.onEvent(LivingDeathEvent, event => {
    let source = event.source.actual;
    if (!source || !source.isPlayer()) return;

    let player = source;
    if (!global.isEquippedHeart(player)) return;

    let mtp = 0;
    if (source.getAttribute('eclipse_legacy:erosion_index') < 0) mtp = Math.abs(source.getAttribute('eclipse_legacy:erosion_index'))
    if (Math.random() < 0.6 - mtp) {
        let maxHealth = player.getMaxHealth();
        let healAmount = maxHealth * 0.08;
        let newHealth = Math.min(maxHealth, player.getHealth() + healAmount);
        player.setHealth(newHealth);

        let level = player.level;
        level.spawnParticles(
            'minecraft:instant_effect',
            true,
            player.x, player.y + 1, player.z,
            0, 0, 0,
            10, 0.2
        );
    }
});

// 虚空余烬
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    let target = event.entity;

    if (target && target.isPlayer() && global.isEquippedEmber(target)) {
        event.amount *= 0.6;
    }

    if (attacker && attacker.isPlayer() && global.isEquippedEmber(attacker)) {
        if (Math.random() < 0.2) {
            event.setCanceled(true);
            return;
        }
    }
});

NativeEvents.onEvent(LivingDamageEvent, event => {
    let target = event.entity;
    let level = target.level;
    if (!target.isPlayer()) return;

    let player = target;
    if (!global.isEquippedEmber(player)) return;

    let maxHealth = player.getMaxHealth();
    let currentHealth = player.getHealth();
    if (!(maxHealth > 0)) return;
    if (currentHealth / maxHealth >= 0.3) return;

    if (Math.random() < 0.5) {
        level.spawnParticles(
            'minecraft:enchant',
            true,
            player.x, player.y + 1, player.z,
            0, 0, 0,
            60,
            0.5
        );
        event.cancel();
    }
});

// 伤害测试饰品
function iskill(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:kill').isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let entitymh = event.entity.getMaxHealth();
    let attacker = event.source.actual;
    if (!attacker || !attacker instanceof Player) return;

    if (!iskill(attacker)) return;
    event.amount = Math.max(entitymh * 0.2, event.amount);
})

NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    if (!iskill(entity)) return;
    // console.log(event.amount)
    event.cancel()
})

// 影蚀核心
function fate1(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:eclipse_core_fate_1').isPresent();
}
function fate2(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:eclipse_core_fate_2').isPresent();
}
function fate3(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:eclipse_core_fate_3').isPresent();
}

PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;
    
    let player = event.player;
    if (!player.isAlive()) return;

    if (player.isCuriosEquipped('kubejs:eclipse_core_fate_3')) {
        player.addEffect(new MobEffectInstance('kubejs:fated_touch', 42, 2))
    } else if (fate2(player)) {
        player.addEffect(new MobEffectInstance('kubejs:fated_touch', 42, 1))
    } else if (fate1(player)) {
        player.addEffect(new MobEffectInstance('kubejs:fated_touch', 42, 0))
    }
})
// 深渊泰坦剑鞘
function isEquippedAScab(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:abyss_titan_scabbard').isPresent();
}
TimelessGunEvents.entityHurtByGunPre(event => {
    let attacker = event.attacker;
    let currentHealth = attacker.getHealth();
    let MaxHealth = attacker.getMaxHealth();
    if (!attacker.isPlayer()) return;

    if (!isEquippedAScab(attacker)) return;

    const multiple = 1-currentHealth/MaxHealth;
    event.setBaseAmount(event.baseAmount * (1+multiple))
})

// 末世做饭的来
function chef(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, 'kubejs:apocalypse_chef_medal').isPresent();
}
PlayerEvents.tick(event => {
    if (event.level.tick % 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;
    let lastFood = player.persistentData.getInt('lastFL');
    let currentFood = player.foodLevel;

    if (!chef(player)) return;

    if (lastFood !== currentFood) {
        player.addEffect(new MobEffectInstance('kubejs:darkness_power', 100, 4))

        player.persistentData.putInt('lastFL', currentFood);
    }
})
NativeEvents.onEvent(ItemUseStartEvent, event => {
    let player = event.entity;
    if (!player.isPlayer()) return;
    if (!chef(player)) return;

    player.persistentData.putBoolean('isUsing', true)
})
NativeEvents.onEvent(ItemUseStopEvent, event => {
    let player = event.entity;
    if (!player.isPlayer()) return;
    if (!chef(player)) return;

    player.persistentData.putBoolean('isUsing', false)
})
NativeEvents.onEvent(ItemUseFinishEvent, event => {
    let player = event.entity;
    if (!player.isPlayer()) return;

    if (!chef(player)) return;
    
    player.persistentData.putBoolean('isUsing', false)

    player.addEffect(new MobEffectInstance('kubejs:anchor_blessing', 6000, 4))
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity.isPlayer()) return;

    if (!chef(entity)) return;

    if (entity.persistentData.getBoolean('isUsing')) {
        event.amount *= 0.01;
    }
})
