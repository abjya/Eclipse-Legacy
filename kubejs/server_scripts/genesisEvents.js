BlockEvents.rightClicked('kubejs:genesis_terminal', event => {
    const item = event.player.getMainHandItem();
    const player = event.player;
    const { server, level } = event;
    const SPAWN_X = 32777;
    const SPAWN_Y = 208;
    const SPAWN_Z = 76;

    if (item.isEmpty()) return;
    if (item.getId() !== 'kubejs:resonance_key') return;

    item.shrink(1);

    const paragraph = [
        { text: '§7§l[创世终端] 协议已激活......', sound: 'minecraft:entity.warden.heartbeat', pitch: 0.6, volume: 1.0, particles: 40 },
        { text: '§f§o当日月星辰都成了见证，', sound: 'minecraft:entity.warden.heartbeat', pitch: 0.7, volume: 1.2, particles: 80 },
        { text: '§6§o当远古的钟声在虚空中敲响，', sound: 'minecraft:entity.ender_dragon.growl', pitch: 0.5, volume: 1.5, particles: 140 },
        { text: '§e§o最后一个封印已然破碎——', sound: 'minecraft:entity.warden.roar', pitch: 0.6, volume: 1.8, particles: 220 },
        { text: '§5§o祂醒来。祂看见。祂降临。', sound: 'minecraft:entity.wither.spawn', pitch: 0.45, volume: 2.0, particles: 320 }
    ];

    const MSG_INTERVAL = 60;

    paragraph.forEach((line, index) => {
        const delay = MSG_INTERVAL * (index + 1);
        server.scheduleInTicks(delay, () => {
            level.tell(line.text);

            level.playSound(null, SPAWN_X, SPAWN_Y, SPAWN_Z, line.sound, 'hostile', line.volume, line.pitch);
            level.playSound(null, player.x, player.y, player.z, 'minecraft:entity.warden.heartbeat', 'ambient', 1.0, line.pitch + 0.1);

            level.spawnParticles('minecraft:portal', true, SPAWN_X, SPAWN_Y + 1, SPAWN_Z, 0, 0, 0, line.particles, 1.2);

            if (index === paragraph.length - 1) {
                server.runCommandSilent(`execute at @a run particle minecraft:squid_ink ~ ~1 ~ 2 2 2 0.1 200`);
                server.runCommandSilent(`effect give @a[distance=..60] minecraft:darkness 6 0 true`);
            }
        })
    })

    const TOTAL_DELAY = MSG_INTERVAL * paragraph.length + 60;
    server.scheduleInTicks(TOTAL_DELAY, () => {
        level.playSound(null, SPAWN_X, SPAWN_Y, SPAWN_Z, 'minecraft:block.portal.trigger', 'hostile', 3.0, 0.5);
        level.playSound(null, SPAWN_X, SPAWN_Y, SPAWN_Z, 'minecraft:entity.ender_dragon.death', 'hostile', 2.5, 0.4);

        server.runCommandSilent('camerashake add @a[distance=..80] 1.2 2.5');

        for (let r = 0; r < 3; r++) {
            level.spawnParticles('minecraft:end_rod', true, SPAWN_X, SPAWN_Y + 1 + r, SPAWN_Z, 0, 0, 0, 120, 1.0 + r * 0.5);
        }
        level.spawnParticles('minecraft:reverse_portal', true, SPAWN_X, SPAWN_Y + 1, SPAWN_Z, 0, 0, 0, 400, 3.0);


        const entity = level.createEntity('kubejs:void_eye');
        entity.setPosition(SPAWN_X, SPAWN_Y, SPAWN_Z);
        entity.spawn();
        entity.setInvulnerable(true);

        server.scheduleInTicks(100, () => {
            if (entity.isAlive()) {
                entity.setInvulnerable(false);
                level.playSound(null, SPAWN_X, SPAWN_Y, SPAWN_Z, 'minecraft:entity.warden.heartbeat', 'hostile', 2.0, 1.0);
                server.runCommandSilent('camerashake add @a[distance=..80] 0.6 0.8');
                level.tell('§c§l战斗开始');
            }
        })
    })
})

EntityEvents.death(event => {
    let entity = event.entity;
    if (entity.type !== 'entity.kubejs.void_eye') return;

    const paragraph = [
        '§6§l「创世终端 · 最后的记录」',
        '§5§o“虚空之眼已静默，但它不是最后的威胁。”',
        '§5§o“回到你的庇护所。「锚点」会告诉你该做什么。”'
    ]
    const { server, level } = event;

    const MSG_INTERVAL = 45;
    server.scheduleInTicks(30, tick => {
        paragraph.forEach((line, index) => {
            const delay = MSG_INTERVAL * (index + 1);
            server.scheduleInTicks(delay, () => {
                level.tell(line);
            })
        })
    })
})
