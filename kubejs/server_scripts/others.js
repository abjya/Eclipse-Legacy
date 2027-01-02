// 影蚀情报
ItemEvents.rightClicked('kubejs:eclipse_intelligence', event => {
    let item = event.item;
    let level = event.level;
    let server = event.server;
    
    if (!server) return;
    if (level.dimension !== 'minecraft:overworld') return;

    let spD = server.persistentData;
    let condition = spD.getString('eventCondition');

    if (condition == 'process') {
        event.player.tell('§c当前世界中有正在进行的事件！');
        return;
    }

    let success = false;
    try {
        let players = level.getPlayers();
        if (players.size() === 0) {
            level.tell('§7血潮因无人在场而消散...');
            return;
        }

        let targetPlayer = players.get(Math.floor(Math.random() * players.size()));

        let bs = level.createEntity('kubejs:blight_sovereign');

        let pos = findSafePosition(targetPlayer);
        let x = pos.x;
        let y = pos.y;
        let z = pos.z;

        bs.setPos(x, y, z);
        bs.setNoGravity(true);
        bs.spawn();

        spD.putFloat('bsx', x);
        spD.putFloat('bsy', y);
        spD.putFloat('bsz', z);
        spD.putString('bmUUID', bs.getUuid().toString());
        spD.putLong('eventEndTime', level.time + 20 * 60 * 16);

        level.tell('§4血色渐浓......');
        level.tell('§4在（' + Math.floor(x) + ', ' + Math.floor(y) + ', ' + Math.floor(z) + '）处发生了血潮！');

        success = true;
    } catch (e) {
        console.error('不好孩子们牢血因为这个原因坠机了： ' + e);
    }

    if (success) {
        spD.putString('eventCondition', 'process');
        spD.putString('currentEvent', 'bloodMoon');
        item.count--;
    }
})

// 组织创建地狱门！！！
BlockEvents.rightClicked(event => {
    let player = event.player;
    let item = player.getMainHandItem();
    let block = event.block;
    let server = event.server;

    if (item.isEmpty()) return;
    if (item.id == 'minecraft:flint_and_steel' && block.id == 'minecraft:obsidian') {
        if (server.persistentData.getBoolean('netherUnlocked')) {
            player.setStatusMessage('§5黑曜石和地狱之间的连接已被修复，因此可以打开。');
        } else {
            player.setStatusMessage('§5黑曜石和地狱之间的连接已经断开，也许该试试将用于击溃终末壁垒的物体丢在来自下界的玻璃上......');
            event.cancel();
        }
    }
})

// 自己创建地狱门！！！
ItemEntityEvents.tick(event => {
    let item = event.itemEntity;
    let itemID = item.item.id;
    let level = event.itemEntity.level;
    let server = event.itemEntity.server;
    if (itemID == server.persistentData.getString('enderWeapon')) {
        if (level.getBlock(item.x, item.y-1, item.z).id == 'gobber2:gobber2_glass_nether') {
            level.spawnParticles(
                'minecraft:end_rod',
                true,
                item.x, item.y - 1, item.z,
                0, 0, 0,
                20,
                0.1
            );
            const x = Math.floor(item.getX());
            const y = Math.floor(item.getY()) - 1;
            const z = Math.floor(item.getZ());
            server.runCommandSilent(`setblock ${x} ${y} ${z} minecraft:nether_portal`);
        }
    }
})

// 击杀巫妖条件
EntityEvents.death('twilightforest:lich', event => {
    let killer = event.source.actual;
    if (!killer || !killer.isPlayer()) return;

    killer.persistentData.putBoolean('isKilledLich', true);
})

// 不许开末地
BlockEvents.rightClicked(event => {
    let player = event.player;
    let item = player.getMainHandItem();
    let block = event.block;
    let server = event.server;

    if (item.isEmpty()) return;
    if (item.id == 'minecraft:ender_eye' && block.id == 'minecraft:end_portal_frame') {
        if (server.persistentData.getBoolean('enderUnlocked')) return;
        player.setStatusMessage('§5门的对面属于末影，你尚且没有勇气打开它。');
        event.cancel();
    }
})

// 末地，启动！
ItemEvents.rightClicked(event => {
    let item = event.item;
    let player = event.player;
    let server = event.server;
    if (!item || item.id !== 'kubejs:ancient_fragment') return;
    if (server.persistentData.getBoolean('enderUnlocked')) {
        player.setStatusMessage('§5这个物品已经没有任何用处了。')
        return;
    }

    server.persistentData.putBoolean('enderUnlocked', true);
    item.count--;
    player.setStatusMessage('§5随着这枚碎片在你的手中化为齑粉，你感到自己终于拥有了踏上那片荒芜之地的勇气。')
})

// 命定之触
NativeEvents.onEvent(LivingHurtEvent, event => {
    let entity = event.entity;
    let attacker = event.source.actual;
    let amount = event.amount;
    if (!isFinite(amount)) return;
    let source = event.source;
    let server = entity.level.server;
    if (!attacker) return;

    let effects = attacker.getActiveEffects();
    let level = -1;

    effects.forEach(effect => {
        if (effect) {
            if (effect.getEffect().descriptionId.toString() == 'effect.kubejs.fated_touch') {
                level = effect.getAmplifier();
            }
        }
    })

    if (level == -1) return;

    if (source.is(DamageTypes.FELL_OUT_OF_WORLD)) return;
    
    if (!attacker.hasEffect('kubejs:fated_touch')) return;
    let voidSource = entity.damageSources().source(DamageTypes.FELL_OUT_OF_WORLD, attacker);
    server.scheduleInTicks(16, tick => {
        if (attacker.isPlayer()) {
            if (attacker.isCuriosEquipped('kubejs:eclipse_cata')) {
                if (attacker.isCuriosEquipped('kubejs:erosion_seed')) {
                    let negaCount = 0
                    let effects = attacker.getActiveEffects();
                    effects.forEach(effect => {
                        if (global.isHarmfulEffect(effect)) {
                            negaCount++;
                        }
                    })
                    entity.attack(voidSource, amount * 0.1 * (level + 1) * (1 + 0.05 * negaCount))
                } else if (attacker.isCuriosEquipped('kubejs:devouring_heart')) {
                    const health = attacker.getHealth();
                    const MaxHealth = attacker.getMaxHealth();
                    const multiple = 2 - health/MaxHealth;
                    if (!isFinite(multiple)) return;
                    entity.attack(voidSource, amount * 0.1 * (level + 1) * multiple)
                }
            } else {
                entity.attack(voidSource, amount * 0.1 * (level + 1))
            }
        } else {
            entity.attack(voidSource, amount * 0.05 * (level + 1))
        }
    })
})

// 防止药水被牛奶清除（只拦牛奶，不拦 /effect clear 和自然到期）
NativeEvents.onEvent(ItemUseStartEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;
    if (event.item.id !== 'minecraft:milk_bucket') return;
    entity.persistentData.putBoolean('usingMilk', true);
})
NativeEvents.onEvent(ItemUseFinishEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;
    entity.persistentData.putBoolean('usingMilk', false);
})
NativeEvents.onEvent(ItemUseStopEvent, event => {
    let entity = event.entity;
    if (!entity || !entity.isPlayer()) return;
    entity.persistentData.putBoolean('usingMilk', false);
})

NativeEvents.onEvent(MobEffectRemoveEvent, event => {
    let inst = event.effectInstance;
    if (!inst) return;

    let descId = inst.getEffect().descriptionId.toString();
    if (!descId.includes('kubejs')) return;

    let entity = event.entity;
    if (!entity || !entity.persistentData.getBoolean('usingMilk')) return;

    event.setCanceled(true);
})

// 学者
EntityEvents.spawned('minecraft:villager', event => {
    if (Math.random() > 0.1) return;

    let x = event.entity.x;
    let y = event.entity.y;
    let z = event.entity.z;
    let level = event.level;

    let entity = level.createEntity('kubejs:scholar')
    entity.setX(x)
    entity.setY(y)
    entity.setZ(z)

    entity.spawn()
    
    event.cancel()
})

// 阻止地精正常生成
EntityEvents.spawned('terramity:cave_gnome', event => {
    let entity = event.entity;
    if (entity.persistentData.getBoolean('isSpawned')) return;
    
    event.cancel()
})

// 通过雕像生成地精
BlockEvents.rightClicked('terramity:gnome_statue', event => {
    let player = event.entity;
    let item = player.getMainHandItem();
    let now = event.level.time;
    let cd = player.persistentData.getLong('gnomeSpawnCD');
    if (cd > 0 && now - cd < 10) return;
    if (!item || item.id !== 'gobber2:gobber2_glob_nether') return;

    item.count --;
    let gs = event.level.createEntity('terramity:cave_gnome')

    gs.setPos(event.block.x, event.block.y + 1, event.block.z)
    gs.persistentData.putBoolean('isSpawned', true)

    gs.spawn()
    player.persistentData.putLong('gnomeSpawnCD', now)
})

// 戈伯球
BlockEvents.rightClicked('terramity:gnome_statue', event => {
    let player = event.player;
    let item = player.getMainHandItem();
    if (!item || item.id !== 'minecraft:gold_ingot') return;

    let server = event.server;
    if (!server) return;
    if (!server.persistentData.getBoolean('netherUnlocked')) {
        player.tell('§7雕像沉默着。也许该先解决下界的事。');
        return;
    }

    let now = event.level.time;
    let cd = player.persistentData.getLong('globTributeCD');
    if (cd > 0 && now - cd < 400) {
        player.tell('§7雕像还没消化完上一次献祭。');
        return;
    }

    let inv = player.getInventory();
    let slime = 0;
    let sugar = 0;
    for (let i = 0; i < inv.getContainerSize(); i++) {
        let s = inv.getItem(i);
        if (s.id === 'minecraft:slime_ball') slime += s.count;
        if (s.id === 'minecraft:sugar') sugar += s.count;
    }
    if (slime < 2 || sugar < 1) {
        player.tell('§7献祭需要 1 个金锭、2 个史莱姆球、1 个糖。');
        return;
    }

    item.shrink(1);
    let needSlime = 2;
    let needSugar = 1;
    for (let i = 0; i < inv.getContainerSize(); i++) {
        let s = inv.getItem(i);
        if (s.id === 'minecraft:slime_ball' && needSlime > 0) {
            let take = Math.min(s.count, needSlime);
            s.shrink(take);
            needSlime -= take;
        } else if (s.id === 'minecraft:sugar' && needSugar > 0) {
            let take = Math.min(s.count, needSugar);
            s.shrink(take);
            needSugar -= take;
        }
        if (needSlime <= 0 && needSugar <= 0) break;
    }

    player.persistentData.putLong('globTributeCD', now);
    player.give(Item.of('gobber2:gobber2_glob', 8));
    player.tell('§a雕像为你创造了 8 个戈伯团。');
})

// 纯净源质
ItemEvents.rightClicked(event => {
    let item = event.item;
    if (item.id !== 'kubejs:pure_essence') return;

    let player = event.player;

    player.addItemCooldown('kubejs:pure_essence', 600)
    item.count --;

    player.setStatusMessage('§e即将将你传送至锚点')

    event.server.scheduleInTicks(30, tick => {
        let pos = player.getRespawnPosition()
        if (!pos) return;
        
        let x = pos.x;
        let y = pos.y;
        let z = pos.z;
        player.teleportTo($ServerLevel.OVERWORLD, x, y, z, player.yaw, 1)
        
        event.level.spawnParticles(
            'apotheosis:enchant_end',
            false,
            player.x, player.y + 1.3, player.z,
            0.1,
            0.1,
            0.1,
            200,
            0.5
        )
    })
})

// 召唤尸鬼小队
PlayerEvents.chestClosed(event => {
    let item = event.inventoryContainer.slots.get(6).getItem()

    if (!event.block) return;
    
    let blockEntity = event.block.entity;
    let level = event.level;

    if (!blockEntity) return;
    if (!item) return;

    if (item.id !== 'mebahelcreaturesdraugr:filled_draugr_awakening_soul_gem') return;

    if (level.dimension !== 'minecraft:the_nether') {
        event.player.tell('§c只有在下界才可召唤火焰的侍灵...')
        return;
    }

    event.inventoryContainer.setItem(6, 0, Item.of('minecraft:air'))

    event.server.scheduleInTicks(140, tick => {
        for (let i = 0; i < 5; i++) {
            let entity = level.createEntity('mebahelcreaturesdraugr:flame_atronach')
            let {x, y, z} = findSafePosition(blockEntity)

            entity.setPos(x, y, z)
            entity.finalizeSpawn(level, level.getCurrentDifficultyAt(entity.blockPosition()),
                Java.loadClass('net.minecraft.world.entity.MobSpawnType').EVENT, null, null)
            entity.spawn()
        }
    })
})