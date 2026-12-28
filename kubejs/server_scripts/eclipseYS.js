const ParticleTypes = Java.loadClass('net.minecraft.core.particles.ParticleTypes')

const RITUALS = {
    flame: {
        initialOffer: 'twilightforest:lich_trophy',
        initialText: '§c风在炽热之中摇曳，空中飘荡着巨大的鬼魂，咯噔作响的骸骨手持着石头打造的武器徘徊，这是？',
        answer: '下界',
        materials: ['minecraft:blaze_powder', 'moonstone:ectoplasmball', 'iceandfire:fire_stew'],
        reward: 'cataclysm:flame_eye'
    },
    monsterous: {
        initialOffer: 'born_in_chaos_v1:scarlet_stained_glass',
        initialText: '§8合金打造的恶兽，以骇人闻名，以其材料奇珍铸就它的可怖。在它被打造出的时代，残骸还仅仅是残骸，这是？',
        answer: '下界合金巨兽',
        materials: ['minecraft:deepslate', 'legendary_monsters:chiseled_ancient_dripstone_shard', 'moonstone:ectoplasmball'],
        reward: 'cataclysm:monstrous_eye'
    },
    ender: {
        initialOffer: 'minecraft:ender_eye',
        initialText: '§0以无法预测的速度行动，在末路之地徘徊的黑色生物是？',
        answer: '末影人',
        materials: ['celestial_artifacts:nebula_cube', 'cataclysm:ignitium_ingot', 'cataclysm:lava_power_cell'],
        reward: 'cataclysm:void_eye'
    },
    moshizhinao: {
        initialOffer: 'terramity:warden_soul',
        initialText: '§9令嘶吼停息，让万物噤声，凡违反者将受其责罚，这是？',
        answer: '监守者',
        materials: ['cataclysm:lava_power_cell', 'cataclysm:gauntlet_of_guard', 'moonstone:nightmare_virus'],
        reward: 'moonstone:nightmare_base_stone_brain'
    },
    erandequanli: {
        initialOffer: 'terramity:prismatic_gauntlet',
        initialText: '§2生于混沌之中，肆虐浅海的地头蛇，众多腐尸鱼的统领，这是？',
        answer: '巨食人鱼',
        materials: ['cataclysm:abyssal_egg', 'moonstone:nightmare_virus', 'minecraft:nether_star'],
        reward: 'moonstone:nightmare_base_start_power'
    },
    lingnianyaojie: {
        initialOffer: 'gobber2:gobber2_ring_nether',
        initialText: '§4于燃烧的竞技场中恒常焚烧，屈居至尊之下，作为唤醒烈焰的媒介，这是？',
        answer: '炽燃遗魂',
        materials: ['hadean_breathe:haderite_ingot', 'terramity:band_of_power', 'moonstone:nightmare_virus'],
        reward: 'moonstone:ring'
    },
    water: {
        initialOffer: 'moonstone:diemug',
        initialText: '§4其名圣杯，存入药水后便可尽情享用，这是？',
        answer: '死亡酒桶',
        materials: ['kubejs:wizard_fragment', 'moonstone:nightmare_virus', 'kubejs:fear_fragment'],
        reward: 'moonstone:nightmarewater'
    },
    luopuo: {
        initialOffer: 'twilightfinalexpansion:solidified_rune',
        initialText: '§4噩梦的结晶是？',
        answer: '噩梦之霍乱',
        materials: ['moonstone:mayhemcrystal', 'moonstone:nightmare_base_reversal_orb', 'moonstone:nightmare_virus'],
        reward: 'moonstone:nightmare_base_redemption_down_and_out'
    },
    shenyuanzhisuo: {
        initialOffer: 'celestial_core:warden_sclerite',
        initialText: '§9与深渊最为契合的果实是？',
        answer: '上古果实',
        materials: ['twilightfinalexpansion:fiery_air', 'moonstone:thefruit', 'celestial_core:warden_sclerite'],
        reward: 'celestial_artifacts:lock_of_abyss'
    },
    shenyuanjianqiao: {
        initialOffer: 'dummmmmmy:target_dummy',
        initialText: '§5你以何物与影蚀相牵扯？',
        answer: '吞噬之核',
        materials: ['celestial_artifacts:titan_scabbard', 'terramity:energized_core', 'celestial_artifacts:twisted_scabbard'],
        reward: 'kubejs:abyss_titan_scabbard'
    },
    beizhouzhedetuteng: {
        initialOffer: 'kubejs:revelation_core',
        initialText: '§3暮色森林的底层，永恒扭动的立方，终于落日之前，这是？',
        answer: '天启魔方',
        materials: ['celestial_artifacts:life_etching', 'moonstone:thefruit', 'celestial_artifacts:end_etching'],
        reward: 'celestial_artifacts:cursed_totem'
    },
    killer: {
        initialOffer: 'cataclysm:remnant_skull',
        initialText: '§3其休憩于炽热的金色地狱，身旁都是纯由骸骨构成的卫士，与其交战时，脑中的声响从未停止，令你几乎无法分辨方向，这是？',
        answer: '远古遗魂',
        materials: ['moonstone:ectoplasmtree', 'moonstone:thefruit', 'gobber2:gobber2_medallion_nether'],
        reward: 'moonstone:killer'
    },
    final: {
        initialOffer: 'kubejs:eclipse_cata_heart',
        initialText: '§5那无尽虚空中，与漆黑存在共舞的巨龙因何强大？漂浮于石柱之上的，是名为何物的晶体？',
        answer: '末地水晶',
        materials: ['kubejs:eclipse_core_fate_2', 'kubejs:revelation_core', 'terramity:shadowflame_stone'],
        reward: 'kubejs:eclipse_cata'
    },
    campfire: {
        initialOffer: 'minecraft:campfire',
        initialText: '§7是什么§l点燃§r§7了人为的第一束光？',
        answer: '火把',
        materials: ['minecraft:charcoal', 'kubejs:eclipse_fragment', 'kubejs:wizard_fragment'],
        reward: 'kubejs:campfire_cook'
    },
    smith: {
        initialOffer: 'minecraft:anvil',
        initialText: '§c何物在地底跳跃，炽热而缓慢地流动？',
        answer: '熔岩',
        materials: ['iceandfire:troll_weapon_hammer', 'kubejs:eclipse_fragment', 'kubejs:wizard_fragment'],
        reward: 'kubejs:anvil_smith'
    },
    bard: {
        initialOffer: 'iceandfire:dragon_flute',
        initialText: '§f由红色的粉末所制，敲击即可发出美妙的声音，这是什么？',
        answer: '音符盒',
        materials: ['minecraft:iron_ingot', 'kubejs:eclipse_fragment', 'kubejs:wizard_fragment'],
        reward: 'kubejs:wandering_bard'
    },
    enda: {
        initialOffer: 'moonstone:nightmare_virus',
        initialText: '§f灾难的源头是什么？',
        answer: '锚点',
        materials: ['kubejs:eclipse_cata_heart', 'celestial_artifacts:life_etching', 'kubejs:eclipse_core_fate_3'],
        reward: 'kubejs:stabilizer_core'
    },
    endb: {
        initialOffer: 'moonstone:thefruit',
        initialText: '§f灾难的源头是什么？',
        answer: '锚点',
        materials: ['kubejs:eclipse_cata_heart', 'celestial_artifacts:life_etching', 'kubejs:eclipse_core_fate_3'],
        reward: 'kubejs:stabilizer_core'
    }
}

PlayerEvents.loggedIn(event => {
    let player = event.player;
    if (!player.persistentData.contains('ysInit')) {
        player.persistentData.putBoolean('ysCD', false)
        player.persistentData.putBoolean('ysInit', true)
    }
})

BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    let player = event.player
    let block = event.block
    if (player.persistentData.getBoolean('ysCD')) return
    if (player.persistentData.getBoolean('waitingEclipse')) return
    if (!player.getMainHandItem() || player.getMainHandItem().id !== 'kubejs:eclipse_fragment') return
    if (player.getMainHandItem().count < 7) return
    let be = block.getEntity()
    if (!be) return
    let contribution = be.persistentData.getInt('contributionValue')
    if (contribution < 20) {
        player.tell('§c锚点贡献似乎不足......')
        return
    }
    be.persistentData.putInt('contributionValue', contribution - 20)
    player.getMainHandItem().shrink(7)

    player.persistentData.putString('ysRitual', '')
    player.persistentData.putBoolean('waitingEclipse', true)
    player.persistentData.putInt('YSID', 1)
    player.persistentData.putInt('YSType', 0)
    player.persistentData.putInt('ysX', block.x)
    player.persistentData.putInt('ysY', block.y)
    player.persistentData.putInt('ysZ', block.z)
    player.tell('§5影蚀的意志已被启动，献上对应的祭品以唤醒它......')
    event.level.sendParticles(ParticleTypes.SOUL_FIRE_FLAME, block.x + 0.5, block.y + 1.2, block.z + 0.5, 40, 1.5, 1.0, 1.5, 0.02)
})

function answerRitual(player, message) {
    if (!player.persistentData.getBoolean('waitingEclipse')) return
    if (player.persistentData.getInt('YSType') !== 1) return
    let id = player.persistentData.getString('ysRitual')
    let ritual = RITUALS[id]
    if (!ritual) return
    if (message.trim() !== ritual.answer) {
        player.tell('§5你的回答没有被认可，十分钟后再来启动仪式。')
        player.persistentData.putBoolean('waitingEclipse', false)
        player.persistentData.putString('ysRitual', '')
        return
    }
    player.tell('§5你的答案得到了认可，现在可以投入其他物品进入仪式圈了。')
    player.persistentData.putInt('YSType', 2)
}

PlayerEvents.chat(event => {
    answerRitual(event.player, event.message.trim())
})

ServerEvents.commandRegistry(event => {
    const { commands: Commands } = event
    const StringArgumentType = Java.loadClass('com.mojang.brigadier.arguments.StringArgumentType')
    event.register(
        Commands.literal('ysanswer')
            .then(Commands.argument('text', StringArgumentType.greedyString())
                .executes(ctx => {
                    let player = ctx.source.player
                    if (player) {
                        answerRitual(player, StringArgumentType.getString(ctx, 'text'))
                    }
                    return 1
                }))
    )
})

PlayerEvents.tick(event => {
    let player = event.player
    if (!player.isAlive()) return
    if (event.level.time % 10 !== 0) return
    if (!player.persistentData.getBoolean('waitingEclipse')) return

    let cx = player.persistentData.getInt('ysX') + 0.5
    let cy = player.persistentData.getInt('ysY') + 1
    let cz = player.persistentData.getInt('ysZ') + 0.5
    let aabb = player.boundingBox.inflate(6)
    let stage = player.persistentData.getInt('YSType')

    if (stage === 0) {
        let matched = ''
        let offerEntity = null
        event.level.getEntitiesWithin(aabb).forEach(entity => {
            if (matched) return
            let stack = entity.item
            if (!stack) return
            for (let rid in RITUALS) {
                if (RITUALS[rid].initialOffer === stack.id) {
                    matched = rid
                    offerEntity = entity
                    return
                }
            }
        })
        if (matched) {
            offerEntity.discard()
            player.persistentData.putString('ysRitual', matched)
            player.persistentData.putInt('YSType', 1)
            let RitualGui = Java.loadClass('com.abjya.eclipse_legacy.ritual.RitualGui')
            RitualGui.open(player, matched, RITUALS[matched].initialText)
            event.level.sendParticles(ParticleTypes.SOUL_FIRE_FLAME, cx, cy + 1, cz, 20, 1.0, 0.8, 1.0, 0.02)
        }
        return
    }

    if (stage !== 2) return

    let id = player.persistentData.getString('ysRitual')
    let ritual = RITUALS[id]
    if (!ritual) return

    let found = []
    event.level.getEntitiesWithin(aabb).forEach(entity => {
        let stack = entity.item
        if (stack && ritual.materials.includes(stack.id)) found.push(stack.id)
    })

    let unique = new Set(found)
    if (unique.size >= ritual.materials.length && ritual.reward === 'kubejs:stabilizer_core'
            && player.persistentData.getBoolean('gotStabilizer')) {
        player.tell('§7仪式没有回应，似乎你已经取走过它了。')
        player.persistentData.putBoolean('waitingEclipse', false)
        player.persistentData.putString('ysRitual', '')
        return
    }
    if (unique.size >= ritual.materials.length) {
        if (ritual.reward === 'kubejs:stabilizer_core') {
            player.persistentData.putBoolean('gotStabilizer', true)
        }
        event.level.getEntitiesWithin(aabb).forEach(entity => {
            let stack = entity.item
            if (stack && ritual.materials.includes(stack.id)) entity.discard()
        })
        let drop = event.level.createEntity('minecraft:item')
        drop.setItem(Item.of(ritual.reward))
        drop.setPos(cx, cy, cz)
        drop.spawn()
        player.tell('§5仪式完成，影蚀的意志已被唤醒。')
        player.persistentData.putBoolean('waitingEclipse', false)
        player.persistentData.putString('ysRitual', '')
        event.level.sendParticles(ParticleTypes.WITCH, cx, cy + 1, cz, 60, 1.5, 1.5, 1.5, 0.1)
    }
})
