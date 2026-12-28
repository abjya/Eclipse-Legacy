// 铁砧部分
NativeEvents.onEvent(AnvilUpdateEvent, event => {
    let left = event.left
    let right = event.right
    if (left.id !== 'tacz:modern_kinetic_gun') return
    if (right.id !== 'kubejs:magic_carrier') return

    let rnbt = right.nbt
    if (!rnbt) return;

    let wc = rnbt.getString('wComponent')
    if (!wc) return

    let output = left.copy()
    output.nbt.merge({ wComponent: wc })

    if (wc == '狂风吹拂') {
        output.nbt.merge({ GunFireMode: 'AUTO' })
    }

    event.output = output
    event.cost = 1
    event.materialCost = 1
})
// 各种巫术组件
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'twilightforest:naga_scale',
            'kubejs:eclipse_fragment'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '蚀痕刻印')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'kubejs:eclipse_blight_olfactory_glands',
            'kubejs:eclipse_fragment'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '苦痛反哺')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'terramity:guardian_grimoire',
            'cataclysm:ignitium_ingot'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '咒印扩散')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'cataclysm:the_baby_leviathan_bucket',
            'twilightfinalexpansion:solidified_rune'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '暗蚀献祭')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'cataclysm:ignitium_ingot',
            'kubejs:eclipse_fragment'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '血饮枪膛')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'cataclysm:ignitium_ingot',
            'kubejs:eclipse_fragment'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '殒命回响')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'alexscaves:tectonic_shard',
            'cataclysm:tidal_claws'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '战意汲取')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'celestial_artifacts:life_etching',
            'kubejs:revelation_core'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '深渊的呼唤......')
        return result
    })
})
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:magic_carrier'),
        [
            'kubejs:magic_carrier',
            'twilightfinalexpansion:moon_block',
            'twilightfinalexpansion:fiery_air'
        ]
    ).modifyResult((grid, output) => {
        let result = output.copy()
        result.getOrCreateTag().putString('wComponent', '狂风吹拂')
        return result
    })
})