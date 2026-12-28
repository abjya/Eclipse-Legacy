// 影中追思：6 种情绪组合 × 32 个 BOSS 关键词 × 2 条路线
// 种 = 侵蚀之种（负面效果路线），核 = 吞噬之核（低生命路线）
const RE_BOSS_DATA = {
    '蛇环': { target: ['minecraft:poison', 2, 0], self: ['minecraft:speed', 2, 0], burn: 0, tier: 1 },
    '诡识': { target: ['minecraft:glowing', 3, 0], self: ['minecraft:speed', 2, 0], burn: 0, tier: 1 },
    '劫火': { target: ['minecraft:weakness', 2, 0], self: ['minecraft:strength', 2, 0], burn: 3, tier: 1 },
    '终垒': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:resistance', 2, 0], burn: 0, tier: 1 },
    '熔铸': { target: ['minecraft:mining_fatigue', 2, 0], self: ['minecraft:resistance', 2, 0], burn: 0, tier: 1 },
    '不熄': { target: ['minecraft:weakness', 2, 0], self: ['minecraft:strength', 3, 0], burn: 0, tier: 2 },
    '镀金': { target: ['minecraft:glowing', 2, 0], self: ['minecraft:speed', 3, 0], burn: 0, tier: 2 },
    '嗅猎': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:strength', 2, 0], burn: 0, tier: 2 },
    '旧判': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:regeneration', 2, 0], burn: 0, tier: 2 },
    '秘仪': { target: ['minecraft:weakness', 2, 0], self: ['minecraft:absorption', 3, 0], burn: 0, tier: 2 },
    '惑咒': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:speed', 2, 0], burn: 0, tier: 2 },
    '终巫': { target: ['minecraft:wither', 2, 0], self: ['minecraft:strength', 3, 0], burn: 0, tier: 2 },
    '冥焰': { target: ['minecraft:weakness', 1, 0], self: ['minecraft:fire_resistance', 3, 0], burn: 3, tier: 2 },
    '虚寂': { target: ['minecraft:wither', 2, 0], self: ['minecraft:resistance', 3, 0], burn: 0, tier: 2 },
    '凋零': { target: ['minecraft:wither', 3, 0], self: ['minecraft:regeneration', 2, 0], burn: 0, tier: 2 },
    '先驱': { target: ['minecraft:weakness', 2, 0], self: ['minecraft:regeneration', 2, 0], burn: 0, tier: 2 },
    '渊窥': { target: ['minecraft:wither', 2, 0], self: ['minecraft:regeneration', 3, 0], burn: 0, tier: 2 },
    '骨契': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:absorption', 3, 0], burn: 0, tier: 2 },
    '磁核': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:resistance', 3, 0], burn: 0, tier: 2 },
    '窥心': { target: ['minecraft:blindness', 1, 0], self: ['minecraft:night_vision', 3, 0], burn: 0, tier: 2 },
    '弃音': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:speed', 2, 0], burn: 0, tier: 2 },
    '糖咒': { target: ['minecraft:weakness', 2, 0], self: ['minecraft:regeneration', 2, 0], burn: 0, tier: 2 },
    '暝煌': { target: ['minecraft:weakness', 1, 0], self: ['minecraft:fire_resistance', 3, 0], burn: 3, tier: 2 },
    '霜冠': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:resistance', 2, 0], burn: 0, tier: 2 },
    '暮痕': { target: ['minecraft:weakness', 1, 0], self: ['minecraft:absorption', 2, 0], burn: 2, tier: 2 },
    '纯力': { target: ['minecraft:weakness', 2, 0], self: ['minecraft:strength', 3, 0], burn: 0, tier: 3 },
    '天启': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:speed', 3, 0], burn: 0, tier: 3 },
    '破时': { target: ['minecraft:weakness', 1, 0], self: ['minecraft:fire_resistance', 3, 0], burn: 3, tier: 3 },
    '风暴': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:speed', 3, 0], burn: 0, tier: 3 },
    '寒咒': { target: ['minecraft:slowness', 2, 0], self: ['minecraft:resistance', 3, 0], burn: 0, tier: 3 },
    '九首': { target: ['minecraft:poison', 3, 0], self: ['minecraft:regeneration', 3, 0], burn: 0, tier: 3 },
    '蚀日': { target: ['minecraft:wither', 3, 0], self: ['minecraft:resistance', 4, 0], burn: 0, tier: 4 }
}

const RE_TIERS = {
    1: { seedPer: 1.0, maxSeed: 5, heartPer: 2.0, maxHeart: 10, defSeedPer: 1.0, defSeedMax: 5, defHeartPer: 1.0, defHeartMax: 8, counter: 2, heal: 4, shield: 8, cd: 25 },
    2: { seedPer: 1.5, maxSeed: 8, heartPer: 2.0, maxHeart: 12, defSeedPer: 1.0, defSeedMax: 6, defHeartPer: 1.0, defHeartMax: 10, counter: 3, heal: 5, shield: 12, cd: 30 },
    3: { seedPer: 2.0, maxSeed: 10, heartPer: 2.5, maxHeart: 15, defSeedPer: 1.0, defSeedMax: 8, defHeartPer: 1.5, defHeartMax: 12, counter: 4, heal: 6, shield: 16, cd: 35 },
    4: { seedPer: 2.0, maxSeed: 10, heartPer: 3.0, maxHeart: 15, defSeedPer: 1.0, defSeedMax: 8, defHeartPer: 1.5, defHeartMax: 12, counter: 5, heal: 8, shield: 20, cd: 40 }
}

const RE_COOLDOWNS = {}
const RE_STACKS = {}
const RE_LAST_NEG = {}
let RE_PROCESSING = false

function reRoute(player) {
    if (!player) return null
    if (curiosHelper.findFirstCurio(player, 'kubejs:erosion_seed').isPresent()) return 'seed'
    if (curiosHelper.findFirstCurio(player, 'kubejs:devouring_heart').isPresent()) return 'heart'
    return null
}

function reActive(player) {
    let out = []
    let handler = curiosHelper.getCuriosHandler(player).orElse(null)
    if (!handler) return out
    let stackHandler = handler.getStacksHandler('remembrance').orElse(null)
    if (!stackHandler) return out
    let stacks = stackHandler.getStacks()
    let route = reRoute(player)
    for (let i = 0; i < stacks.getSlots() && i < 3; i++) {
        let stack = stacks.getStackInSlot(i)
        if (!stack || stack.isEmpty() || stack.id !== 'eclipse_legacy:remembrance') continue
        let tag = stack.nbt
        if (!tag || !tag.contains('traits', 9)) continue
        let list = tag.getList('traits', 8)
        if (list.size() < 3) continue
        let pair = [String(list.getString(0)), String(list.getString(1))].sort().join('+')
        let bossKey = String(list.getString(2))
        if (bossKey.startsWith('boss:')) bossKey = bossKey.substring(5)
        let data = RE_BOSS_DATA[bossKey]
        if (data) out.push({ pair: pair, key: bossKey, data: data, route: route })
    }
    return out
}

function reNegCount(player) {
    let count = 0
    player.getActiveEffects().forEach(effect => {
        if (!effect) return
        if (global.isHarmfulEffect(effect)) count++
    })
    return count
}

function reMissingPercent(player) {
    let max = player.getMaxHealth()
    if (max <= 0) return 0
    return Math.max(0, Math.min(100, (1 - player.getHealth() / max) * 100))
}

function reCooldown(player, key, ticks) {
    let id = player.uuid.toString() + '|' + key
    let now = player.level.time
    if (RE_COOLDOWNS[id] && now < RE_COOLDOWNS[id]) return false
    RE_COOLDOWNS[id] = now + ticks
    return true
}

function reApplyTarget(target, data) {
    if (!target || !target.isLiving() || !data) return
    let effect = data.target
    target.addEffect(new MobEffectInstance(effect[0], effect[1] * 20, effect[2]))
    if (data.burn > 0) target.setSecondsOnFire(data.burn)
}

function reApplySelf(player, data, stackCount) {
    if (!player || !data) return
    let effect = data.self
    let extra = Math.min(Math.max(0, (stackCount || 1) - 1), 2)
    player.addEffect(new MobEffectInstance(effect[0], effect[1] * 20, effect[2] + extra))
}

function reApplyAbsorption(player, amount) {
    if (amount <= 0) return
    let amp = Math.max(0, Math.ceil(amount / 4) - 1)
    player.addEffect(new MobEffectInstance('minecraft:absorption', 400, amp))
}

function reIncrementStack(player, key, max) {
    let id = player.uuid.toString() + '|' + key
    let now = player.level.time
    let current = RE_STACKS[id]
    if (!current || now > current.expire) current = { count: 0, expire: 0 }
    current.count = Math.min(max, current.count + 1)
    current.expire = now + 200
    RE_STACKS[id] = current
    return current.count
}

// 攻击命中：余烬增伤并施加关键词效果
NativeEvents.onEvent(LivingHurtEvent, event => {
    if (RE_PROCESSING) return
    let victim = event.entity
    let attacker = event.source.actual

    if (victim && victim.isPlayer()) {
        let player = victim
        let active = reActive(player)
        let route = reRoute(player)
        if (route && active.length) {
            let neg = reNegCount(player)
            let missing = reMissingPercent(player)

            // 守夜：受伤减免
            let totalReduction = 0
            for (let entry of active) {
                if (entry.pair !== '守夜' || entry.route !== route) continue
                let t = RE_TIERS[entry.data.tier]
                if (entry.route === 'seed') totalReduction += Math.min(t.defSeedMax, neg * t.defSeedPer)
                else totalReduction += Math.min(t.defHeartMax, missing / 10 * t.defHeartPer)
            }
            if (totalReduction > 0) event.amount *= Math.max(0.2, 1 - totalReduction / 100)

            // 逆鳞：受击反击
            if (attacker && attacker.isLiving() && !attacker.isPlayer()) {
                for (let entry of active) {
                    if (entry.pair !== '逆鳞' || entry.route !== route) continue
                    let t = RE_TIERS[entry.data.tier]
                    if (entry.route === 'seed' && reCooldown(player, '逆鳞|seed|' + entry.key, 160)) {
                        RE_PROCESSING = true
                        try {
                            reApplyTarget(attacker, entry.data)
                            attacker.attack(player.damageSources().source(DamageTypes.GENERIC, player), t.counter + neg)
                        } finally {
                            RE_PROCESSING = false
                        }
                    } else if (entry.route === 'heart' && missing >= 50 && reCooldown(player, '逆鳞|heart|' + entry.key, 160)) {
                        RE_PROCESSING = true
                        try {
                            reApplyTarget(attacker, entry.data)
                            attacker.attack(player.damageSources().source(DamageTypes.GENERIC, player), t.counter + 2)
                        } finally {
                            RE_PROCESSING = false
                        }
                    }
                }
            }
        }
    }

    if (attacker && attacker.isPlayer() && victim && victim.isLiving()) {
        let player = attacker
        let active = reActive(player)
        if (active.length) {
            let neg = reNegCount(player)
            let missing = reMissingPercent(player)
            let totalBonus = 0
            for (let entry of active) {
                if (entry.pair !== '余烬') continue
                let t = RE_TIERS[entry.data.tier]
                if (entry.route === 'seed' && neg > 0) {
                    totalBonus += Math.min(t.maxSeed, neg * t.seedPer)
                    reApplyTarget(victim, entry.data)
                } else if (entry.route === 'heart') {
                    totalBonus += Math.min(t.maxHeart, missing / 10 * t.heartPer)
                    reApplyTarget(victim, entry.data)
                }
            }
            if (totalBonus > 0) event.amount *= 1 + totalBonus / 100
        }
    }
})

// 每秒检查：守夜护盾、残灯低血、薪火自施负面叠层、归途恢复
PlayerEvents.tick(event => {
    let player = event.player
    if (event.level.time % 10 !== 0 || !player.isAlive()) return
    let neg = reNegCount(player)
    let prev = RE_LAST_NEG[player.uuid.toString()]
    if (prev === undefined) prev = neg
    let route = reRoute(player)
    let active = reActive(player)

    if (route && active.length) {
        let missing = reMissingPercent(player)
        let health = player.getHealth()
        let maxHealth = player.getMaxHealth()

        for (let entry of active) {
            if (entry.route !== route) continue
            let t = RE_TIERS[entry.data.tier]

            if (entry.pair === '守夜' && reCooldown(player, '守夜|' + route + '|' + entry.key, 400)) {
                reApplyAbsorption(player, t.shield)
            }

            if (entry.pair === '残灯') {
                let trigger = route === 'seed'
                    ? (health <= maxHealth * 0.4 || neg >= 3)
                    : (health <= maxHealth * 0.3)
                if (trigger && reCooldown(player, '残灯|' + route + '|' + entry.key, t.cd * 20)) {
                    player.heal(route === 'seed' ? t.heal : t.heal + 2)
                    reApplySelf(player, entry.data, 1)
                }
            }

            if (entry.pair === '薪火' && route === 'seed' && neg > prev) {
                let maxStack = entry.data.tier >= 3 ? 5 : 4
                let count = reIncrementStack(player, '薪火|' + entry.pair + '|' + entry.key, maxStack)
                reApplySelf(player, entry.data, count)
            }

            if (entry.pair === '归途' && route === 'seed' && neg < prev) {
                if (reCooldown(player, '归途|seed|' + entry.key, 40)) {
                    player.heal(2)
                    reApplySelf(player, entry.data, 1)
                }
            }

            if (entry.pair === '归途' && route === 'heart' && health <= maxHealth * 0.35) {
                if (reCooldown(player, '归途|heart|' + entry.key, 400)) {
                    player.heal(t.heal + 2)
                    reApplySelf(player, entry.data, 1)
                }
            }
        }
    }

    RE_LAST_NEG[player.uuid.toString()] = neg
})

// 吞噬之核路线下，低生命击杀触发薪火叠层
EntityEvents.death(event => {
    let attacker = event.source.actual
    if (!attacker || !attacker.isPlayer()) return
    let player = attacker
    if (reRoute(player) !== 'heart' || reMissingPercent(player) < 40) return
    for (let entry of reActive(player)) {
        if (entry.pair !== '薪火' || entry.route !== 'heart') continue
        let maxStack = entry.data.tier >= 3 ? 5 : 4
        let count = reIncrementStack(player, '薪火|' + entry.pair + '|' + entry.key, maxStack)
        reApplySelf(player, entry.data, count)
    }
})
