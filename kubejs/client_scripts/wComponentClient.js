// 血饮枪膛
TaCZClientEvents.playerAim((event) => {
    let item = event.entity.getMainHandItem()
    if (item.id !== 'tacz:modern_kinetic_gun') return;

    if (item.getOrCreateTag().getString('wComponent') == '血饮枪膛') {
        event.cancelAim()
    }
})