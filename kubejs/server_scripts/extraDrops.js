// 额外掉落：磁场洞穴 / 钓鱼 / 下界 / 主世界挖石

LootJS.modifiers(event => {
    // 磁场洞穴：方铅矿 0.5% 掉青钕或赤钕合金锭
    event.addBlockLootModifier('alexscaves:galena')
        .apply((context) => {
            let player = context.getPlayer();
            if (!player) return;
            if (player.level.dimension !== 'alex_caves_dimensions:magnetic_caves') return;

            if (Math.random() < 0.005) {
                if (Math.random() < 0.5) {
                    context.addLoot('alexscaves:azure_neodymium_ingot');
                } else {
                    context.addLoot('alexscaves:scarlet_neodymium_ingot');
                }
            }
        })

    // 下界：地狱岩 0.1% 独立掉粗焰铜 / 粗铂金 / 远古残骸
    event.addBlockLootModifier('minecraft:netherrack')
        .apply((context) => {
            let player = context.getPlayer();
            if (!player) return;
            if (player.level.dimension !== 'minecraft:the_nether') return;

            if (Math.random() < 0.001) context.addLoot('hadean_breathe:raw_flame_copper');
            if (Math.random() < 0.001) context.addLoot('hadean_breathe:raw_platinum');
            if (Math.random() < 0.001) context.addLoot('minecraft:ancient_debris');
        })

    // 主世界：石头 1% 触发加权掉落
    event.addBlockLootModifier('minecraft:stone')
        .apply((context) => {
            let player = context.getPlayer();
            if (!player) return;
            if (player.level.dimension !== 'minecraft:overworld') return;

            if (Math.random() < 0.01) {
                let roll = Math.random() * 230;
                let drop;
                if (roll < 100) {
                    drop = 'minecraft:raw_iron';
                } else if (roll < 140) {
                    drop = 'minecraft:raw_gold';
                } else if (roll < 160) {
                    drop = 'minecraft:diamond';
                } else if (roll < 180) {
                    drop = 'minecraft:emerald';
                } else {
                    drop = 'minecraft:lapis_lazuli';
                }
                context.addLoot(drop);
            }
        })

    // 主世界钓鱼：2% 海王锭、5% 海洋锭，独立计算
    event.addLootTableModifier('minecraft:gameplay/fishing')
        .apply((context) => {
            let player = context.getPlayer();
            if (!player) return;
            if (player.level.dimension !== 'minecraft:overworld') return;

            if (Math.random() < 0.02) {
                context.addLoot('aquaculture:neptunium_ingot');
            }
            if (Math.random() < 0.05) {
                context.addLoot('celestial_core:ocean_ingot');
            }
        })
})
