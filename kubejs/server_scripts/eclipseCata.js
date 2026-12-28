function countEtching(entity) {
    try {
        let etchingCount = 0;
        const Curios = entity.getAllCurios();
        if (!Curios) return 0;

        Curios.forEach((slot, handler) => {
            let stacks = handler.getStacks();
            if (!stacks) return;
            for (let i = 0; i < stacks.getSlots(); i++) {
                let stack = stacks.getStackInSlot(i);
                if (!stack || stack.isEmpty()) continue;
                if (stack.id.toString().includes('etching')) {
                    etchingCount++;
                }
            }
        });
        return etchingCount;
    } catch (e) {
        return 0;
    }
}
// 混沌
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;

    if (!attacker || !entity.isPlayer()) return;
    if (!entity.isCuriosEquipped('kubejs:eclipse_cata')) return;

    let Epercent = entity.getHealth() / entity.getMaxHealth();
    let Apercent = attacker.getHealth() / attacker.getMaxHealth();
    if (!isFinite(Epercent) || !isFinite(Apercent)) return;
    let diff = Math.abs(Epercent - Apercent);
    let multiple = 1 - 0.6 * diff;

    event.amount *= multiple;
})
// 始源
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    if (!attacker.isCuriosEquipped('kubejs:eclipse_cata')) return;

    event.amount *= 1 + countEtching(attacker) * 0.1
})
// 生命
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;

    if (!attacker || !attacker.isPlayer()) return;
    if (!attacker.isCuriosEquipped('kubejs:eclipse_cata')) return;

    let EMaxHealth = entity.getMaxHealth();
    let AMaxHealth = attacker.getMaxHealth();
    if (EMaxHealth > AMaxHealth) {
        const multiple = 1 + 0.2 + (EMaxHealth - AMaxHealth) * 0.0001
        event.amount *= multiple;
    } else {
        event.amount *= 1.5
    }
})
// 真理
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;

    if (!attacker || !entity.isPlayer()) return;
    if (!entity.isCuriosEquipped('kubejs:eclipse_cata')) return;

    let multiple = 1 - countItems(attacker, 'kubejs:eclipse_fragment') * 0.005;

    event.amount *= Math.max(multiple, 0.5);
})
// 欲望
ItemEvents.pickedUp(event => {
    let player = event.player;
    if (!player.isCuriosEquipped('kubejs:eclipse_cata')) return;

    player.addEffect(new MobEffectInstance('kubejs:darkness_power', 600, 1))
})
// 虚无
NativeEvents.onEvent(LivingDamageEvent, event => {
    let source = event.source;
    let attacker = source.actual;
    if (!attacker || !attacker.isPlayer()) return;

    if (!source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;
    if (!attacker.isCuriosEquipped('kubejs:eclipse_cata')) return;

    event.amount *= 1.1
})
// 终焉
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let player = event.entity;
    if (!player.isPlayer()) return;

    let attacker = event.source.actual;
    if (!attacker) return;

    if (!player.isCuriosEquipped('kubejs:eclipse_cata')) return;

    attacker.persistentData.putString('EndUUID', player.getUuid())
})
NativeEvents.onEvent(LivingHealEvent, event => {
    let entity = event.entity;
    let amount = event.amount;
    let level = event.entity.level;
    if (entity.persistentData.getString('EndUUID') == '') return;

    let uuidStr = entity.persistentData.getString('EndUUID')
    if (!uuidStr) return;

    let player = level.getEntity(uuidStr)
    player.heal(amount * 0.2)
    entity.persistentData.putString('EndUUID', '')
})