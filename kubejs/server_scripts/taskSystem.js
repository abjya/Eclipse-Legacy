// 任务列表
let tasks = [
    { id: 1, type: 'kill', target: 'minecraft:zombie', amount: 10, contribution: 1, reward: Item.of('kubejs:goblin_coin', 1) },
    { id: 2, type: 'submit', target: 'minecraft:iron_ingot', amount: 20, contribution: 4, reward: Item.of('kubejs:goblin_coin', 4) },
    { id: 3, type: 'kill', target: 'minecraft:creeper', amount: 3, contribution: 2, reward: Item.of('kubejs:goblin_coin', 2) },
    { id: 4, type: 'kill', target: 'mebahelcreaturesdraugr:draugr', amount: 7, contribution: 3, reward: Item.of('kubejs:goblin_coin', 3) },
    { id: 5, type: 'submit', target: 'celestial_core:guardian_spike', amount: 3, contribution: 3, reward: Item.of('kubejs:goblin_coin', 3) },
    { id: 6, type: 'kill', target: 'iceandfire:ice_dragon', amount: 1, contribution: 20, reward: Item.of('kubejs:goblin_coin', 20) },
    { id: 7, type: 'submit', target: 'mekanism:bio_fuel', amount: 6, contribution: 2, reward: Item.of('kubejs:goblin_coin', 2) },
    { id: 8, type: 'submit', target: 'apotheosis:rare_material', amount: 2, contribution: 5, reward: Item.of('kubejs:goblin_coin', 5) },
    { id: 9, type: 'kill', target: 'mebahelcreaturesdraugr:draugr_archer', amount: 6, contribution: 13, reward: Item.of('kubejs:goblin_coin', 13) },
    { id: 10, type: 'kill', target: 'graveyard:reaper', amount: 10, contribution: 2, reward: Item.of('kubejs:goblin_coin', 2) },
    { id: 11, type: 'kill', target: 'graveyard:lich', amount: 1, contribution: 30, reward: Item.of('kubejs:goblin_coin', 30) },
    { id: 12, type: 'submit', target: 'celestial_core:sakura_fragment', amount: 20, contribution: 1, reward: Item.of('kubejs:goblin_coin', 1) },
    { id: 13, type: 'submit', target: 'celestial_core:soaring_wings', amount: 4, contribution: 2, reward: Item.of('kubejs:goblin_coin', 2) },
    { id: 14, type: 'kill', target: 'alexscaves:teletor', amount: 3, contribution: 14, reward: Item.of('kubejs:goblin_coin', 14) },
    { id: 15, type: 'kill', target: 'mowziesmobs:umvuthana', amount: 5, contribution: 10, reward: Item.of('kubejs:goblin_coin', 10) },
    { id: 16, type: 'submit', target: 'moonstone:ectoplasmcube', amount: 6, contribution: 15, reward: Item.of('kubejs:goblin_coin', 15) },
    { id: 17, type: 'submit', target: 'tacz:ammo_box', amount: 10, contribution: 2, reward: Item.of('kubejs:goblin_coin', 2) },
    { id: 18, type: 'kill', target: 'alexscaves:tremorsaurus', amount: 3, contribution: 7, reward: Item.of('kubejs:goblin_coin', 7) },
    { id: 19, type: 'submit', target: 'mowziesmobs:wrought_helmet', amount: 1, contribution: 10, reward: Item.of('kubejs:goblin_coin', 10) },
    { id: 20, type: 'kill', target: 'born_in_chaos_v1:zombie_bruiser', amount: 3, contribution: 2, reward: Item.of('kubejs:goblin_coin', 2) },
]

// 拿来防重复提示的，其实另一个文件里也需要这个功能但是我懒得写了
let isSubmitting = false;

// 辅助函数
function getTaskDisplay(task) {
    let displayName = null;
    try {
        if (task.type === 'kill') {
            let key = 'entity.' + task.target.replace(':', '.');
            let translated = Text.translate(key).getString();
            if (translated && translated !== key) {
                displayName = translated;
            }
        } else if (task.type === 'submit') {
            let item = Item.of(task.target);
            if (item && !item.isEmpty()) {
                let key = item.getItem().getDescriptionId();
                let translated = Text.translate(key).getString();
                if (translated && translated !== key) {
                    displayName = translated;
                }
            }
        }
    } catch (e) {}

    if (!displayName) {
        let raw = task.target.split(':')[1] || task.target;
        displayName = raw.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    }

    let action = task.type === 'kill' ? '击杀 ' : '提交 ';
    return action + displayName + ' x' + task.amount;
}

function getTask(id) {
    return tasks.find(t => t.id === id);
}

function isTaskPaper(item) {
    return item.id == 'minecraft:paper' && item.nbt?.carriedTask != undefined;
}

function isTaskPaperActive(item) {
    return isTaskPaper(item) && item.nbt?.currentProcess != undefined;
}

function activateTaskPaper(item, player) {
    let taskId = item.nbt.carriedTask;
    let task = getTask(taskId);
    if (!task) {
        player.tell('§c任务ID无效');
        return false;
    }
    item.nbt.currentProcess = 0;
    item.nbt.targetAmount = task.amount;
    item.nbt.targetObject = task.target;
    player.tell('§a任务券已激活！');
    return true;
}

function consumeMainHandItem(player) {
    let item = player.mainHandItem;
    if (item.isEmpty()) return false;
    if (item.count > 1) {
        item.count--;
    } else {
        player.mainHandItem = Item.of('minecraft:air');
    }
    return true;
}

function giveReward(player, taskId) {
    let task = getTask(taskId);
    if (!task) return;

    let amount = task.contribution || 0;
    player.give(task.reward);

    let counted = false;
    let pos = player.getRespawnPosition();
    if (pos) {
        let overworld = player.server.getLevel('minecraft:overworld');
        if (overworld) {
            let block = overworld.getBlock(pos.x, pos.y - 1, pos.z);
            if (block.id === 'kubejs:anchor_pillar_active') {
                let be = block.getEntity();
                if (be) {
                    be.persistentData.putInt('contributionValue',
                        be.persistentData.getInt('contributionValue') + amount);
                    be.setChanged();
                    counted = true;
                }
            }
        }
    }

    if (counted) {
        player.tell(`§a任务完成！获得 ${task.reward.getDisplayName().getString()}，锚点贡献 +${amount}`);
    } else {
        player.tell(`§a任务完成！获得 ${task.reward.getDisplayName().getString()}。§7未绑定锚点，贡献未计入`);
    }
}

function handleKill(player, targetId) {
    let found = false;
    player.inventory.allItems.forEach(item => {
        if (isTaskPaperActive(item) && item.nbt.targetObject === targetId) {
            let task = getTask(item.nbt.carriedTask);
            if (task && task.type === 'kill') {
                item.nbt.currentProcess++;
                found = true;
                let current = item.nbt.currentProcess;
                let target = item.nbt.targetAmount;
                player.tell(`§a任务进度 +1，当前：§e${current}/${target}`);
            }
        }
    });
    if (!found) {
        return;
    }
}

function handleSubmitItem(player, handItem) {
    if (handItem.isEmpty()) return;
    let itemId = handItem.id;
    if (!consumeMainHandItem(player)) return;
    let found = false;
    player.inventory.allItems.forEach(item => {
        if (isTaskPaperActive(item) && item.nbt.targetObject === itemId) {
            let task = getTask(item.nbt.carriedTask);
            if (task && task.type === 'submit') {
                item.nbt.currentProcess++;
                found = true;
                let current = item.nbt.currentProcess;
                let target = item.nbt.targetAmount;
                player.tell(`§a提交成功，当前：§e${current}/${target}`);
            }
        }
    });
    if (!found) {
        player.tell('§7没有匹配的任务券。');
    }
}

function handleTaskPaperSubmit(player, paperItem) {
    if (isSubmitting) return;
    isSubmitting = true;

    try {
        if (!isTaskPaperActive(paperItem)) {
            player.tell('§c这张任务券尚未激活，请右键空气激活');
            return;
        }

        let taskId = paperItem.nbt.carriedTask;
        let task = getTask(taskId);
        if (!task) {
            player.tell('§c任务不存在');
            return;
        }

        let current = paperItem.nbt.currentProcess;
        let target = paperItem.nbt.targetAmount;

        if (current >= target) {
            if (consumeMainHandItem(player)) {
                player.tell('§a任务券已提交！');
                giveReward(player, taskId);
            } else {
                player.tell('§c提交失败，无法消耗任务券');
            }
        } else {
            player.tell(`§e你未完成任务，进度：${current}/${target}`);
        }
    } catch (e) {
        player.tell('§c提交出错，请检查日志');
    } finally {
        isSubmitting = false;
    }
}

ItemEvents.firstRightClicked(event => {
    if (isSubmitting) return;
    let player = event.player;
    let handItem = event.item;
    if (!isTaskPaper(handItem)) return;
    if (isTaskPaperActive(handItem)) return;
    activateTaskPaper(handItem, player);
});

BlockEvents.rightClicked(event => {
    let player = event.player;
    let handItem = event.item;
    let block = event.block;
    let blockEntity = block.getEntity();
    if (block.id !== 'kubejs:anchor_pillar_active') return;
    if (!blockEntity) return;

    if (isTaskPaper(handItem)) {
        handleTaskPaperSubmit(player, handItem);
        return;
    }

    if (handItem.id === 'kubejs:resonance_fuel') {
        if (handItem.count < 5) {
            player.tell('§c需要至少5个谐振燃料');
            return;
        }

        let uuid = player.getUuid().toString();

        let pl = blockEntity.persistentData.getCompound('PlayerList');

        if (!pl.contains(uuid)) {
            player.setStatusMessage('§5这不是你所绑定的锚点......')
            
            return;
        }

        let hasEmptySlot = false;
        let currentSlot = -1;

        for (let i = 0; i < player.inventory.items.length; i++) {
            if (player.inventory.items[i] === handItem) {
                currentSlot = i;
                break;
            }
        }

        for (let i = 0; i < player.inventory.items.length; i++) {
            if (i === currentSlot) continue;
            if (player.inventory.items[i].isEmpty()) {
                hasEmptySlot = true;
                break;
            }
        }

        if (!hasEmptySlot && handItem.count === 5) {
            hasEmptySlot = true;
        }

        if (!hasEmptySlot) {
            player.tell('§c背包已满，无法获得任务券！');
            return;
        }

        handItem.count -= 5;
        if (handItem.count <= 0) {
            player.mainHandItem = Item.of('minecraft:air');
        }

        let randomTask = tasks[Math.floor(Math.random() * tasks.length)];
        let ticket = Item.of('minecraft:paper', { carriedTask: randomTask.id })
            .withName(Text.of('任务券'));

        player.give(ticket);
        player.tell(`§a你获得了一张任务券！任务：${getTaskDisplay(randomTask)}`);
        return;
    }

    let hasMatching = false;
    for (let item of player.inventory.allItems) {
        if (isTaskPaperActive(item) && item.nbt.targetObject === handItem.id) {
            let task = getTask(item.nbt.carriedTask);
            if (task && task.type === 'submit') {
                hasMatching = true;
                break;
            }
        }
    }
    if (hasMatching) {
        handleSubmitItem(player, handItem);
    }
});

EntityEvents.death(event => {
    let entity = event.entity;
    let source = event.source;
    let player = source.getPlayer();
    if (!player) return;
    let targetId = entity.getType().toString();
    handleKill(player, targetId);
});