// 侵蚀之种：把获得的有害效果转换为同名同图标的 _harmless 版本
const HarmlessEffectAddedEvent = Java.loadClass('net.minecraftforge.event.entity.living.MobEffectEvent$Added')
const HarmlessMobEffectCategory = Java.loadClass('net.minecraft.world.effect.MobEffectCategory')

NativeEvents.onEvent(HarmlessEffectAddedEvent, event => {
    let entity = event.entity
    if (!entity || !entity.isPlayer()) return

    let player = entity
    if (!curiosHelper.findFirstCurio(player, 'kubejs:erosion_seed').isPresent()) return

    let instance = event.getEffectInstance()
    if (!instance) return

    let effect = instance.getEffect()
    let id = String(BuiltInRegistries.MOB_EFFECT.getKey(effect))
    if (id.endsWith('_harmless')) return
    if (effect.getCategory() !== HarmlessMobEffectCategory.HARMFUL) return

    let harmless = BuiltInRegistries.MOB_EFFECT.get(new ResourceLocation(id + '_harmless'))
    if (!harmless) return

    let duration = instance.getDuration()
    let amplifier = instance.getAmplifier()
    let ambient = instance.isAmbient()

    player.addEffect(new MobEffectInstance(harmless, duration, amplifier, ambient, false, true))

    // MobEffectEvent.Added fires before Forge writes the new effect into the
    // active effects map, so removing it inside this event is a no-op.
    // Convert the effect, then strip the original on the next tick.
    let harmfulId = id
    let server = player.server
    if (!server) return
    server.scheduleInTicks(1, () => {
        if (!player.isAlive()) return
        if (player.hasEffect(harmfulId)) {
            player.removeEffect(harmfulId)
        }
    })
})
