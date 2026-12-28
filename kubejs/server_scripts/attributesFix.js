// 再生力
NativeEvents.onEvent(LivingHealEvent, event => {
    let entity = event.entity;
    if (!entity.getAttribute('celestial_core:regen_rate')) return;
    if (entity.isPlayer()) return;
    const att = entity.getAttribute('celestial_core:regen_rate')
    //console.log('原神值' + event.amount)
    //console.log('属性'+att.getValue())
    const value = att.getValue()
    if (!isFinite(value)) return
    event.amount *= value
    //console.log('xxxxxx' + event.amount)
})
// 受到伤害
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    if (!entity.getAttribute('moonstone:hurt')) return;
    if (entity.isPlayer()) return;
    const att = entity.getAttribute('moonstone:hurt')
    //console.log('原神值' + event.amount)
    //console.log('属性'+att.getValue())
    const value = att.getValue()
    if (!isFinite(value)) return
    event.amount *= value
    //console.log('xxxxxx' + event.amount)
})