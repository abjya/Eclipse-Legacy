// 影中追思：用巫术碎片启动的影蚀叩问仪式
const REM_TRAITS = {
    'kubejs:lore_research_notes': 'hope',
    'kubejs:lore_wall_log': 'grief',
    'kubejs:lore_heretic_notes': 'wrath',
    'kubejs:lore_soldier_letter': 'longing',
    'kubejs:lore_blacksmith_letter': 'wrath',
    'kubejs:lore_last_chant': 'hope',
    'kubejs:lore_medic_log': 'grief',
    'kubejs:lore_secret_letter': 'wrath',
    'kubejs:lore_deserter_note': 'grief',
    'kubejs:lore_last_chant_two': 'hope',
    'kubejs:lore_fastfood_menu': 'hope',
    'kubejs:lore_engineer_notes': 'grief',
    'kubejs:lore_noble_love_letter': 'longing',
    'kubejs:lore_captain_log': 'wrath',
    'kubejs:lore_bloody_message': 'longing',
    'kubejs:lore_tom_doodle': 'hope',
    'kubejs:lore_crumpled_paper': 'wrath'
}

const REM_TRAIT_NAMES = {
    'grief': '悲恸',
    'wrath': '愤怒',
    'longing': '眷恋',
    'hope': '希望'
}

BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    let player = event.player
    if (player.persistentData.getBoolean('waitingEclipse')) return
    if (player.persistentData.getInt('remStage') === 1) return
    let hand = player.getMainHandItem()
    if (!hand || hand.id !== 'kubejs:wizard_fragment' || hand.count < 7) return
    let be = event.block.getEntity()
    if (!be) return
    let contribution = be.persistentData.getInt('contributionValue')
    if (contribution < 20) {
        player.tell('§c锚点贡献似乎不足......')
        return
    }
    be.persistentData.putInt('contributionValue', contribution - 20)
    hand.shrink(7)
    player.persistentData.putInt('remStage', 1)
    player.persistentData.putInt('remX', event.block.x)
    player.persistentData.putInt('remY', event.block.y)
    player.persistentData.putInt('remZ', event.block.z)
    player.persistentData.putLong('remWarnAt', 0)
    player.tell('§d巫术碎片沉入锚点，影中追思的仪式开始了。')
    player.tell('§7向仪式圈投入两件承载不同情绪特质的物品。')
    event.level.sendParticles(ParticleTypes.ENCHANT, event.block.x + 0.5, event.block.y + 1.2, event.block.z + 0.5, 40, 1.5, 1.0, 1.5, 0.5)
    event.level.playSound(null, event.block.x, event.block.y, event.block.z, 'minecraft:block.enchantment_table.use', 'ambient', 1.0, 1.2)
})

PlayerEvents.tick(event => {
    let player = event.player
    if (!player.isAlive()) return
    if (event.level.time % 10 !== 0) return
    if (player.persistentData.getInt('remStage') !== 1) return

    let cx = player.persistentData.getInt('remX') + 0.5
    let cy = player.persistentData.getInt('remY') + 1
    let cz = player.persistentData.getInt('remZ') + 0.5
    let aabb = player.boundingBox.inflate(6)
    let offers = []
    event.level.getEntitiesWithin(aabb).forEach(entity => {
        let stack = entity.item
        if (!stack) return
        let trait = REM_TRAITS[stack.id]
        if (trait) offers.push({ entity: entity, trait: trait })
    })
    if (offers.length < 2) return

    let first = null
    let second = null
    for (let i = 0; i < offers.length && !second; i++) {
        for (let j = i + 1; j < offers.length; j++) {
            if (offers[i].trait !== offers[j].trait) {
                first = offers[i]
                second = offers[j]
                break
            }
        }
    }
    if (!first) {
        if (event.level.time - player.persistentData.getLong('remWarnAt') > 60) {
            player.tell('§7两件物品的情绪特质需要不同，才能交织成追思。')
            player.persistentData.putLong('remWarnAt', event.level.time)
        }
        return
    }

    first.entity.discard()
    second.entity.discard()
    let traits = [first.trait, second.trait]
    traits.sort()
    let made = Item.of('eclipse_legacy:remembrance', { traits: traits })
    let drop = event.level.createEntity('minecraft:item')
    drop.setItem(made)
    drop.setPos(cx, cy, cz)
    drop.spawn()

    player.persistentData.putInt('remStage', 0)
    player.tell(`§d追思凝成：${REM_TRAIT_NAMES[traits[0]]}与${REM_TRAIT_NAMES[traits[1]]}`)
    event.level.sendParticles(ParticleTypes.REVERSE_PORTAL, cx, cy + 1, cz, 80, 1.5, 1.5, 1.5, 0.1)
    event.level.sendParticles(ParticleTypes.END_ROD, cx, cy + 1.5, cz, 40, 2.0, 1.0, 2.0, 0.05)
    event.level.playSound(null, cx, cy, cz, 'minecraft:entity.wither.spawn', 'hostile', 1.0, 1.2)
})
