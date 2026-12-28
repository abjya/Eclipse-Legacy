// 堪比血潮了
BlockEvents.rightClicked('kubejs:anchor_pillar_active', event => {
    let player = event.player;
    let level = event.level;
    let block = event.block;
    let item  = player.getMainHandItem();
    let count = item.count;
    let blockEntity = block.getEntity();
    if (item.id !== 'kubejs:contribution_point') return;

    // 奇怪，为什么有的时候只能runCommandSilent，有的时候却可以sendParticles
    level.sendParticles(ParticleTypes.END_ROD, block.x, block.y + 0.5, block.z, 25 * count, 0, 0, 0, 0);
    
    blockEntity.persistentData.putInt('contributionValue', blockEntity.persistentData.getInt('contributionValue') + count)

    item.shrink(count);
    player.setStatusMessage('§5提交完毕')
})
// ceceneed
function detectAnchor(player) {
    let level = player.level;
    let px = Math.floor(player.x);
    let py = Math.floor(player.y);
    let pz = Math.floor(player.z);

    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            for (let dz = -1; dz <= 1; dz++) {
                let block = level.getBlock(px + dx, py + dy, pz + dz);
                if (block.id == 'kubejs:anchor_pillar_active') {
                    return [true, block.getEntity()];
                }
            }
        }
    }
    return [false, null];
}


PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    let player = event.player;
    if (!player.isAlive()) return;

    let hasCore = false;
    try {
        hasCore = 
            player.isCuriosEquipped('kubejs:eclipse_core_base') ||
            player.isCuriosEquipped('kubejs:eclipse_core_fate_1') ||
            player.isCuriosEquipped('kubejs:eclipse_core_fate_2') ||
            player.isCuriosEquipped('kubejs:eclipse_core_fate_3');
    } catch (e) {
        return;
    }

    if (!hasCore) return;
})