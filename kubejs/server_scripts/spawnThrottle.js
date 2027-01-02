// 常规（自然）刷怪限流：只拦截自然刷怪（NATURAL），刷怪蛋、刷怪笼、脚本生成都不受影响
const KJS_MobFinalizeSpawn = Java.loadClass('net.minecraftforge.event.entity.living.MobSpawnEvent$FinalizeSpawn')

const SPAWN_THROTTLE_RADIUS = 48.0   // 统计新刷出的敌对生物周围多大范围
const SPAWN_THROTTLE_CAP = 24        // 范围内敌对生物达到这个数量后，新的自然刷怪全部取消
const SPAWN_THROTTLE_SKIP = 0.5      // 未达到上限时，也有这个比例的自然刷怪被跳过

NativeEvents.onEvent(KJS_MobFinalizeSpawn, event => {
    let entity = event.entity
    if (!entity || !entity.isMonster()) return
    if (String(event.getSpawnType()) !== 'NATURAL') return

    let level = event.level
    let box = entity.getBoundingBox().inflate(SPAWN_THROTTLE_RADIUS)
    let nearby = 0
    level.getEntitiesWithin(box).forEach(e => {
        if (e && e.isMonster()) nearby++
    })
    if (nearby >= SPAWN_THROTTLE_CAP) {
        event.setSpawnCancelled(true)
        return
    }
    if (Math.random() < SPAWN_THROTTLE_SKIP) {
        event.setSpawnCancelled(true)
    }
})
