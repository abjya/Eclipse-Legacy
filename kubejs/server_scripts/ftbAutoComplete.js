// 自动完成的任务：直接走 FTB 内部 API，不依赖命令权限，也不受任务隐藏/依赖锁影响
const ServerQuestFile = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
const TeamData = Java.loadClass('dev.ftb.mods.ftbquests.quest.TeamData')
const Long = Java.loadClass('java.lang.Long')

const AUTO_TASKS = [
    '144D88DDCFB1E5D5',
    '68B2AE51BF04EE32',
    '046942E3D09602A3',
    '7086D4CB52FE87F3',
    '2FFCD7122216AA94',
    '2F8D40C275B608F1',
    '3DA6E621458EA820',
    '58F36329E5CA0EE6',
    '029F18E0CC97EE9D',
    '576769DAA217AB41',
    '0ED7894C168C53AE',
    '308FA4216B0F75C8',
    '4217F968FA79B580', // 任务 7F53893C265F880C：影蚀生物
    '7F45377DBF2EC3EC'  // 任务 7BBD32EA8B477A98：一些纸条
]

PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    if (event.level.time % 20 !== 0) return;

    let file = ServerQuestFile.INSTANCE;
    if (!file) return;
    let data = TeamData.get(player);
    if (!data) return;

    for (let id of AUTO_TASKS) {
        try {
            let task = file.getTask(Long.parseUnsignedLong(id, 16));
            if (task) data.markTaskCompleted(task);
        } catch (e) {
        }
    }
});
