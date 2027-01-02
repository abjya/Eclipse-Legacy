// 事件系统
// 应该是第四次重构了
let eventList = ['bloodMoon', 'blightMist', 'ghoulTide', 'pastEcho']
let bmMobIds = ['kubejs:blight_zombie', 'kubejs:blight_silverfish']
let bmMobTypes = ['entity.kubejs.blight_zombie', 'entity.kubejs.blight_silverfish']

// 类似tr在玩家进入世界时声明事件
PlayerEvents.loggedIn(event => {
    let server = event.server
    if (!server) return;

    let cE = server.persistentData.getString('currentEvent')//正在进行的事件名，而且必定在eventList里
    let spD = server.persistentData
    let condition = spD.getString('eventCondition')//事件触发状态，分为normal、process两种

    let player = event.player;
    player.tell('§e欢迎，' + player.getName().getString())
    
    if (condition == 'process') {
        if (cE == 'bloodMoon') {
            player.tell('§4当前世界中正在发生血潮！')
        } else if (cE == 'blightMist') {
            player.tell('§8当前世界中正在发生蚀雾！')
        } else if (cE == 'ghoulTide') {
            player.tell('§1当前世界中正在发生尸鬼潮！')
        } else if (cE == 'pastEcho') {
            player.tell('§e此世界的光芒格外耀眼！')
        }
    } else {
        player.tell('§7当前世界中一片安宁。')
    }
})
// 某个坐标是不是空气
function isAirAt(level, x, y, z) {
    let id = String(level.getBlock(x, y, z).id)
    return id == 'minecraft:air' || id == 'minecraft:cave_air' || id == 'minecraft:void_air'
}

// 在 (x, z) 这一列从 startY 往下找能站人的位置：脚和头都是空气，脚下不是空气
function findStandY(level, x, z, startY, depth) {
    for (let dy = 0; dy < depth; dy++) {
        let y = startY - dy
        if (isAirAt(level, x, y, z) && isAirAt(level, x, y + 1, z) && !isAirAt(level, x, y - 1, z)) {
            return y
        }
    }
    return null
}

// 随机生成时安全位置查找（原来只检查一格空气，会落在墙里或半空）
// 坏了，player还真不一定是player
function findSafePosition(player) {
    let level = player.level
    for (let i = 0; i < 100; i++) {
        let x = Math.floor(player.x + (Math.random() - 0.5) * 2 * getRandomArbitrary(20, 50))
        let z = Math.floor(player.z + (Math.random() - 0.5) * 2 * getRandomArbitrary(20, 50))
        let y = findStandY(level, x, z, Math.floor(player.y) + 5, 16)
        if (y !== null) {
            return {x: x + 0.5, y: y, z: z + 0.5}
        }
    }
    return {x: player.x, y: player.y + 2, z: player.z}
}

ServerEvents.loaded(event => {
    let server = event.server;
    if (server.persistentData.getString('eventCondition')) return;

    server.persistentData.putString('eventCondition', 'normal')
})

// main tick 
LevelEvents.tick(event => {
    let level = event.level;level
    let server = event.server;
    if (!server) return;
    if (level.dimension !== 'minecraft:overworld') return;

    let cE = server.persistentData.getString('currentEvent')//正在进行的事件名，而且必定在eventList里
    let spD = server.persistentData
    let condition = spD.getString('eventCondition')//事件触发状态，分为normal、process两种
    if (spD.getBoolean('StopAll')) return;

    if (condition == 'normal') {
        if (level.time % (20*60*20) !== 0) return

        if (Math.random() < 0.25) {
        let triggered = false

        for (let i of eventList) {
            if (Math.random() < 0.2) {
                let success = false

                if (i == 'bloodMoon') {
                    try {
                        let players = level.getPlayers()
                        if (players.size() === 0) {
                            level.tell('§7血潮因无人在场而消散...')
                            break
                        }

                        let player = players.get(Math.floor(Math.random() * players.size()))

                        let bs = level.createEntity('kubejs:blight_sovereign')
                        let {x, y, z} = findSafePosition(player)
                        bs.setPos(x, y, z)
                        bs.setNoGravity(true)
                        bs.spawn()

                        spD.putFloat('bsx', x)
                        spD.putFloat('bsy', y)
                        spD.putFloat('bsz', z)
                        spD.putString('bmUUID', bs.getUuid().toString())
                        spD.putLong('eventEndTime', level.time + 20 * 60 * 16)

                        level.tell('§4血色渐浓......')
                        level.tell('§4在（' + Math.floor(x) + ', ' + Math.floor(y) + ', ' + Math.floor(z) + '）处发生了血潮！')

                        success = true
                    } catch (e) {
                        console.error('不好孩子们牢血因为这个原因坠机了： ' + e)
                    }
                } else if (i == 'blightMist') {
                    try {
                        level.tell('§8大雾弥漫......')
                        level.tell('§8正在发生蚀雾！')
                        spD.putLong('eventEndTime', level.time + 16*60*20)
                        success = true
                    } catch (e) {
                        console.error('不好孩子们牢雾因为这个原因坠机了：' + e)
                    }
                } else if (i == 'ghoulTide') {
                    try {
                        level.tell('§1腐臭味充斥在空气中......')
                        level.tell('§1正在发生尸鬼潮！')
                        spD.putLong('eventEndTime', level.time + 16*60*20)
                        success = true
                    } catch (e) {
                        console.error('不好孩子们牢尸（？）因为这个原因坠机了：' + e)
                    }
                } else if (i == 'pastEcho') {
                    try {
                        level.tell('§e远方的遗迹开始呼吸...')
                        spD.putLong('eventEndTime', level.time + 16*60*20)
                        success = true
                    } catch (e) {
                        console.error('不好孩子们神秘福利因为这个原因坠机了：' + e)
                    }
                }

                if (success) {
                    spD.putString('eventCondition', 'process')
                    spD.putString('currentEvent', i)
                    triggered = true
                } else {
                    level.tell('§7世界的扰动被概率所平息......')
                }

                break
            }
        }

        if (!triggered && Math.random() >= 0.25) {
            console.log('被演了bro')
        }
    }
    } else if (condition == 'process') {
        let endTime = spD.getLong('eventEndTime')
        if (endTime > 0 && level.time >= endTime) {
            if (cE == 'bloodMoon') {
                let bmUUID = spD.getString('bmUUID')
                if (bmUUID) {
                    let bs = level.getEntity(bmUUID)
                    if (bs) bs.discard()
                }
                level.tell('§5血潮自行退去了...')
            } else if (cE == 'blightMist') {
                level.tell('§8雾气散开了...')
            } else if (cE == 'ghoulTide') {
                level.tell('§1客人们回到了地下...')
            } else if (cE == 'pastEcho') {
                level.tell('§e光辉褪去...')
            }
            spD.putString('currentEvent', '')
            spD.putString('eventCondition', 'normal')
            spD.putLong('eventEndTime', 0)
            return
        }
        // 如果已经在进行的话再判断一下事件名称
        if (cE == 'bloodMoon') {
            if (level.time % 100 !== 0) return;

            if (spD.getString('bmUUID')) {
                let bs = level.getEntity(spD.getString('bmUUID'));
                if (!bs) {
                    console.log('孩子们我被触发了')
                    server.persistentData.putString('eventCondition', 'normal')
                    server.persistentData.putString('currentEvent', '')
                    server.persistentData.putString('bmUUID', '')
                    server.persistentData.putFloat('bsx', 0)
                    server.persistentData.putFloat('bsy', 0)
                    server.persistentData.putFloat('bsz', 0)

                    return;
                }
                
                let entities = level.getEntitiesWithin(bs.getBoundingBox().inflate(64));

                // 血潮期间限制影蚀生物总量，避免大量 Geo 生物造成卡顿
                let blightCap = 8;
                let spawnBatch = 2;
                let blightCount = 0;

                entities.forEach(entity => {
                    if (entity && entity.isMonster()) {
                        blightCount ++;
                    }
                })

                let need = blightCap - blightCount;
                if (need > 0) {
                    let toSpawn = Math.min(spawnBatch, need);
                    for (let i = 0; i < toSpawn; i++) {
                        let entity = level.createEntity('kubejs:blight_zombie')
                        
                        if (Math.random() < 0.5) {
                            entity = level.createEntity('kubejs:blight_silverfish')
                        }

                        let {x, y, z} = findSafePosition(bs)

                        entity.setPos(x, y, z)
                        entity.spawn()//写到这里有点力竭了
                    }
                }
            }
        } else if (cE == 'blightMist') {
            let players = level.getPlayers();
            players.forEach(player => {
                player.addEffect(new MobEffectInstance('minecraft:night_vision', 30, 0))
                let harmless = global.isEquippedSeed(player);
                let eclipseId = harmless ? 'kubejs:eclipse_harmless' : 'kubejs:eclipse';
                let eclipseEffect = BuiltInRegistries.MOB_EFFECT.get(new ResourceLocation(eclipseId));
                player.addEffect(new MobEffectInstance(eclipseEffect, 5, 4, false, !harmless, true))
                player.addEffect(new MobEffectInstance('minecraft:weakness', 5, 2))
            })
        } else if (cE == 'ghoulTide') {
            let players = level.getPlayers();
            players.forEach(player => {
                player.addEffect(new MobEffectInstance('kubejs:darkness_power', 5, 0))
            })

            if (level.time % 100 === 0) {
                players.forEach(player => {
                    // 刷怪限流：玩家周围 48 格内的敌对生物超过 16 只就不再补
                    let nearby = 0
                    level.getEntitiesWithin(player.getBoundingBox().inflate(48)).forEach(e => {
                        if (e && e.isMonster()) nearby++
                    })
                    if (nearby >= 16) return
                    if (Math.random() > 0.35) return
                    let dx = getRandomArbitrary(-8, 8)
                    let dz = getRandomArbitrary(-8, 8)
                    let sx = Math.floor(player.x + dx)
                    let sz = Math.floor(player.z + dz)
                    // 墙里/半空不刷：从玩家高度上下找一处能站人的位置
                    let sy = findStandY(level, sx, sz, Math.floor(player.y) + 3, 8)
                    if (sy === null) return
                    let d = level.createEntity('mebahelcreaturesdraugr:draugr')
                    d.setPos(sx + 0.5, sy, sz + 0.5)
                    // 模组的 Draugr 要 finalizeSpawn 才会把 HAS_SPAWNED 置 true（否则近战 AI 不启动、也不会拿武器）
                    d.finalizeSpawn(level, level.getCurrentDifficultyAt(d.blockPosition()),
                        Java.loadClass('net.minecraft.world.entity.MobSpawnType').EVENT, null, null)
                    d.spawn()
                })
            }
        }
    }
})

// 当统御者死去，关闭事件并且重回normal
EntityEvents.death('kubejs:blight_sovereign', event => {
    let level = event.level;
    let server = level.server;
    if (!server) return;

    level.tell('§5血潮已结束...')

    server.persistentData.putString('eventCondition', 'normal')
    server.persistentData.putString('currentEvent', '')
    server.persistentData.putString('bmUUID', '')
    server.persistentData.putFloat('bsx', 0)
    server.persistentData.putFloat('bsy', 0)
    server.persistentData.putFloat('bsz', 0)
})

// 生于混沌与尸鬼：自然生成调控
NativeEvents.onEvent(LivingSpawnCheckEvent, event => {
    let entity = event.entity
    let level = event.level
    let server = level ? level.server : null
    if (!server || !entity) return

    let type = entity.type.toString()
    let isChaos = type.includes('born_in_chaos')
    let isDraugr = type.includes('mebahelcreaturesdraugr')
    if (!isChaos && !isDraugr) return

    let near = level.getEntitiesWithin(entity.boundingBox.inflate(64))
    let count = 0
    near.forEach(e => { if (e.type == entity.type) count++ })
    if (count >= 6) {
        event.setSpawnCancelled(true)
    }
})
