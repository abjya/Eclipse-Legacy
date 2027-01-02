// 此函数由AI完成
// 哦nb还有JSDoc这种东西
/**
 * 计算随 x 增长并趋近于 1 的值
 * @param {number} x 自变量（例如：等级、时间、层数）
 * @param {number} k 增长速率系数（默认 0.1。k 越大，前期增长越快）
 * @returns {number} 结果，范围在 0.05 到 1 之间
 */
function calculateGrowth(x, k) {
    // ✅ 在函数内部判断，如果没传 k，就手动设为 0.1
    if (k === undefined || k === null) {
        k = 0.1;
    }

    // 防止传入无效值导致计算出 NaN
    if (typeof x !== 'number' || isNaN(x)) return 0.05;

    const baseValue = 0.05;
    
    // 核心公式: 1 - (1 - 基础值) * e^(-k * x)
    let result = 1 - (1 - baseValue) * Math.exp(-k * x);
    
    // 确保结果不会超过 1（避免浮点数精度问题）
    return Math.min(1, result);
}

// 辅助函数
function getRandomItems(array, count) {
    let copy = array.slice();
    let result = [];

    let actualCount = Math.min(count, copy.length);

    for (let i = 0; i < actualCount; i++) {
        let index = Math.floor(Math.random() * copy.length);
        result.push(copy.splice(index, 1)[0]);
    }
    
    return result;
}

// 名称前缀
let LtoN = {
    1: '畸变',
    2: '异常',
    3: '极恶'
}

// 词条列表
let affixesLst = [
    '自爆', '冲锋',
    '憎恨', '易怒',
    '回溯', '命运之诗',
    '创生', '逃避',
    '死之恐惧', '存在感薄弱',
    '炎拳', '蚀影',
    '痛苦', '气恼',
    '极速', '战意',
    '乐善好施',
    '催泪余烬', '防毒面具', '虚无'
]

// 精英怪生成判定
EntityEvents.spawned(event => {
    let entity = event.entity;
    if (!entity.isLiving() || entity.type == 'minecraft:armor_stand') return;
    if (!entity.isMonster()) return;

    if (!entity.persistentData.getBoolean('isBlight') && Math.random() < calculateGrowth(event.level.time, 0.000000001)) {
        entity.persistentData.putBoolean('isBlight', true)

        var rand = Math.random()
        if (rand < 0.7) {
            entity.persistentData.putInt('cLvl', 1)

            let health = entity.getAttribute('minecraft:generic.max_health')
            let damage = entity.getAttribute('moonstone:all_attack')
            let armor = entity.getAttribute('minecraft:generic.armor')

            health.setBaseValue(1.2 * health.getBaseValue())
            damage.setBaseValue(1.1 * damage.getBaseValue())
            armor.setBaseValue(1.1 * armor.getBaseValue())
        } else if (rand < 0.95) {
            entity.persistentData.putInt('cLvl', 2)

            let health = entity.getAttribute('minecraft:generic.max_health')
            let damage = entity.getAttribute('moonstone:all_attack')
            let armor = entity.getAttribute('minecraft:generic.armor')

            health.setBaseValue(1.6 * health.getBaseValue())
            damage.setBaseValue(1.2 * damage.getBaseValue())
            armor.setBaseValue(1.4 * armor.getBaseValue())
        } else {
            entity.persistentData.putInt('cLvl', 3)

            let health = entity.getAttribute('minecraft:generic.max_health')
            let damage = entity.getAttribute('moonstone:all_attack')
            let armor = entity.getAttribute('minecraft:generic.armor')

            health.setBaseValue(2.3 * health.getBaseValue())
            damage.setBaseValue(1.3 * damage.getBaseValue())
            armor.setBaseValue(2 * armor.getBaseValue())
        }

        entity.setHealth(entity.getMaxHealth())
    }

    const lvlc = entity.persistentData.getInt('cLvl')
    if (!lvlc || lvlc == 0) return;

    let prefix = LtoN[lvlc.toString()];
    let baseName = entity.getName().getString();

    if (baseName.includes(prefix)) return;

    // 词条部分
    let suffixes = getRandomItems(affixesLst, lvlc + getRandomArbitrary(1, lvlc + 2))
    entity.persistentData.put('affixes', suffixes)

    // 命运之诗
    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '命运之诗')) return;

    entity.addEffect(new MobEffectInstance('kubejs:fated_touch', -1, 0))
})
// 粒子效果
MEJSEvents.entityTick(event => {
    if (event.level.time % 30 !== 0) return;

    let entity = event.entity;
    if (!entity.persistentData.getBoolean('isBlight')) return;

    event.level.spawnParticles(
        'minecraft:soul_fire_flame',
        false,
        entity.x, entity.y + 0.7 * entity.bbHeight, entity.z,
        0.05, 0.05, 0.05,
        entity.persistentData.getInt('cLvl'),
        0.01
    )
})

// 词条显示

// 词条效果
// 此JSDoc由ai完成
/**
 * 检查 NBT ListTag 中是否包含指定的纯文本字符串。
 * 专门用于处理 `getList('xxx', 8)` 获取到的 StringTag 列表。
 *
 * @param {Internal.ListTag|null} listTag - 目标 NBT 列表（类型必须为 StringTag 列表，即 getList 时类型传 8）
 * @param {string} targetString - 要查找的纯文本字符串（不需要带引号）
 * @returns {boolean} 如果包含该字符串则返回 true，否则返回 false
 *
 * @example
 * let affixes = entity.persistentData.getList('affixes', 8);
 * if (listTagContainsString(affixes, '指定nbt')) {
 *     console.log('检测到指定nbt！');
 * }
 */
function listTagContainsString(listTag, targetString) {
    if (!listTag) return false;
    
    try {
        if (listTag.size() === 0) return false;

        for (let i = 0; i < listTag.size(); i++) {
            if (listTag.getString(i) === targetString) {
                return true;
            }
        }
    } catch (e) {
        // 啥也不干
    }
    
    return false;
}

// 自爆
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    if (entity.isPlayer()) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (listTagContainsString(affixes, '自爆')) {
        if (entity.getHealth() < entity.getMaxHealth() * 0.1) {
            let level = entity.level
            let server = level.server
            if (!server) return

            let x = entity.x
            let y = entity.y
            let z = entity.z

            server.scheduleInTicks(1, tick => {
                level.createExplosion(x, y, z)
                    .strength(4)
                    .explosionMode('none')
                    .causesFire(true)
                    .explode()
            })
        }
    }
})

// 冲锋
let cded = true
MEJSEvents.entityTick(event => {
    if (!cded) return;
    if (event.level.time % 20 !== 0) return;

    let entity = event.entity;
    if (!entity.isLiving() || entity.isPlayer() || entity.type == 'minecraft:armor_stand') return;

    if (entity.hasEffect('minecraft:speed')) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '冲锋')) return;

    let target = entity.getTarget();
    if (target) {
        entity.addEffect(new MobEffectInstance('minecraft:speed', 60, 9))
        entity.setMotion(entity.motionX * 2, entity.motionY * 2, entity.motionZ * 2)

        cded = false
        entity.server.scheduleInTicks(100, tick => {
            cded = true
        })
    }
})

// 憎恨
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;

    let affixes = attacker.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (listTagContainsString(affixes, '憎恨')) {
        entity.persistentData.putInt('HateCount', Math.min(entity.persistentData.getInt('HateCount') + 1, 5))
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    let attacker=  event.source.actual;
    if (!attacker) return;

    let affixes = attacker.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (listTagContainsString(affixes, '憎恨')) {
        event.amount *= 1 + 0.1 * entity.persistentData.getInt('HateCount')
    }
})

// 易怒
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (listTagContainsString(affixes, '易怒')) {
        entity.addEffect(new MobEffectInstance('kubejs:angry', 100, 0))
    }
})

// 回溯
MEJSEvents.entityTick(event => {
    if (event.level.time % 400 !== 0) return;

    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    if (entity.persistentData.getBoolean('backed')) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '回溯')) return;

    let currentHealth = entity.getHealth();
    let maxHealth = entity.getMaxHealth();
    if (currentHealth < maxHealth * 0.75) return;

    entity.persistentData.putFloat('BackHealth', currentHealth)
})
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    let source = event.source;
    if (!source) return;

    if (entity.persistentData.getBoolean('backed')) return;

    if (source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '回溯')) return;

    let bh = entity.persistentData.getFloat('BackHealth')
    if (!bh || bh == 0) return;

    if (entity.getHealth() < entity.getMaxHealth() * 0.4) {
        entity.persistentData.putBoolean('backed', true)
        entity.setHealth(bh)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '回溯')) return;

    if (!entity.persistentData.getBoolean('backed')) return;

    event.amount *= 1.15
})

// 命运之诗，在spawned中还有一部分
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;

    let affixes = attacker.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '命运之诗')) return;

    if (Math.random() < 0.005) {
        let newMaxHealth = entity.getMaxHealth() * 0.99;
        if (isFinite(newMaxHealth)) {
            entity.setMaxHealth(Math.max(newMaxHealth, 1))
        }
    }
})

// 创生
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let attacker = event.source.actual;
    let entity = event.entity;
    if (!attacker) return;

    let count = attacker.persistentData.getInt('createCount')
    if (count >= 2) return;

    let affixes = attacker.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '创生')) return;

    if (Math.random() < 0.1) {
        attacker.persistentData.putInt('createCount', count + 1)

        let nA = entity.level.createEntity(formatEntityType(attacker.type))
        if (!nA) return;

        nA.setPos(entity.pos)
        nA.setMaxHealth(attacker.getMaxHealth() * 0.1)
        
        nA.setHealth(nA.getMaxHealth())

        nA.spawn()
    }
})

// 逃避
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    if (!entity) return;

    if (!entity.isAlive()) return;

    if (entity.persistentData.getBoolean('escaping')) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '逃避')) return;

    entity.persistentData.putBoolean('escaping', true)

    entity.level.server.scheduleInTicks(60, tick => {
        entity.persistentData.putBoolean('escaping', false)
    })
})
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;

    if (entity.persistentData.getBoolean('escaping') || attacker.persistentData.getBoolean('escaping')) {
        event.amount *= 0.99;
    }
})
MEJSEvents.entityTick(event => {
    let level = event.level;
    if (level.time % 20 !== 0) return;

    let entity = event.entity;
    let x = entity.x
    let y = entity.y;
    let z = entity.z;

    if (entity && entity.persistentData.getBoolean('escaping')) {
        level.spawnParticles('minecraft:large_smoke', true, x, y, z, 1.2, 1.2, 1.2, 20, 0.05)
    }
})

// 死之恐惧
EntityEvents.death(event => {
    
})
NativeEvents.onEvent('lowest', false, LivingDamageEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker || !attacker.isAlive()) return;

    if (!entity.persistentData.getString('SDuuid')) return;

    if (entity.level.getEntity(entity.persistentData.getString('SDuuid')) !== attacker) return;

    entity.persistentData.putFloat('SDamount', entity.persistentData.getFloat('SDamount') + event.amount)
})

// 存在感薄弱
NativeEvents.onEvent(LivingAttackEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '存在感薄弱')) return;

    if (Math.random() < 0.3) {
        event.setCanceled(true)
    }
})

// 炎拳
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '炎拳')) return;

    let source = event.source;
    if (source.is(DamageTypes.IN_FIRE) || source.is(DamageTypes.ON_FIRE)) {
        event.amount *= 0.1
    }
})
NativeEvents.onEvent(LivingAttackEvent, event => {
    let source = event.source;
    let attacker = source.actual;
    if (!attacker) return;

    let affixes = attacker.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '炎拳')) return;

    if (source.is(DamageTypes.IN_FIRE) || source.is(DamageTypes.ON_FIRE)) return;

    let fireSource = attacker.damageSources().source(DamageTypes.IN_FIRE, attacker);
    event.entity.attack(fireSource, event.amount)

    event.setCanceled(true)
})

//蚀影在蚀影球部分

// 痛苦
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;
    let attacker = event.source.actual;
    if (!attacker) return;

    let affixes = attacker.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '痛苦')) return;

    let effects = entity.getActiveEffects();
    if (!effects) return;

    let painLvl = -1;

    effects.forEach(effect => {
        if (!effect || effect.getEffect().descriptionId !== 'effect.kubejs.pain') return;

        painLvl = effect.getAmplifier()
    })

    if (painLvl >= 5) {
        entity.removeEffect('kubejs:pain')
        entity.addEffect(new MobEffectInstance('cataclysm:abyssal_burn', 50, 2))
        entity.addEffect(new MobEffectInstance('cataclysm:curse_of_desert', 30, 0))
    }

    entity.addEffect(new MobEffectInstance('kubejs:pain', 40, Math.min(painLvl + 1, 5)))
})

// 气恼
NativeEvents.onEvent(LivingHurtEvent, event =>{
    let entity = event.entity;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (!listTagContainsString(affixes, '气恼')) return;

    entity.persistentData.putInt('AngryCount', entity.persistentData.getInt('AngryCount') + 1)

    if (entity.persistentData.getInt('AngryCount') >= 50) {
        let fixedHealth = entity.getHealth();
        if (isFinite(fixedHealth)) {
            entity.setMaxHealth(Math.max(fixedHealth, 1))
        }

        entity.persistentData.putInt('AngryCount', 0)
    }
})
NativeEvents.onEvent(LivingHurtEvent, event => {
    let attacker = event.source.actual;
    if (!attacker) return;

    event.amount += attacker.persistentData.getInt('AngryCount')
})

// 极速
NativeEvents.onEvent(LivingAttackEvent, event => {
    
})

// 战意
NativeEvents.onEvent(LivingDamageEvent, event => {
    let attacker = event.source.actual;
    if (!attacker) return;

    let effects = attacker.getActiveEffects();
    let negaCount = 0;
    if (!effects) return;

    effects.forEach(effect => {
        if (!effect || !global.isHarmfulEffect(effect)) return;

        negaCount ++;
    })

    let healthRatio = attacker.getHealth() / attacker.getMaxHealth();
    if (!isFinite(healthRatio) || healthRatio <= 0) return;

    event.amount += negaCount / healthRatio
})

// 乐善好施
EntityEvents.drops(event => {
    let entity = event.entity;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes) return;

    if (listTagContainsString(affixes, '乐善好施')) {
        if (!event.drops) return;

        let drops = event.drops.toArray()

        drops.forEach(drop => {
            event.addDrop(drop.getItem())
        })
    }
})

// 催泪余烬
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes || !listTagContainsString(affixes, '催泪余烬')) return;

    let attacker = event.source.actual;
    if (!attacker || !attacker.isLiving()) return;

    let now = entity.level.time;
    let last = entity.persistentData.getLong('tearEmberCooldown');
    if (last > 0 && now - last < 160) return;
    if (Math.random() >= 0.2) return;

    entity.persistentData.putLong('tearEmberCooldown', now);
    attacker.addEffect(new MobEffectInstance('minecraft:blindness', 60, 0));
    attacker.addEffect(new MobEffectInstance('minecraft:weakness', 40, 0));
})

// 防毒面具
MEJSEvents.entityTick(event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;
    if (event.level.time % 20 !== 0) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes || !listTagContainsString(affixes, '防毒面具')) return;

    let toRemove = [];
    entity.getActiveEffects().forEach(effect => {
        let id = effect.getEffect().getDescriptionId();
        if (id === 'effect.minecraft.poison' || id === 'effect.minecraft.blindness' || id === 'effect.minecraft.nausea') {
            toRemove.push(effect.getEffect());
        }
    });
    toRemove.forEach(effect => entity.removeEffect(effect));

    if (entity.getAirSupply() < entity.getMaxAirSupply()) {
        entity.setAirSupply(entity.getMaxAirSupply());
    }
})

// 虚无
NativeEvents.onEvent(LivingDamageEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isLiving()) return;

    let affixes = entity.persistentData.getList('affixes', 8)
    if (!affixes || !listTagContainsString(affixes, '虚无')) return;

    if (entity.getHealth() - event.amount > 0) return;

    let now = entity.level.time;
    let last = entity.persistentData.getLong('voidCooldown');
    if (last > 0 && now - last < 6000) return;
    if (Math.random() >= 0.5) return;

    entity.persistentData.putLong('voidCooldown', now);
    event.amount = Math.max(0, entity.getHealth() - 1);

    let toRemove = [];
    entity.getActiveEffects().forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            toRemove.push(effect.getEffect());
        }
    });
    toRemove.forEach(effect => entity.removeEffect(effect));
})
