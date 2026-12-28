// 任务列表
let tasks = [
    { id: 1, type: 'kill', target: 'minecraft:zombie', amount: 10, reward: Item.of('kubejs:contribution_point', 1) },
    { id: 2, type: 'submit', target: 'minecraft:iron_ingot', amount: 20, reward: Item.of('kubejs:contribution_point', 4) },
    { id: 3, type: 'kill', target: 'minecraft:creeper', amount: 3, reward: Item.of('kubejs:contribution_point', 2) },
    { id: 4, type: 'kill', target: 'mebahelcreaturesdraugr:draugr', amount: 7, reward: Item.of('kubejs:contribution_point', 3) },
    { id: 5, type: 'submit', target: 'celestial_core:guardian_spike', amount: 3, reward: Item.of('kubejs:contribution_point', 3) },
    { id: 6, type: 'kill', target: 'iceandfire:ice_dragon', amount: 1, reward: Item.of('kubejs:contribution_point', 20) },
    { id: 7, type: 'submit', target: 'mekanism:bio_fuel', amount: 6, reward: Item.of('kubejs:contribution_point', 2) },
    { id: 8, type: 'submit', target: 'apotheosis:rare_material', amount: 2, reward: Item.of('kubejs:contribution_point', 5) },
    { id: 9, type: 'kill', target: 'mebahelcreaturesdraugr:draugr_archer', amount: 6, reward: Item.of('kubejs:contribution_point', 13) },
    { id: 10, type: 'kill', target: 'graveyard:reaper', amount: 10, reward: Item.of('kubejs:contribution_point', 2) },
    { id: 11, type: 'kill', target: 'graveyard:lich', amount: 1, reward: Item.of('kubejs:contribution_point', 30) },
    { id: 12, type: 'submit', target: 'celestial_core:sakura_fragment', amount: 20, reward: Item.of('kubejs:contribution_point', 1) },
    { id: 13, type: 'submit', target: 'celestial_core:soaring_wings', amount: 4, reward: Item.of('kubejs:contribution_point', 2) },
    { id: 14, type: 'kill', target: 'alexscaves:teletor', amount: 3, reward: Item.of('kubejs:contribution_point', 14) },
    { id: 15, type: 'kill', target: 'mowziesmobs:umvuthana', amount: 5, reward: Item.of('kubejs:contribution_point', 10) },
    { id: 16, type: 'submit', target: 'moonstone:ectoplasmcube', amount: 6, reward: Item.of('kubejs:contribution_point', 15) },
    { id: 17, type: 'submit', target: 'tacz:ammo_box', amount: 10, reward: Item.of('kubejs:contribution_point', 2) },
    { id: 18, type: 'kill', target: 'alexscaves:tremorsaurus', amount: 3, reward: Item.of('kubejs:contribution_point', 7) },
    { id: 19, type: 'submit', target: 'mowziesmobs:wrought_helmet', amount: 1, reward: Item.of('kubejs:contribution_point', 10) },
    { id: 20, type: 'kill', target: 'born_in_chaos_v1:zombie_bruiser', amount: 3, reward: Item.of('kubejs:contribution_point', 2) },
]

function getTask(id) {
    return tasks.find(t => t.id === id);
}

function getTaskDisplay(task) {
    let name = null;
    try {
        if (task.type === 'kill') {
            let key = 'entity.' + task.target.replace(':', '.');
            let translated = Text.translate(key).getString();
            if (translated && translated !== key) {
                name = translated;
            }
        } else if (task.type === 'submit') {
            let item = Item.of(task.target);
            if (item && !item.isEmpty()) {
                let key = item.getItem().getDescriptionId();
                let translated = Text.translate(key).getString();
                if (translated && translated !== key) {
                    name = translated;
                }
            }
        }
    } catch (e) {}

    if (!name) {
        let raw = task.target.split(':')[1] || task.target;
        name = raw.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    }

    return (task.type === 'kill' ? '击杀 ' : '提交 ') + name + ' x' + task.amount;
}

ItemEvents.tooltip(event => {
    event.addAdvanced('minecraft:paper', (item, advanced, text) => {
        let nbt = item.nbt;
        if (!nbt || nbt.carriedTask == undefined) return;

        let taskId = nbt.carriedTask;
        let task = getTask(taskId);
        if (!task) {
            text.add(Text.of('§c未知任务'));
            return;
        }

        text.add(Text.of('§7任务内容：§f' + getTaskDisplay(task)));

        if (nbt.currentProcess != undefined) {
            let current = nbt.currentProcess;
            let target = nbt.targetAmount;
            text.add(Text.of(`§7任务进度：§a${current}§7/§f${target}`));
            if (current >= target) {
                text.add(Text.of('§a✔ 任务已完成！右键锚点提交。'));
            } else {
                text.add(Text.of('§e⚡ 继续完成任务...'));
            }
        } else {
            text.add(Text.of('§7状态：§e未激活'));
            text.add(Text.of('§7提示：§f右键空气激活此任务券'));
        }

        text.add(Text.of('§8---------------------'));
        text.add(Text.of('§7任务ID：§f' + taskId));
    })
})