// 侵蚀之种
const GIFT_ITEMS = [
    'moonstone:nightmare_base_black_eye',
    'moonstone:nightmare_base_stone',
    'moonstone:nightmare_base_reversal',
    'moonstone:nightmare_base_redemption',
    'moonstone:nightmare_base_fool',
    'moonstone:nightmare_base_insight',
    'moonstone:nightmare_base_start'
];

function getRandomTwoItems(array) {
    let copy = array.slice();
    let result = [];
    for (let i = 0; i < 2; i++) {
        let index = Math.floor(Math.random() * copy.length);
        result.push(copy.splice(index, 1)[0]);
    }
    return result;
}

function findEmptyCurioSlot(handler, identifier) {
    let stacksHandler = handler.getStacksHandler(identifier).orElse(null);
    if (stacksHandler == null) return -1;
    let stacks = stacksHandler.getStacks();
    for (let i = 0; i < stacks.getSlots(); i++) {
        if (stacks.getStackInSlot(i).isEmpty()) return i;
    }
    return -1;
}

function equipOrGive(player, handler, identifier, stack) {
    let slot = handler == null ? -1 : findEmptyCurioSlot(handler, identifier);
    if (slot >= 0) {
        try {
            handler.setEquippedCurio(identifier, slot, stack);
            return true;
        } catch (err) {
        }
    }
    player.give(stack);
    return false;
}

PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    if (player.level.isClientSide()) return;

    let data = player.persistentData;
    if (data.getBoolean('seedGiftGiven')) return;
    if (!global.isEquippedSeed(player)) return;

    let handler = curiosHelper.getCuriosHandler(player).orElse(null);
    let selected = getRandomTwoItems(GIFT_ITEMS);
    for (let itemId of selected) {
        let stack = Item.of(itemId);
        if (!stack.isEmpty()) {
            equipOrGive(player, handler, 'nightmare', stack);
        }
    }
    data.putBoolean('seedGiftGiven', true);
});

// 吞噬之核
PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    if (player.level.isClientSide()) return;

    let data = player.persistentData;
    if (data.getBoolean('heartGiftGiven')) return;
    if (!global.isEquippedHeart(player)) return;

    let handler = curiosHelper.getCuriosHandler(player).orElse(null);
    let slot = handler == null ? -1 : findEmptyCurioSlot(handler, 'abyss_eye');
    if (slot >= 0) {
        let stack = Item.of('moonstone:nightmareeye');
        if (!stack.isEmpty()) {
            try {
                handler.setEquippedCurio('abyss_eye', slot, stack);
            } catch (err) {
                player.give(stack);
            }
        }
        data.putBoolean('heartGiftGiven', true);
        data.putInt('heartGiftWait', 0);
        return;
    }

    let waited = data.getInt('heartGiftWait') + 1;
    data.putInt('heartGiftWait', waited);
    if (waited > 100) {
        let stack = Item.of('moonstone:nightmareeye');
        if (!stack.isEmpty()) {
            player.give(stack);
        }
        data.putBoolean('heartGiftGiven', true);
        data.putInt('heartGiftWait', 0);
    }
});
