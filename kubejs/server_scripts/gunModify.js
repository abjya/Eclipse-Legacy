PlayerEvents.tick(event => {
    if (event.level.time % 20 !== 0) return;

    const player = event.player;
    if (!player.isAlive()) return;
    const inventory = player.getInventory();
    const itemId = 'tacz:modern_kinetic_gun';
    const mainHandItem = player.getMainHandItem();
    let gunSlot = -1;

    for (let i = 0; i < 37; i++) {
        if (inventory.getItem(i).id == itemId && inventory.getItem(i).nbt.getString('GunId') == 'tacz:minigun') {
            gunSlot = i
            break
        }
    }
    
    if (gunSlot == -1) return;
    
    let nbt = inventory.getItem(gunSlot).nbt

    if (inventory.getItem(gunSlot) == mainHandItem) return;
    
    if (nbt.getInt('OverHeated') == 1) {
        nbt.putFloat('HeatAmount', Math.max(nbt.getFloat('HeatAmount') - 50, 0));
    } else if (nbt.getInt('OverHeated') == 0 && nbt.getFloat('HeatAmount') > 0) {
        nbt.putFloat('HeatAmount', Math.max(nbt.getFloat('HeatAmount') - 30, 0));
    }
    if (nbt.getFloat('HeatAmount') == 0) {
        nbt.putFloat('OverHeated', 0);
    }
})