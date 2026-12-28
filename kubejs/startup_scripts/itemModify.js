// 最大堆叠数量
ItemEvents.modification(event => {
    event.modify('moonstone:nightmare_virus', item => {
        item.maxStackSize = 64;
    });
    event.modify('moonstone:thefruit', item => {
        item.maxStackSize = 64;
    })
})