// 影中追思：组合侵蚀值与 BOSS 关键词扩展效果
const REMEMBRANCE_PAIR_INFO = {
    'grief+wrath': { name: '余烬', value: 0.12 },
    'grief+longing': { name: '守夜', value: -0.06 },
    'grief+hope': { name: '残灯', value: 0.03 },
    'longing+wrath': { name: '逆鳞', value: 0.08 },
    'hope+wrath': { name: '薪火', value: -0.04 },
    'hope+longing': { name: '归途', value: -0.10 }
}

const REM_CLIENT_BOSS_DATA = {
    '蛇环': { target: ['minecraft:poison', '中毒'], self: ['minecraft:speed', '速度'], burn: 0, tier: 1 },
    '诡识': { target: ['minecraft:glowing', '发光'], self: ['minecraft:speed', '速度'], burn: 0, tier: 1 },
    '劫火': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:strength', '力量'], burn: 3, tier: 1 },
    '终垒': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 1 },
    '熔铸': { target: ['minecraft:mining_fatigue', '挖掘疲劳'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 1 },
    '不熄': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:strength', '力量'], burn: 0, tier: 2 },
    '镀金': { target: ['minecraft:glowing', '发光'], self: ['minecraft:speed', '速度'], burn: 0, tier: 2 },
    '嗅猎': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:strength', '力量'], burn: 0, tier: 2 },
    '旧判': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:regeneration', '生命恢复'], burn: 0, tier: 2 },
    '秘仪': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:absorption', '伤害吸收'], burn: 0, tier: 2 },
    '惑咒': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:speed', '速度'], burn: 0, tier: 2 },
    '终巫': { target: ['minecraft:wither', '凋零'], self: ['minecraft:strength', '力量'], burn: 0, tier: 2 },
    '冥焰': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:fire_resistance', '火焰抗性'], burn: 3, tier: 2 },
    '虚寂': { target: ['minecraft:wither', '凋零'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 2 },
    '凋零': { target: ['minecraft:wither', '凋零'], self: ['minecraft:regeneration', '生命恢复'], burn: 0, tier: 2 },
    '先驱': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:regeneration', '生命恢复'], burn: 0, tier: 2 },
    '渊窥': { target: ['minecraft:wither', '凋零'], self: ['minecraft:regeneration', '生命恢复'], burn: 0, tier: 2 },
    '骨契': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:absorption', '伤害吸收'], burn: 0, tier: 2 },
    '磁核': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 2 },
    '窥心': { target: ['minecraft:blindness', '失明'], self: ['minecraft:night_vision', '夜视'], burn: 0, tier: 2 },
    '弃音': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:speed', '速度'], burn: 0, tier: 2 },
    '糖咒': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:regeneration', '生命恢复'], burn: 0, tier: 2 },
    '暝煌': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:fire_resistance', '火焰抗性'], burn: 3, tier: 2 },
    '霜冠': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 2 },
    '暮痕': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:absorption', '伤害吸收'], burn: 2, tier: 2 },
    '纯力': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:strength', '力量'], burn: 0, tier: 3 },
    '天启': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:speed', '速度'], burn: 0, tier: 3 },
    '破时': { target: ['minecraft:weakness', '虚弱'], self: ['minecraft:fire_resistance', '火焰抗性'], burn: 3, tier: 3 },
    '风暴': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:speed', '速度'], burn: 0, tier: 3 },
    '寒咒': { target: ['minecraft:slowness', '缓慢'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 3 },
    '九首': { target: ['minecraft:poison', '中毒'], self: ['minecraft:regeneration', '生命恢复'], burn: 0, tier: 3 },
    '蚀日': { target: ['minecraft:wither', '凋零'], self: ['minecraft:resistance', '抗性提升'], burn: 0, tier: 4 }
}

const REM_CLIENT_TIERS = {
    1: { seedPer: 1.0, maxSeed: 5, heartPer: 2.0, maxHeart: 10, defSeedPer: 1.0, defSeedMax: 5, defHeartPer: 1.0, defHeartMax: 8, counter: 2, heal: 4, shield: 8, cd: 25 },
    2: { seedPer: 1.5, maxSeed: 8, heartPer: 2.0, maxHeart: 12, defSeedPer: 1.0, defSeedMax: 6, defHeartPer: 1.0, defHeartMax: 10, counter: 3, heal: 5, shield: 12, cd: 30 },
    3: { seedPer: 2.0, maxSeed: 10, heartPer: 2.5, maxHeart: 15, defSeedPer: 1.0, defSeedMax: 8, defHeartPer: 1.5, defHeartMax: 12, counter: 4, heal: 6, shield: 16, cd: 35 },
    4: { seedPer: 2.0, maxSeed: 10, heartPer: 3.0, maxHeart: 15, defSeedPer: 1.0, defSeedMax: 8, defHeartPer: 1.5, defHeartMax: 12, counter: 5, heal: 8, shield: 20, cd: 40 }
}

function remClientRoute(player) {
    if (!player) return null
    try {
        if (player.isCuriosEquipped('kubejs:erosion_seed')) return 'seed'
        if (player.isCuriosEquipped('kubejs:devouring_heart')) return 'heart'
    } catch (e) {
    }
    try {
        let CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
        let handler = CuriosApi.getCuriosInventory(player).orElse(null)
        if (!handler) return null
        let stacksHandler = handler.getStacksHandler('eclipse_root').orElse(null)
        if (!stacksHandler) return null
        let stacks = stacksHandler.getStacks()
        for (let i = 0; i < stacks.getSlots(); i++) {
            let stack = stacks.getStackInSlot(i)
            if (stack && !stack.isEmpty()) {
                if (stack.id === 'kubejs:erosion_seed') return 'seed'
                if (stack.id === 'kubejs:devouring_heart') return 'heart'
            }
        }
    } catch (e) {
    }
    return null
}

function remClientEffectText(data, pair, route, bossKey) {
    let t = REM_CLIENT_TIERS[data.tier]
    let targetText = data.target[1] + (data.burn > 0 ? '并点燃' + data.burn + '秒' : '')
    let selfText = data.self[1]
    let maxStack = data.tier >= 3 ? 5 : 4
    if (pair === 'grief+wrath') {
        return route === 'seed'
            ? '每有1个负面效果，命中使目标' + targetText + '并提高伤害；每层+' + t.seedPer + '%，最多+' + t.maxSeed + '%'
            : '每损失10%生命，命中使目标' + targetText + '并提高伤害' + t.heartPer + '%，最多+' + t.maxHeart + '%'
    }
    if (pair === 'grief+longing') {
        return route === 'seed'
            ? '每有1个负面效果，受到的伤害降低' + t.defSeedPer + '%，最多' + t.defSeedMax + '%；每20秒获得' + t.shield + '点吸收护盾'
            : '每损失10%生命，受到的伤害降低' + t.defHeartPer + '%，最多' + t.defHeartMax + '%；每20秒获得' + t.shield + '点吸收护盾'
    }
    if (pair === 'grief+hope') {
        return route === 'seed'
            ? '生命低于40%或负面效果达到3个时，获得' + selfText + '并回复' + t.heal + '点生命，冷却' + t.cd + '秒'
            : '生命低于30%时获得' + selfText + '并回复' + (t.heal + 2) + '点生命，冷却' + t.cd + '秒'
    }
    if (pair === 'longing+wrath') {
        return route === 'seed'
            ? '受击时对攻击者造成' + t.counter + '+负面效果数量点伤害并使其' + targetText + '，冷却8秒'
            : '生命低于50%时受击，对攻击者造成' + (t.counter + 2) + '点伤害并使其' + targetText + '，冷却8秒'
    }
    if (pair === 'hope+wrath') {
        return route === 'seed'
            ? '每次给自己施加负面效果获得1层' + bossKey + '，使自身获得' + selfText + '，最多' + maxStack + '层，持续10秒'
            : '生命低于60%时击杀获得1层' + bossKey + '，使自身获得' + selfText + '，最多' + maxStack + '层，持续10秒'
    }
    if (pair === 'hope+longing') {
        return route === 'seed'
            ? '每清除1个负面效果回复2点生命并刷新' + selfText + '，冷却2秒'
            : '生命低于35%时回复' + (t.heal + 2) + '点生命并刷新' + selfText + '，冷却20秒'
    }
    return ''
}

ItemEvents.tooltip(event => {
    event.addAdvanced('eclipse_legacy:remembrance', (item, advanced, text) => {
        let tag = item.nbt
        if (!tag || !tag.contains('traits', 9)) return
        let list = tag.getList('traits', 8)
        if (list.size() < 2) return

        let first = String(list.getString(0))
        let second = String(list.getString(1))
        let pairKey = [first, second].sort().join('+')
        let info = REMEMBRANCE_PAIR_INFO[pairKey]
        if (!info) return

        let sign = info.value > 0 ? '+' : ''
        text.add(Text.of('§7当前已激活的组合'))
        text.add(Text.of('§f-§f' + info.name + '：§5侵蚀指数 §9' + sign + info.value.toFixed(2)))

        if (list.size() >= 3) {
            let bossKey = String(list.getString(2))
            if (bossKey.startsWith('boss:')) bossKey = bossKey.substring(5)
            let data = REM_CLIENT_BOSS_DATA[bossKey]
            let route = remClientRoute(Client.player)
            if (data && route) {
                let effect = remClientEffectText(data, pairKey, route, bossKey)
                text.add(Text.of('-§f' + bossKey + '：§9' + effect))
            }
        }

        // 把 Java 物品类的长按提示移到最后，排在组合与扩展效果下面
        for (let i = 0; i < text.size(); i++) {
            if (text.get(i).getString().includes('长按右键虚弱的首领')) {
                let hint = text.remove(i)
                text.add(hint)
                break
            }
        }
    })
})
