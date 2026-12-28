// 并没有什么用的定义
const HIEROPHANT_ITEM = 'tarotcards:the_hierophant';
const PRIESTESS_ITEM = 'tarotcards:the_high_priestess';
const TEMPERANCE_ITEM = 'tarotcards:temperance';
const CHARIOT_ITEM = 'tarotcards:the_chariot';
const MAGICIAN_ITEM = 'tarotcards:the_magician';
const WHEELFORTUNE_ITEM = 'tarotcards:wheel_of_fortune';

// 教皇
function Hierophant(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, HIEROPHANT_ITEM).isPresent();
}

NativeEvents.onEvent(PickupXpEvent, event => {
    const player = event.entity;

    if (!Hierophant(player)) return;
    if (Math.random() < 0.3) {
        event.setCanceled(true);
    }
})

// 祭司
function Priestess(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, PRIESTESS_ITEM).isPresent();
}

NativeEvents.onEvent(PickupXpEvent, event => {
    const player = event.entity;
    const orb = event.getOrb();
    const amount = orb.getValue();

    if (!Priestess(player)) return;
    if (Math.random() < 0.2) {
        orb.value = Math.floor(amount * 0.5);
    }
});

// 节制
function Temperance(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, TEMPERANCE_ITEM).isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;

    if (entity && entity.isPlayer() && Temperance(entity)) {
        event.amount *= 1.05;
    }
});

// 战车
function Chariot(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, CHARIOT_ITEM).isPresent();
}

PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;

    if (!Chariot(player)) return;
    player.addEffect(new MobEffectInstance('minecraft:hunger', 30, 1));
})

// 魔术师
function Magician(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, MAGICIAN_ITEM).isPresent();
}

MEJSEvents.durabilityDamage(event => {
    let entity = event.entity;
    let item = entity.getMainHandItem();
    let maxDamage = item.maxDamage;
    let damage = item.damageValue;
    let helmet = entity.getHeadArmorItem();
    let chest = entity.getChestArmorItem();
    let leggings = entity.getLegsArmorItem();
    let boots = entity.getFeetArmorItem();
    let armorLst = [helmet, chest, leggings, boots];

    if (!entity.isPlayer() || item.isEmpty()) return;
    if (damage == maxDamage - 1) {
        armorLst.forEach(function(item) {
            if (item.isEmpty()) return;
            item.damageValue = Math.min(1, item.damageValue + 100);
        })
    }
})

// 命运之轮
function wheelFortune(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, WHEELFORTUNE_ITEM).isPresent();
}

NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;

    if (attacker && attacker.isPlayer() && wheelFortune(attacker)) {
        if (Math.random() < 0.05) {
            event.setCanceled(true);
            return;
        }
    }
});