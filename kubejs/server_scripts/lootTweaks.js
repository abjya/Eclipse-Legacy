// 梦到哪里改哪里
ServerEvents.chestLootTables(event => {
    event.addChest("kubejs:loot_box_1", loot => {
        loot.clearPools();
        loot.addPool(pool => {
            pool.addItem("kubejs:old_disk", 5, [0, 1]); 
            pool.addItem("minecraft:bone",16,[0, 3]);
            pool.addItem("minecraft:bone_meal",16,[0, 3]);
            pool.addItem("minecraft:cobweb",16,[0, 3]);
            pool.addItem("minecraft:vine",16,[0, 3]);
            pool.addItem("minecraft:rotten_flesh",16,[0, 3]);
            pool.addItem("minecraft:glow_berries",16,[0, 3]);
            pool.rolls = [10, 18];
        });
    });
});

LootJS.modifiers((event) => {
    event.addEntityLootModifier('minecraft:warden')
        .apply((context) => {
            let player = context.getPlayer();
            if (player && global.isEquippedHeart(player)) {
                context.addLoot('moonstone:thefruit');
            }
        })
})

LootJS.modifiers((event) => {
    event.addLootTypeModifier(LootType.ENTITY)
        .apply((context) => {
            let entity = context.getEntity();
            if (!entity) return;

            let player = context.getPlayer();
            if (!player) return;

            let typeId = entity.type.toString();

            if (typeId.includes('born_in_chaos') && global.isEquippedSeed(player)) {
                if (Math.random() < 0.35) {
                    context.addLoot('moonstone:nightmare_virus');
                }
            }
            if (typeId.includes('mebahelcreatures') && global.isEquippedHeart(player)) {
                if (Math.random() < 0.5) {
                    context.addLoot('moonstone:thefruit');
                }
            }
            if (typeId.includes('legendary_monsters') && global.isEquippedHeart(player)) {
                if (Math.random() < 0.35) {
                    context.addLoot('kubejs:abyss_fruit');
                }
            }
            if (typeId.includes('mowziesmobs') && global.isEquippedSeed(player)) {
                if (Math.random() < 0.35) {
                    context.addLoot('moonstone:nightmare_origin');
                }
            }
        })
    event.addLootTableModifier('twilightforest:entities/lich')
        .randomChance(0.2)
        .addLoot('celestial_artifacts:nebula_cube')
    event.addLootTableModifier('twilightforest:entities/naga')
        .randomChance(0.2)
        .addLoot('celestial_artifacts:nebula_cube')
    event.addLootTableModifier('twilightforest:entities/lich')
        .apply((context) => {
            let player = context.getPlayer();
            if (player && global.isEquippedSeed(player)) {
                if (Math.random() < 0.2) {
                    context.addLoot('moonstone:nightmare_base_black_eye_red');
                }
            }
        });
    event.addLootTableModifier('twilightfinalexpansion:chests/cube_loot')
        .addLoot('kubejs:revelation_core')
    event.addEntityLootModifier('minecraft:husk')
        .apply((context) => {
            let player = context.getPlayer();
            if (player && player.persistentData.getBoolean('isKilledLich')) {
                if (Math.random() < 0.05) {
                    context.addLoot('celestial_core:light_fragment');
                }
            }
        });
    event.addEntityLootModifier('minecraft:stray')
        .apply((context) => {
            let player = context.getPlayer();
            if (player && player.persistentData.getBoolean('isKilledLich')) {
                if (Math.random() < 0.05) {
                    context.addLoot('celestial_core:light_fragment');
                }
            }
        });
    event.addLootTableModifier('alexscaves:entities/licowitch')
        .apply((context) => {
            let player = context.getPlayer();
            if (player && global.isEquippedSeed(player)) {
                if (Math.random() < 0.15) {
                    context.addLoot('celestial_artifacts:twisted_heart');
                }
            }
        });
})

LootJS.modifiers((event) => {
    event.addLootTableModifier('terramity:blocks/trial_spire_chest_loot')
        .removeLoot('terramity:spire_key')
        .playerPredicate((player) => {
            const server = player.getServer();
            if (!server) return false;
            return server.persistentData.getBoolean('netherUnlocked')
                || server.persistentData.getString('enderWeapon') !== '';
        })
        .addLoot('terramity:spire_key')
    event.addLootTypeModifier(LootType.ENTITY)
        .removeLoot('terramity:spire_key')
    event.addLootTypeModifier(LootType.CHEST)
        .removeLoot('moonstone:thefruit')
        .removeLoot('celestial_artifacts:sands_talisman')
        .removeLoot('moonstone:luck_ring')
        .removeLoot('celestial_artifacts:red_ruby_bracelet')
        .removeLoot('moonstone:evil_mob')
        .removeLoot('moonstone:greedamout')
        .removeLoot('celestial_artifacts:demon_heart')
        .removeLoot('celestial_artifacts:heart_of_revenge')
        .removeLoot('terramity:lucky_dice')
        .removeLoot('terramity:die_of_revival')
        .removeLoot('celestial_artifacts:spirit_arrow_bag')
        .removeLoot('celestial_artifacts:spirit_necklace')
        .removeLoot('celestial_artifacts:spirit_crown')
        .removeLoot('celestial_artifacts:spirit_bracelet')
        .removeLoot('celestial_artifacts:fang_necklace')
        .removeLoot('born_in_chaos_v1:dark_upgrade')
        .removeLoot('terramity:ruby')
        .removeLoot('hadean_breathe:enforcer_hood')
        .removeLoot('hadean_breathe:enforcer_chestplate')
        .removeLoot('hadean_breathe:enforcer_leggings')
        .removeLoot('hadean_breathe:enforcer_boots')
        .removeLoot('tarotcards:temperance')
        .removeLoot('tarotcards:the_chariot')
        .removeLoot('tarotcards:the_emperor')
        .removeLoot('tarotcards:the_empress')
        .removeLoot('tarotcards:the_fool')
        .removeLoot('tarotcards:the_hierophant')
        .removeLoot('tarotcards:the_high_priestess')
        .removeLoot('tarotcards:the_magician')
        .removeLoot('tarotcards:wheel_of_fortune')
    event.addLootTypeModifier(LootType.ENTITY)
        .removeLoot('born_in_chaos_v1:dark_upgrade')
    event.addEntityLootModifier('terramity:gob')
        .randomChance(0.5)
        .addLoot('kubejs:goblin_coin')
    event.addEntityLootModifier('terramity:gob')
        .randomChance(0.7)
        .addLoot('kubejs:goblin_coin')
    event.addEntityLootModifier('kubejs:void_eye')
        .addLoot('kubejs:void_core')
    event.addEntityLootModifier('terramity:gob')
        .addLoot('kubejs:goblin_coin')
    event.addEntityLootModifier('cataclysm:ancient_remnant')
        .randomChance(0.1)
        .addLoot('celestial_artifacts:sands_talisman')
    event.addEntityLootModifier('cataclysm:ignis')
        .randomChance(0.45)
        .addLoot('celestial_artifacts:red_ruby_bracelet')
    event.addEntityLootModifier('cataclysm:ignis')
        .randomChance(0.2)
        .addLoot('celestial_artifacts:nebula_cube')
    event.addEntityLootModifier('cataclysm:netherite_monstrosity')
        .randomChance(0.2)
        .addLoot('celestial_artifacts:nebula_cube')
    event.addEntityLootModifier('kubejs:blight_sovereign')
        .randomChance(0.65)
        .addLoot(LootEntry.of('kubejs:eclipse_fragment', 12))
    event.addEntityLootModifier('kubejs:blight_sovereign')
        .randomChance(0.3)
        .addLoot(LootEntry.of('kubejs:eclipse_fragment', 6))
    event.addEntityLootModifier('terramity:gundalf')
        .addLoot('kubejs:archmage_eye')
    event.addEntityLootModifier('terramity:super_sniffer')
        .addLoot('kubejs:eclipse_blight_olfactory_glands')
    event.addEntityLootModifier('alexscaves:watcher')
        .randomChance(0.2)
        .addLoot('kubejs:fear_fragment')
    event.addEntityLootModifier('cataclysm:ender_guardian')
        .randomChance(0.3)
        .addLoot('born_in_chaos_v1:dark_upgrade')
    event.addEntityLootModifier('cataclysm:ender_guardian')
        .randomChance(0.2)
        .addLoot('celestial_artifacts:nebula_cube')
    event.addEntityLootModifier('terramity:trial_guardian')
        .randomChance(0.3)
        .addLoot('born_in_chaos_v1:dark_upgrade')
    event.addLootTableModifier('twilightforest:entities/hydra')
        .randomChance(0.5)
        .addLoot('iceandfire:hydra_fang')
    event.addLootTableModifier('twilightforest:entities/ur_ghast')
        .apply((context) => {
            let player = context.getPlayer();
            if (player && global.isEquippedHeart(player)) {
                if (Math.random() < 0.2) {
                    context.addLoot('celestial_artifacts:heart_of_revenge');
                }
            }
        })
    event.addLootTypeModifier(LootType.ENTITY)
        .apply(context => {
            let server = context.server;
            if (!server) return;

            if (server.persistentData.getString('currentEvent') !== 'pastEcho') return;

            if (Math.random() < 0.35) {
                context.addLoot('kubejs:contribution_point');
            }
        })
    event.addLootTypeModifier(LootType.CHEST)
        .apply(context => {
            let server = context.server;
            if (!server) return;

            if (server.persistentData.getString('currentEvent') !== 'pastEcho') return;

            if (Math.random() < 0.5) {
                context.addLoot('kubejs:goblin_coin');
            }
        })
})

// 高原首领
EntityEvents.death('twilightfinalexpansion:lord_of_plateau', event => {
    let killer = event.source.actual;
    if (!killer || !killer.isPlayer()) return;

    let effects = killer.getActiveEffects();
    let badCount = 0;
    let entity = event.entity;
    const x = entity.x;
    const y = entity.y + 0.5;
    const z = entity.z;
    const itemId = 'moonstone:nightmare_base_black_eye_heart';
    const count = 1;

    effects.forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            badCount++;
        }
    });
    
    if (Math.random() < 0.05 * badCount) {
        entity.level.server.runCommandSilent(`summon minecraft:item ${x} ${y} ${z} {Item:{id:"${itemId}",Count:${count}b}}`);
    }
});

// 凋灵
EntityEvents.death('minecraft:wither', event => {
    let killer = event.source.actual;
    if (!killer || !killer.isPlayer()) return;

    let effects = killer.getActiveEffects();
    let badCount = 0;
    let entity = event.entity;
    const x = entity.x;
    const y = entity.y + 0.5;
    const z = entity.z;
    const itemId = 'celestial_core:pure_nether_star';
    const count = 1;

    effects.forEach(effect => {
        if (global.isHarmfulEffect(effect)) {
            badCount++;
        }
    });

    if (badCount < 5) return;
    
    if (Math.random() < 0.2) {
        entity.level.server.runCommandSilent(`summon minecraft:item ${x} ${y} ${z} {Item:{id:"${itemId}",Count:${count}b}}`);
    }
});

// 神化boss和精英怪掉巫术碎片
EntityEvents.death(event => {
    let entity = event.entity;
    const itemId = 'kubejs:wizard_fragment';

    if (!entity.nbt.getCompound('ForgeData').getString('apoth.rarity') && !entity.persistentData.getBoolean('isBlight')) return;

    const x = entity.x;
    const y = entity.y + 0.5;
    const z = entity.z;
    const count = 1;

    if (Math.random() < 0.4) {
        entity.level.server.runCommandSilent(`summon minecraft:item ${x} ${y} ${z} {Item:{id:"${itemId}",Count:${count}b}}`);
    }
})

// 亡灵勋章
EntityEvents.death(event => {
    let killer = event.source.actual;
    let entity = event.entity;
    if (!killer || !entity || !killer.isPlayer()) return;

    if (!entity.isUndead()) return;
    killer.persistentData.putInt('undeadCount', killer.persistentData.getInt('undeadCount') + 1);
    
    const x = entity.x;
    const y = entity.y + 0.5;
    const z = entity.z;
    const count = 1;
    const itemId = 'moonstone:badgeofthedead';
    if (killer.persistentData.getInt('undeadCount') >= 1000) {
        killer.persistentData.putInt('undeadCount', 0)
        entity.level.server.runCommandSilent(`summon minecraft:item ${x} ${y} ${z} {Item:{id:"${itemId}",Count:${count}b}}`);
    }
})

// 心之碎片
EntityEvents.death('minecraft:villager', event => {
    let entity = event.entity;
    let source = event.source.getType();
    const x = entity.x;
    const y = entity.y + 0.5;
    const z = entity.z;
    const count = 1;
    const itemId = 'celestial_core:heart_fragment'
    if (source.includes('explosion')) {
        entity.level.server.runCommandSilent(`summon minecraft:item ${x} ${y} ${z} {Item:{id:"${itemId}",Count:${count}b}}`);
    }
})

const LORE_BOOK_IDS = {
    "似乎是从研究所里带出的笔记": "kubejs:lore_research_notes",
    "破损的城墙日志": "kubejs:lore_wall_log",
    "“异端“的学术笔记": "kubejs:lore_heretic_notes",
    "一位士兵的家书": "kubejs:lore_soldier_letter",
    "北境某城铁匠的信件": "kubejs:lore_blacksmith_letter",
    "“绝唱”": "kubejs:lore_last_chant",
    "医疗兵的前线日志": "kubejs:lore_medic_log",
    "密信": "kubejs:lore_secret_letter",
    "我非要在封面上写点什么吗": "kubejs:lore_deserter_note",
    "“绝唱“·二": "kubejs:lore_last_chant_two",
    "神秘快餐店点菜单": "kubejs:lore_fastfood_menu",
    "某工程师发往上级的技术笔记": "kubejs:lore_engineer_notes",
    "年轻贵族的情书": "kubejs:lore_noble_love_letter",
    "航海日志": "kubejs:lore_captain_log"
}
function loreBook(title, author, pages) {
    let id = LORE_BOOK_IDS[title]
    if (id) return Item.of(id)
    return Item.of('minecraft:written_book', {
        title: title,
        author: author,
        pages: pages.map(p => JSON.stringify({ text: p }))
    })
}

LootJS.modifiers(event => {
    event.addLootTableModifier("terramity:chests/overgrown_facility_loot")
        .randomChance(0.25)
        .addLoot(loreBook("似乎是从研究所里带出的笔记", "无名研究员", [
            "被影子吞噬：受到外界影响的主要症状，会让人变得十分虚弱。\n锚点庇护：能够有效增强攻击力和恢复能力，同时对影蚀的侵染有抵御作用。\n影蚀抗性：类似锚点庇护，不过并没有提升体质的功效。\n黑暗之力：完全基于巫术学的效果，能够让任何生物变得更加强大，并提高恢复能力。\n命运之触：使攻击后额外施加触及灵魂的攻击。\n魔力增强：能够让所有魔法的效用增加，对于基于巫术的生物还",
            "有额外提升。\n终有一死：让任何生命变得极度脆弱。\n虚空灼烧：暂无法知晓来源，但受到此效果附着的生物都会不断受到可观的伤害。"
        ]))
    event.addLootTableModifier("mebahelcreaturesdraugr:chests/draugr_fort_common")
        .randomChance(0.25)
        .addLoot(loreBook("破损的城墙日志", "城墙守军", [
            "具体日期：未知\n大概在外墙倒塌后的第五天吧，老实说，墙上的风是越来越冷了，风里还一直有人在聊天。\n外边那些东西，感觉就是以前的僵尸、骷髅什么的，但是总感觉不太一样。\n昨天起雾的时候只有托马斯朝着雾里看了，现在已经被人关在地窖里面了......我早就说过别瞎看....\n城主好像说城防日志得写的书面点，但是他都那么多天没过来了，真的还会管这种东西么。"
        ]))
    event.addLootTableModifier("terramity:chests/infested_lab_loot")
        .randomChance(0.2)
        .addLoot(loreBook("“异端“的学术笔记", "异端学者", [
            "......第203次观测记录。影蚀的扩散速度与生物密度呈正相关。\n简单说：死的人越多，它长得越快。\n这意味着我们每埋葬一具尸体本质上都在喂养它。\n我向议会提议焚毁所有遗体。他们拒绝了。他们说“这不符合传统”。\n传统。传统让我们走到了今天这一步。\n......\n更正，现在整个世界已被完全侵蚀，希望灾后能有人看到我的先",
            "见之明吧，呵呵。"
        ]))
    event.addLootTableModifier("cataclysm:chests/frosted_prison_treasure")
        .randomChance(0.3)
        .addLoot(loreBook("一位士兵的家书", "无名士兵", [
            "父亲：\n将军今天和我们闲聊的时候提到我们守不住了。\n一开始我觉得他只是在开玩笑，但其实监牢里面的墓碑从好多天前起就已经在蠢蠢欲动了。\n反正也不是第一次了，希望我能活着回去见你们吧。\n（后面的字迹无法辨认）"
        ]))
    event.addLootTableModifier("cataclysm:chests/frosted_prison_treasure")
        .randomChance(0.2)
        .addLoot(loreBook("北境某城铁匠的信件", "北境铁匠", [
            "“根本就没有这种材料......”\n我这样跟他说的时候，那个刚才还趾高气扬的将军，马上就蔫了。\n他说他是从苦寒监牢里逃出来的，想让我给他打一套新盔甲。\n可现在的戈伯储备根本不够用。\n而且，不用教会那些法子的话，怎么可能抑制他身上的黑块？\n真是莫名其妙。\n对了，我老婆以前往监牢旁边运过物资，可别搞得和这个糙汉一样一身黑啊......"
        ]))
    event.addLootTableModifier("mowziesmobs:chests/monastery_chest")
        .randomChance(0.2)
        .addLoot(loreBook("“绝唱”", "无名修士", [
            "主啊，我们在深渊的边缘向你呼求。\n影蚀不区分善恶，不宽恕罪人，不接受祈祷。\n我们曾以为你是唯一的真神。现在我们知道了，你只是另一个影子。\n但这没关系。我仍然在这里。我仍然点着蜡烛。\n只要有一个人还在祷告，这里就还有光。\n哪怕那只是烛火。"
        ]))
    event.addLootTableModifier("mebahelcreaturesdraugr:chests/draugr_fort_common")
        .randomChance(0.2)
        .addLoot(loreBook("医疗兵的前线日志", "医疗兵", [
            "以后就随手记了，前线实在是太忙了。\n今天接手了大概二十多个病人，没有一个是因为机械原因伤到的，救都救不回来。\n所以还是改一下吧，今天埋了二十多个，隔壁棚应该埋了有六十多个。这日子什么时候是个头呢。\n还是来点仪式感吧，万一明天就死了呢。\nxx年xx月xx日\n北境防线，3号高地剩余士兵人数及姓名：",
            "1人\n姓名：Lydia Cole"
        ]))
    event.addLootTableModifier("terramity:chests/overgrown_facility_loot")
        .randomChance(0.15)
        .addLoot(loreBook("密信", "教会密使", [
            "致所有区域总督及教会诸同僚：\n关于“虚空之眼”的真相，切勿传播。\n它是一个错误。一个我们创造的错误。\n如果我们没能封印它，至少确保没人知道是我们做的。\n这是命令。焚毁此信。"
        ]))
    event.addLootTableModifier("legendary_monsters:chests/collapsed_kingdom_basic_loot_table")
        .randomChance(0.25)
        .addLoot(loreBook("我非要在封面上写点什么吗", "无名逃兵", [
            "虽然我是个逃兵，但反正现在也难逃一死了，要是有谁看得到我写的东西的话，死了之后来跟我说一声。\n这个叫什么影蚀的东西，有的人是能抵抗它的，但这种人一般都比较虚弱。\n我兄弟就是这种，他现在已经被碎尸待在不知道哪个混蛋的肚子里了。\n至少他不会像我一样变成同样的怪物。\n"
        ]))
    event.addLootTableModifier("mowziesmobs:chests/monastery_chest")
        .randomChance(0.2)
        .addLoot(loreBook("“绝唱“·二", "无名诗人", [
            "我曾为国王谱写颂歌，为春天细究十四行诗，为爱情定格韵脚。\n现在我为灰烬写、为沉默写、为那些来不及说的再见写。\n影蚀不懂诗歌、它不懂韵律、不懂隐喻、不懂美。\n但这没关系，诗本来就不是写给胜利者的。\n诗是写给人的。"
        ]))
    event.addLootTableModifier("farmersdelight:chests/fd_village_butcher")
        .randomChance(0.2)
        .addLoot(loreBook("神秘快餐店点菜单", "KDJ 店员", [
            "时间：xx年xx月xx日\nKDJ快餐\n-------------------\n原味吮指鸡 x1\n香辣鸡腿堡 x20\n蚀巢虫肉块 x3\n-------------------\n原价：50\n实付：0\n流水变动失败，请检查店面情况\n工号：414137168"
        ]))
    event.addLootTableModifier("terramity:chests/overgrown_facility_loot")
        .randomChance(0.25)
        .addLoot(loreBook("某工程师发往上级的技术笔记", "工程师 D.", [
            "7号营地技术笔记\n本日第三次\n记录者：D.\n锚点采用B通用方法部署失败，推测是地区影蚀浓度过高导致，请求尽快派更多技术人员来处理。\n修改：建议优先派遣武装人员。\n二改：已经不需要派遣人手了，祝你们好运。"
        ]))
    event.addLootTableModifier("cataclysm:chests/acropolis_treasure")
        .randomChance(0.25)
        .addLoot(loreBook("年轻贵族的情书", "年轻贵族", [
            "亲爱的阿尔弗雷德：\n父亲说我不能再见你了。他说影蚀正在吞噬城外的村庄，我们不能再“浪费时间为爱情写诗”。\n我不知道影蚀是什么。我只知道没有你，我的世界已经在末日里了。\n如果你活着，来找我，我在北塔最高的窗户旁等你。\n我会一直点着蜡烛，直到蜡烛烧完，我会再点一根，希望你能出现。\n我等你，拜托了。"
        ]))
    event.addLootTableModifier("shellbound_for_airship:chests/ship3")
        .randomChance(0.3)
        .addLoot(loreBook("航海日志", "船长", [
            "今天的浪还挺小的，没什么风。说到这个，这群人到底在背着我干什么？为什么大副每天都向我报告说有人把肉往海里丢？\n我真得去看看了，不过得先向上面汇报一下今天的情况。\n......\n不管你是谁，现在这艘船已经是我们的地盘了，滚出去！"
        ]))
})

const LORE_NOTE_IDS = {
    "染血的留言": "kubejs:lore_bloody_message",
    "Tom的涂鸦": "kubejs:lore_tom_doodle",
    "被揉烂的纸团": "kubejs:lore_crumpled_paper"
}
function loreNote(name, lines) {
    let id = LORE_NOTE_IDS[name]
    if (id) return Item.of(id)
    return Item.of('minecraft:paper', {
        display: {
            Name: JSON.stringify({ text: name, italic: false }),
            Lore: lines.map(l => JSON.stringify({ text: l, italic: true, color: 'dark_gray' }))
        }
    })
}

LootJS.modifiers(event => {
    event.addLootTableModifier("kubejs:chests/loot_box_1")
        .randomChance(0.3)
        .addLoot(loreNote("染血的留言", [
            "“妈妈出去找一下爸爸，你在家里好好吃饭，好好睡觉，别惹叔叔生气。”",
            "“也不知道外面这么乱你爸爸去哪了，没一个让人省心的。”",
            "“你要是觉得冷，跟叔叔讲，让他往锚点里面丢点燃料。”"
        ]))
    event.addLootTableModifier("kubejs:chests/loot_box_1")
        .randomChance(0.3)
        .addLoot(loreNote("Tom的涂鸦", [
            "我们今天搬家了！搬到了一个好大好大的地下室！",
            "这里面什么都没有，只有一个小小的会发光的柱子，而且爸爸妈妈不让我动它。",
            "他们好笨啊，我把柱子上面的石头偷走了都没发现哈哈哈"
        ]))
    event.addLootTableModifier("biomeswevegone:chests/village/pumpkin_patch/house")
        .randomChance(0.25)
        .addLoot(loreNote("被揉烂的纸团", [
            "（纸团上有着奇怪的棕色污渍和臭味）",
            "*帝国粗口*老子种了半辈子的地，第一次看见紫的！*帝国粗口*",
            "赶紧回来帮忙看看什么情况，这地都没法种了！"
        ]))
})
