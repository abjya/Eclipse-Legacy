// 戈伯矿石与深层戈伯矿石：从下界合金需求改为钻石镐需求
ServerEvents.tags('block', event => {
    const gobberOres = [
        'gobber2:gobber2_ore',
        'gobber2:gobber2_ore_deepslate'
    ]

    gobberOres.forEach(id => {
        event.remove('forge:needs_netherite_tool', id)
        event.add('minecraft:needs_diamond_tool', id)
    })
})
