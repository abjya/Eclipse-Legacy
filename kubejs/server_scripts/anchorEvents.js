BlockEntityEvents.tick(event => {
    //let block = 
})

PlayerEvents.tick(event => {
    if (event.level.time % 10 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;
    if (player.hasEffect('kubejs:anchor_blessing') || player.hasEffect('kubejs:eclipse_resistance')) return;
    let harmless = global.isEquippedSeed(player);
    let eclipseId = harmless ? 'kubejs:eclipse_harmless' : 'kubejs:eclipse';
    let eclipseEffect = BuiltInRegistries.MOB_EFFECT.get(new ResourceLocation(eclipseId));
    player.addEffect(new MobEffectInstance(eclipseEffect, 40, 0, false, !harmless, true));
})

const ANCHOR_BIND_QUEST_ID = '33ECE58890D41A35'
const AnchorQuestFile = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
const AnchorTeamData = Java.loadClass('dev.ftb.mods.ftbquests.quest.TeamData')
const AnchorLong = Java.loadClass('java.lang.Long')
const AnchorJavaDate = Java.loadClass('java.util.Date')

function completeResonanceBindTask(player) {
    try {
        let file = AnchorQuestFile.INSTANCE
        if (!file) return
        let data = AnchorTeamData.get(player)
        if (!data) return
        let quest = file.getQuest(AnchorLong.parseUnsignedLong(ANCHOR_BIND_QUEST_ID, 16))
        if (!quest) return

        quest.getTasks().forEach(task => data.setProgress(task, task.getMaxProgress()))
        data.setCompleted(quest.getId(), new AnchorJavaDate())
    } catch (e) {
        console.error('resonance bind task completion failed: ' + e)
    }
}

// 激活锚点
BlockEvents.rightClicked('kubejs:anchor_pillar', event => {
    let block = event.block;
    let item = event.item;
    if (item.id !== 'kubejs:primordial_shard') return;

    item.count --;
    
    let level = event.level;
    // 不是为什么这里spawnParticles又能写了kubejs你到底在干什么
    level.spawnParticles(
        'terramity:cosmic_boom',
        false,
        block.x + 0.5,
        block.y + 0.7,
        block.z + 0.5,
        0.1,
        0.1,
        0.1,
        1,
        0
    )

    level.setBlock(block.pos, Block.getBlock('kubejs:anchor_pillar_active').defaultBlockState(), 3)
})
// 绑定锚点
BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    let item = event.item;
    if (item.id !== 'kubejs:resonance_crystal') return;

    let player = event.entity;
    let blockEntity = event.block.entity;

    let uuid = player.getUuid().toString();

    let pl = blockEntity.persistentData.getCompound('PlayerList');

    if (player.persistentData.getBoolean('binded')) {
        player.setStatusMessage('§8你已经绑定过一个锚点了......')
        if (event.server) {
            event.server.scheduleInTicks(35, tick => {
                if (pl.contains(uuid)) {
                    player.setStatusMessage('§8而且这就是你绑定的......')
                    completeResonanceBindTask(player)
                }
            })
        }
        
        return;
    }

    if (!player.isCreative()) item.count --;

    pl.putBoolean(uuid, true);// 能想出这样写的我也是神人了

    let pos = blockEntity.blockPos.above();

    player.setRespawnPosition($ServerLevel.OVERWORLD, pos, player.yaw, true, true)
    blockEntity.persistentData.put('PlayerList', pl);

    player.setStatusMessage('§a绑定完毕。');
    player.persistentData.putBoolean('binded', true);
    completeResonanceBindTask(player);
})
// 解绑锚点
BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    let item = event.item;
    if (item.id !== 'kubejs:unbound_stick') return;

    let blockEntity = event.block.entity;
    let player = event.entity;

    if (!blockEntity.persistentData.getCompound('PlayerList').contains(player.getUuid().toString())) {
        player.setStatusMessage('这不是你所绑定的锚点。')
        return;
    }

    blockEntity.persistentData.getCompound('PlayerList').remove(player.getUuid().toString())
    player.setStatusMessage('OK')

    player.persistentData.putBoolean('binded', false)
})
// 查询绑定
let lookCD = false

BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    let item = event.item;
    let level = event.level;
    let blockEntity = event.block.entity;
    if (lookCD) return
    if (!item.isEmpty()) return;

    event.player.tell('§3绑定到此锚点的玩家如下：')

    let allKey = blockEntity.persistentData.getCompound('PlayerList').getAllKeys()
    
    allKey.forEach(uuid => {
        if (!uuid) return;
        let player = level.getPlayerByUUID(uuid);

        if (!player) return;
        event.player.tell('§9' + player.getName().getString());
    })

    if (!event.server) return;

    lookCD = true
    event.server.scheduleInTicks(10, tick => {
        lookCD = false
    })
})

// 结局
BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    if (lookCD) return

    let item = event.item
    if (item.isEmpty() || item.id !== 'kubejs:void_core') return

    let player = event.player
    lookCD = true
    event.server.scheduleInTicks(10, tick => {
        lookCD = false
    })

    let EndingGui = Java.loadClass('com.abjya.eclipse_legacy.ritual.EndingGui')
    EndingGui.open(player)
})

// 不让睡觉的来了
BlockEvents.rightClicked(event => {
    let block = event.block;
    let tlst = block.tags;
    if (!tlst) return;

    let found = false;
    tlst.forEach(e => {
        if (e.toString() == 'minecraft:beds') found = true;
    })

    if (found) {
        event.player.setStatusMessage('§7你难以入眠......')
        event.cancel()
    }
})
