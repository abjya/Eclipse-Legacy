const REMEMBRANCE_EROSION_UUID = UUID.fromString('00000000-0000-0000-0000-00000000ab57')
const RemembranceAttributeOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const RemembranceAttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')

// 四种情绪特质的六种无序搭配，值为侵蚀指数增量
const REMEMBRANCE_PAIR_EROSION = {
    'grief+wrath': 0.12,
    'grief+longing': -0.06,
    'grief+hope': 0.03,
    'longing+wrath': 0.08,
    'hope+wrath': -0.04,
    'hope+longing': -0.10
}

function getRemembranceErosionDelta(player) {
    let handler = curiosHelper.getCuriosHandler(player).orElse(null)
    if (!handler) return 0

    let stacksHandler = handler.getStacksHandler('remembrance').orElse(null)
    if (!stacksHandler) return 0

    let stacks = stacksHandler.getStacks()
    let delta = 0

    for (let i = 0; i < stacks.getSlots() && i < 3; i++) {
        let stack = stacks.getStackInSlot(i)
        if (!stack || stack.isEmpty() || stack.id !== 'eclipse_legacy:remembrance') continue

        let tag = stack.nbt
        if (!tag || !tag.contains('traits', 9)) continue
        let list = tag.getList('traits', 8)
        if (list.size() < 2) continue

        let first = String(list.getString(0))
        let second = String(list.getString(1))
        let pairKey = [first, second].sort().join('+')
        let pairDelta = REMEMBRANCE_PAIR_EROSION[pairKey]
        if (pairDelta !== undefined) delta += pairDelta

        // 第三特质 traits[2] 的 BOSS 扩展效果以后在这里追加
    }

    return delta
}

function applyRemembranceErosion(player) {
    let attr = player.getAttribute('eclipse_legacy:erosion_index')
    if (!attr) return

    let delta = getRemembranceErosionDelta(player)
    let existing = attr.getModifier(REMEMBRANCE_EROSION_UUID)

    if (existing && Math.abs(existing.getAmount() - delta) < 1e-6) return

    if (existing) attr.removeModifier(REMEMBRANCE_EROSION_UUID)
    if (delta !== 0) {
        attr.addTransientModifier(new RemembranceAttributeModifier(
            REMEMBRANCE_EROSION_UUID,
            'remembrance_erosion',
            delta,
            RemembranceAttributeOperation.ADDITION
        ))
    }
}

PlayerEvents.tick(event => {
    if (event.level.time % 10 !== 0) return
    let player = event.player
    if (!player.isAlive()) return
    applyRemembranceErosion(player)
})
