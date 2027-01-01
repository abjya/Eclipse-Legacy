// 影蚀根源：死亡时保留在 eclipse_root 槽，不随死亡掉落
const DropRulesEvent = Java.loadClass('top.theillusivec4.curios.api.event.DropRulesEvent')
const CurioDropRule = Java.loadClass('top.theillusivec4.curios.api.type.capability.ICurio$DropRule')
const ROOT_DEATH_ITEMS = ['kubejs:erosion_seed', 'kubejs:devouring_heart', 'kubejs:void_ember']

NativeEvents.onEvent(DropRulesEvent, event => {
    event.addOverride(stack => ROOT_DEATH_ITEMS.includes(String(stack.id)), CurioDropRule.ALWAYS_KEEP)
})
