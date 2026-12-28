// 用于调试
EntityEvents.death(event => {
    //console.log(event.entity);
})
PlayerEvents.chat(event => {
    let message = event.message.trim();
    let player = event.player;
    let level = event.level;
    const Curios = player.getAllCurios()
    if (message == 'dd查看所有饰品Map') {
        Curios.forEach((slot, handler) => {
            console.log('槽位类型' + slot)
            let stacks = handler.getStacks();
            for (let i = 0; i < stacks.getSlots(); i++) {
                let stack = stacks.getStackInSlot(i);
                if (!stack.isEmpty()) {
                    console.log('  [' + i + '] ' + stack.id + ' x' + stack.count);
                }
            }
        })
    }
    if (message == 'dd是否佩戴饰品') {
        player.tell(player.isCuriosEquipped('kubejs:eclipse_cata'))
    }
    if (message == '从UUID获取对象') {
        player.tell(level.getEntity('00000000-0000-3005-998f-50309af7959b'))
    }
    if (message == '触发') {
        let server = event.server;
        if (!server) return;

        let spD = server.persistentData;
        let cE = spD.getString('currentEvent');
        let condition = spD.getString('eventCondition');

        if (condition === 'process') {
            player.tell('§c当前已有事件正在进行中！');
            return;
        }

        spD.putString('eventCondition', 'process');
        spD.putString('currentEvent', 'bloodMoon');
        level.tell('§4正在发生血潮！');

        let players = level.getPlayers();
        if (players.size() === 0) return;

        let playere = players[Math.floor(Math.random() * players.size())];

        server.scheduleInTicks(1, () => {
            let level = server.getLevel(playere.level.dimension); 
            if (!level) return;

            let bs = level.createEntity('kubejs:blight_sovereign');
            if (!bs) return;

            let pos = findSafePosition(playere);

            if (!pos) {
                player.tell('§c无法找到安全位置生成血潮Boss！');
                spD.putString('eventCondition', 'normal');
                return;
            }

            let { x, y, z } = pos;

            bs.setPos(x, y, z);
            bs.setNoGravity(true)
            spD.putFloat('bsx', x);
            spD.putFloat('bsy', y);
            spD.putFloat('bsz', z);

            bs.spawn();

            spD.putString('bmUUID', bs.getUuid().toString());
            player.tell('§a血潮事件已成功触发！');
        })
    }
    if (message == '旧日回响事件111') {
        let server = event.server;
        if (!server) return;
        
        let spD = server.persistentData;
        spD.putString('eventCondition', 'process')
        spD.putString('currentEvent', 'pastEcho')
        level.tell('§e远方的遗迹开始呼吸，自然中充斥着新生的气息......')
        level.tell('§e旧日荣光回响在天空之中，今天的战利品格外珍稀！')
        server.scheduleInTicks(16*60*20, tick => {
            level.tell('§e光辉褪去...')
            spD.putString('currentEvent', '')
            server.persistentData.putString('eventCondition', 'normal')
        })
    }
    if (message == '让我看看时间！') {
        level.tell(level.time)
    }
if (message == '追忆测试114514') {
        let target = null
        let best = 144.0
        level.getEntitiesWithin(player.boundingBox.inflate(12)).forEach(e => {
            if (e.type !== 'minecraft:creeper') return
            let d = e.distanceToEntity(player)
            if (d < best) {
                best = d
                target = e
            }
        })
        if (!target) {
            player.tell('§7附近 12 格内没有苦力怕')
            return
        }
        target.persistentData.putString('feature', '回忆')
        player.tell('§a已将该苦力怕标记为追思测试对象')
    }
})