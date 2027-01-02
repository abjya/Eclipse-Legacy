// 影中追思：用巫术碎片启动的影蚀叩问仪式
// 触发、贡献扣除、巫术碎片扣除仍留在 KubeJS；仪式本体（等待、凝聚、合成、特效）交给模组的 TestRitualManager
const TestRitualManager = Java.loadClass('com.abjya.eclipse_legacy.testritual.TestRitualManager')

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
    TestRitualManager.beginFromKjs(event.level, event.block.pos, player)
})
