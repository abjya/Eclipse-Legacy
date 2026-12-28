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

PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    if (player.level.isClientSide()) return;

    let data = player.persistentData;
    if (data.getBoolean('seedGiftGiven')) return;

    if (global.isEquippedSeed(player)) {
        let selected = getRandomTwoItems(GIFT_ITEMS);
        for (let itemId of selected) {
            let stack = Item.of(itemId);
            if (!stack.isEmpty()) {
                player.give(stack);
            }
        }
        data.putBoolean('seedGiftGiven', true);
    }
});

// 吞噬之核
PlayerEvents.tick(event => {
    let player = event.player;
    if (!player.isAlive()) return;
    if (player.level.isClientSide()) return;

    let data = player.persistentData;
    if (data.getBoolean('heartGiftGiven')) return;

    if (global.isEquippedHeart(player)) {
        let stack = Item.of('moonstone:nightmareeye');
        if (!stack.isEmpty()) {
            player.give(stack);
        }
        data.putBoolean('heartGiftGiven', true);
    }
});