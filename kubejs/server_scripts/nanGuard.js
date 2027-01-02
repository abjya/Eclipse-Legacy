function nanGuardFix(entity) {
    if (!entity || !entity.isLiving()) return;

    try {
        if (!isFinite(entity.getAbsorptionAmount())) {
            entity.setAbsorptionAmount(0);
            console.warn('[NaNGuard] 已清除非法的伤害吸收值: ' + entity.type);
        }
    } catch (e) { }

    if (entity.isPlayer()) {
        try {
            let attr = entity.getAttribute('minecraft:generic.max_health');
            if (attr && !isFinite(attr.getValue())) {
                attr.setBaseValue(20);
                console.warn('[NaNGuard] 已重置玩家的最大生命值属性');
            }
        } catch (e) { }
    }

    try {
        if (!isFinite(entity.getHealth())) {
            let max = entity.getMaxHealth();
            let fallback = (isFinite(max) && max > 0) ? max : 1;
            entity.setHealth(fallback);
            console.warn('[NaNGuard] 已修复 NaN 生命值: ' + entity.type + ' -> ' + fallback);
        }
    } catch (e) { }
}

NativeEvents.onEvent('lowest', false, LivingHurtEvent, event => {
    if (event.source.is(DamageTypes.GENERIC_KILL)) return; // /kill 的伤害是 generic_kill + Float.MAX_VALUE，不能被 NaN 守卫归零
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    if (!isFinite(event.amount)) {
        console.warn('[NaNGuard] 拦截到 NaN 伤害(LivingHurtEvent): ' + entity.type);
        event.setAmount(0);
        return;
    }
    nanGuardFix(entity);
})

NativeEvents.onEvent('lowest', false, LivingDamageEvent, event => {
    if (event.source.is(DamageTypes.GENERIC_KILL)) return;
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    if (!isFinite(event.amount)) {
        console.warn('[NaNGuard] 拦截到 NaN 伤害(LivingDamageEvent): ' + entity.type);
        event.setAmount(0);
        return;
    }
    nanGuardFix(entity);
})

NativeEvents.onEvent('lowest', false, LivingHealEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    if (!isFinite(event.amount)) {
        console.warn('[NaNGuard] 拦截到 NaN 治疗(LivingHealEvent): ' + entity.type);
        event.setAmount(0);
        return;
    }
    nanGuardFix(entity);
})

MEJSEvents.entityTick(event => {
    if (event.level.time % 20 !== 0) return;
    nanGuardFix(event.entity);
})
