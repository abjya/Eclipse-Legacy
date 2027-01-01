StartupEvents.registry('item', event => {
    event.create('eclipse_core_base')
        .texture('kubejs:item/eclipse_core_base')
        .maxStackSize(1)
        .displayName('基础影蚀核心')
        .rarity('epic')
        .tooltip('§7对旧时代影蚀源头进行解析的产物，不可多得的助力。')
        .tooltip('-§c最大生命值 §7+ §610')
        .tooltip('-§b当受到影蚀怪物的攻击时，减免 §640% §b所受伤害。')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "minecraft:generic.max_health",
                    "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                    10,
                    'addition'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:core')
    event.create('abyss_titan_scabbard')
        .texture('celestial_artifacts:item/curios/back/titan_scabbard')
        .maxStackSize(1)
        .displayName('§b深渊泰坦剑鞘')
        .tooltip('§3当前生命值越低，你的子弹伤害越高，此效果受到§5侵蚀指数§3影响。')
        .tooltip('§7可通过§5影蚀叩问§7制作。')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "minecraft:generic.max_health",
                    "identifier",
                    5,
                    'addition'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:scabbard')
    event.create('eclipse_core_fate_1')
        .texture('kubejs:item/eclipse_core_base')
        .maxStackSize(1)
        .displayName('编织影蚀核心')
        .rarity('epic')
        .tooltip('§7对旧时代影蚀源头进行解析的产物，不可多得的助力。')
        .tooltip('-§6通用伤害 §7- §625%')
        .tooltip('-§b获得一层命定之触')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "moonstone:all_attack",
                    "identifier",
                    -0.25,
                    'multiply_base'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:core')
    event.create('eclipse_core_fate_2')
        .texture('kubejs:item/eclipse_core_base')
        .maxStackSize(1)
        .displayName('纵横影蚀核心')
        .rarity('epic')
        .tooltip('§7对旧时代影蚀源头进行解析的产物，不可多得的助力。')
        .tooltip('-§6通用伤害 §7- §625%')
        .tooltip('-§b获得两层命定之触')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "moonstone:all_attack",
                    "identifier",
                    -0.25,
                    'multiply_base'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:core')
    event.create('eclipse_core_fate_3')
        .texture('kubejs:item/eclipse_core_base')
        .maxStackSize(1)
        .displayName('裁定影蚀核心')
        .rarity('epic')
        .tooltip('§7对旧时代影蚀源头进行解析的产物，不可多得的助力。')
        .tooltip('-§6通用伤害 §7- §625%')
        .tooltip('-§b获得三层命定之触')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "moonstone:all_attack",
                    "identifier",
                    -0.25,
                    'multiply_base'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:core')
    event.create('kill')
        .texture('kubejs:item/eclipse_core_base')
        .maxStackSize(1)
        .displayName('“新的力量”')
        .tooltip('§4每次攻击时伤害设置为对方最大生命值的20%，免疫所有伤害。')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:core')
    event.create('erosion_seed')
        .texture('kubejs:item/eclipse_root')
        .maxStackSize(1)
        .displayName('侵蚀之种')
        .tooltip('§7这是你选择的影蚀......因此你无法剥离它。')
        .tooltip('§7鉴于你对它的慷慨接纳，它也会为你提供一些...特殊效果。')
        .tooltip('-§c最大生命值 §7+ §615')
        .tooltip('-§e造成伤害§7降低§670%，降低的倍率受到§5侵蚀指数§7影响，但绝对值越大，倍率越低，可能反转为增伤。')
        .tooltip('-§5任何负面效果均会被它无害化。')
        .tooltip('-&u戴上后，将能获得人心最恐惧之物的力量。')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "minecraft:generic.max_health",
                    "b0c1d2e3-f4a5-4q78-3456-890123456789",
                    15,
                    'addition'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => {
                    let wearer = slotContext.getWearer()
                    return wearer != null && wearer.isPlayer() && wearer.isCreative()
                })
        )
        .tag('curios:eclipse_root')
    event.create('devouring_heart')
        .texture('kubejs:item/eclipse_root')
        .maxStackSize(1)
        .displayName('吞噬之核')
        .tooltip('§7这是你选择的影蚀......因此你无法剥离它。')
        .tooltip('§7鉴于你对它的慷慨接纳，它也会为你提供一些...特殊效果。')
        .tooltip('-§c最大生命值 §7+ §6120')
        .tooltip('-§e造成伤害 §7降低 §630%')
        .tooltip('-§b受到伤害 §7提高 §630%§7，然而，如果本次受到的伤害在因为此效果叠加后，超过了最大生命值的§650%§7则不叠加')
        .tooltip('-§e枪械爆头伤害§7提高等同于当前§6已损失生命值§7的伤害，此效果受到§5侵蚀指数§7影响。')
        .tooltip('-§5你所食用的物品减少§680%§5效用。')
        .tooltip('-§5对于任何伤害都具有等同于已损失生命值百分比的减伤，最大§670%§5。')
        .tooltip('-§5击杀任意生物均有§660%§5概率令你恢复§68%§5的最大生命值，概率受到§5侵蚀指数§5影响，但绝对值越大，概率越低。')
        .tooltip('-&g戴上后，获得触及深渊的权利。')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .addAttribute(
                    "minecraft:generic.max_health",
                    "e7f8a9b0-c1d2-47e5-0123-567890123456",
                    120,
                    'addition'
                )
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => {
                    let wearer = slotContext.getWearer()
                    return wearer != null && wearer.isPlayer() && wearer.isCreative()
                })
        )
        .tag('curios:eclipse_root')
    event.create('void_ember')
        .texture('kubejs:item/eclipse_root')
        .maxStackSize(1)
        .displayName('虚空余烬（此饰品功能正在重置中）')
        .tooltip('§7这是你选择的影蚀......因此你无法剥离它。')
        .tooltip('§7鉴于你对它的慷慨接纳，它也会为你提供一些...特殊效果。')
        .tooltip('-§b受到伤害 §7降低 §640%')
        .tooltip('-§5攻击时，有§620%§5概率攻击失败。')
        .tooltip('-§5生命值低于§630%§5时，有§650%§5概率闪避任何伤害。')
        .tooltip('-§8当你触摸它时，一股无从追溯的寒意席卷了你的全身：')
        .tooltip('-§4每杀死100个怪物，你的§e通用伤害 §7+ §60.1')
        .tooltip('-§4每受到2000次伤害，你的§c最大生命值 §7+ §61')
        .tooltip('-§4每造成10000次伤害，你的§6神化暴击率和神化暴击伤害 §7+ §60.1%')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => {
                    let wearer = slotContext.getWearer()
                    return wearer != null && wearer.isPlayer() && wearer.isCreative()
                })
        )
        .tag('curios:eclipse_root')
    event.create('eclipse_cata')
        .texture('kubejs:item/eclipse_cata')
        .maxStackSize(1)
        .displayName('§5蚀日之灾厄')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:etching')
    event.create('apocalypse_chef_medal')
        .texture('kubejs:item/apocalypse_chef_medal')
        .maxStackSize(1)
        .displayName('§c末世大厨勋章！')
        .tooltip('-§f你的饥饿值变化时，获得§65§f秒的§4黑暗之力V§f。')
        .tooltip('-§f使用任何物品时减少所受到伤害的§699%§f。')
        .tooltip('-§f完成使用任何物品后获得§630§f秒的§6锚点庇护V§f。')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
        )
        .tag('curios:body')
})
