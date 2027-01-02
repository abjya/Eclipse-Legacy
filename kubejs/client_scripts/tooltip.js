ItemEvents.tooltip(event => {
    event.add('minecraft:gunpowder', [
        Text.of('§7丢入火中产生烈焰粉。')
    ])
    event.add(/.*_etching*./, [
        Text.of('§7所有刻蚀板均只可以制作获得，无法再通过其他方式获得。')
    ])
    event.add('iceandfire:siren_tear', [
        Text.of('§7丢入火中产生恶魂之泪，注意，恶魂之泪可被火烧掉。')
    ])
    event.add('minecraft:phantom_membrane', [
        Text.of('§7被闪电击中时变为飞升之翼。')
    ])
    event.add('celestial_core:soaring_wings', [
        Text.of('§7可合成')
    ])
    event.add('gobber2:gobber2_glass_nether', [
        Text.of('§c在进入下界前就可制作，和进入下界的方法也密不可分。')
    ])
    event.add('moonstone:evilcandle', [
        Text.of('§7可在箱子中找到')
    ])
    event.add('terramity:iridescent_shard', [
        Text.of('§7在背包中拿起它右键消耗一个并将可涂装的枪械涂装为对应的样式，再次右键恢复。')
    ])
    event.add('mowziesmobs:naga_fang', [
        Text.of('§7击杀暮色森林的娜迦也可获得。')
    ])
    event.add('terramity:archangel_halo', [
        Text.of('§7只有击杀德天使可以获得。'),
        Text.of('§7处于空中时，每秒恢复1%生命值。')
    ])
    event.addAdvanced('kubejs:eclipse_cata', (item, advanced, text) => {
        if (!event.isShift() && !event.isAlt()) {
            text.add(1, Text.gold('七个刻蚀板合为一体后，你已触及到影蚀意志的尽头。'))
            text.add(2, Text.gold('按下 [Shift] 查看灾厄系效果，按下 [Alt] 查看影蚀系效果'))
        }
        if (event.isShift()) {
            while (text.size() < 2) text.add(Text.of(''))
            if (text.size() > 2) text.remove(2)

            text.add(2, Text.of('混沌：攻击你的生物与你的生命值百分比之差的绝对值越大，你受到的伤害越低，至多降低§e60%§r。').darkPurple().bold(true).italic(true))
            text.add(3, Text.of('始源：你每多装备一个刻蚀板，造成伤害提高§e10%§r。').darkPurple().bold(true).italic(true))
            text.add(4, Text.of('生命：对于最大生命值大于你的生物，获得§e20%§r造成伤害提高，每多出1点生命值提高§e0.01%§r；对于最大生命值小于你的生物，获得§e50%§r造成伤害提高。').darkPurple().bold(true).italic(true))
            text.add(5, Text.of('真理：受到伤害时根据你背包中的影蚀碎片数量，每1个获得§e0.5%§r伤害减免，最大§e50%§r。').darkPurple().bold(true).italic(true))
            text.add(6, Text.of('欲望：拾取任意物品时获得§e30§r秒黑暗之力II。').darkPurple().bold(true).italic(true))
            text.add(7, Text.of('虚无：造成的虚空伤害提高§e10%§r。').darkPurple().bold(true).italic(true))
            text.add(8, Text.of('终焉：攻击你的生物在接下来一次回复生命时会为你回复§e20%§r此回复量的生命值。').darkPurple().bold(true).italic(true))
        } else if (event.isAlt()) {
            while (text.size() < 2) text.add(Text.of(''))
            if (text.size() > 2) text.remove(2)
            text.add(2, Text.of('侵蚀之种：拥有§e命定之触§r时，每个负面效果提高5%其伤害。').darkPurple().bold(true).italic(true))
            text.add(3, Text.of('吞噬之核：拥有§e命定之触§r时，每损失1%生命提高1%其伤害。').darkPurple().bold(true).italic(true))
        }
    })
    event.add(/.*alex_caves_dimensions:*./, [
        Text.of('§7在流浪琴师处可购买。')
    ])
    event.add('cataclysm:void_jaw', [
        Text.of('§7击杀末影甲虫可获得，主要生成于废弃堡垒内。')
    ])
    event.addAdvanced('terramity:spire_key', (item, advanced, text) => {
        text.add(3, Text.of('§7解锁地狱后才可开出。'))
    })
    event.add('moonstone:soul_apple', [
        Text.of('§7可重复食用，但饰品栏不会增加。')
    ])
    event.add(/.*_gnome_hat_helmet*./, [
        Text.of('§7地精帽子可用钻石与地精交易获得。'),
        Text.of('§7使用下界戈伯团右键地精雕像即可召唤一只地精，地精不会自然生成。')
    ])
    event.add('moonstone:nightmarewater', [
        Text.of('&u手持可饮用。'),
        Text.of('&u如果触及了深渊的力量，则饮用后获得60秒的生命恢复III，抗性提升II，急迫III，力量II，抗火，伤害吸收III，水下呼吸，速度II。以及大量负面状态。'),
        Text.of('&u如果没有深渊的力量强行服用，则只会获得负面效果。')
    ]);
    event.add('moonstone:nightmare_base_redemption_deception', [
        Text.of('§7可能有bug。')
    ])
    event.add('moonstone:nightmare_base_redemption_down_and_out', [
        Text.of('&u由于噩梦基座已经在历史中丢失，此遗物获得了额外的力量：'),
        Text.of('&u增加10%最大生命值，10%攻击伤害，触发暴击时，强制削减对方等同于此次攻击伤害20%的生命值。'),
        Text.of('&u注意，使用此饰品可能无法达成某些掉落物条件（例如持有特定武器）')
    ])
    event.add('moonstone:nightmare_base_reversal_mysterious', [
        Text.of('&u由于噩梦基座已经在历史中丢失，此遗物获得了额外的力量：'),
        Text.of('&u神化暴击率和暴击伤害分别提高5%和10%，并使你对影蚀生物的伤害提高10%。')
    ])
    event.add('moonstone:nightmare_base_black_eye_red', [
        Text.of('§4佩戴侵蚀之种时击杀巫妖有20%概率获得。')
    ])
    event.add('celestial_artifacts:heart_of_revenge', [
        Text.of('§7佩戴吞噬之核时击杀暮初恶魂有20%概率获得。')
    ])
    event.add('moonstone:tricky_puppets', [
        Text.of('§4前期开荒非常有用。')
    ])
    event.add('moonstone:nightmare_base_black_eye_heart', [
        Text.of('§4击杀高原首领时，身上每有一个负面效果就多5%掉落此遗物的概率。')
    ])
    event.add('tarotcards:the_hierophant', [
        Text.of('§c拾取经验球时，有30%概率拾取失败。')
    ])
    event.add('tarotcards:the_high_priestess', [
        Text.of('§c拾取经验球时，有20%使获得的经验值减半。')
    ])
    event.add('tarotcards:temperance', [
        Text.of('§c受到伤害提高5%。')
    ])
    event.add('tarotcards:the_chariot', [
        Text.of('§c获得持续的饥饿I效果。')
    ])
    event.add('tarotcards:the_magician', [
        Text.of('§c当你手持的物品损坏时，你的全身盔甲都将扣除100点耐久值，此效果不会毁坏你的盔甲。')
    ])
    event.add('tarotcards:wheel_of_fortune', [
        Text.of('§c发动攻击时有5%概率失败。')
    ])
    event.add('tarotcards:tarot_deck', [
        Text.of('§e塔罗牌组不再能使放入其中的塔罗牌生效。'),
        Text.of('§e因此你会获得三个祝福')
    ])
    event.add('alexscaves:dark_tatters', [
        Text.of('§7击杀地底异教徒、窥心者可获得。')
    ])
    event.add('moonstone:nightmare_base_start_pod', [
        Text.of('&u每次复活后都将获得二十分钟的影蚀抗性。')
    ])
    event.add('moonstone:nightmare_base_start_power', [
        Text.of('&u侵蚀指数大于于或等于+0.5时，最终伤害提高60%。'),
        Text.of('&u所有正面药水效果（包括抗性提升）等级变为1，且等级保持相同。'),
        Text.of('&u佩戴时，你获得过的所有负面效果都会被记录下，每获得过（无需持续）两个不重复的负面效果，你身上的正面效果（不包括抗性提升）等级+1')
    ])
    event.add('cataclysm:chitin_claw', [
        Text.of('§7在卫城中击杀位于斯库拉旁边区域的巨钳守卫获得。')
    ])
    event.add('moonstone:wolf', [
        Text.of('§4佩戴时，如果你造成了暴击，此次暴击的最终倍率会降低20%。')
    ])
    event.add('moonstone:killer', [
        Text.of('&u对敌人造成伤害后，若敌人生命值低于你的当前生命值，强制削减其1%的生命值并降低其2%最大生命值。'),
        Text.of('&u此效果对玩家无效。'),
        Text.of('&u同时佩戴终结者头骨和毁灭者徽章时，对任何生物的最终伤害提高10%，且造成伤害的0.8%用于治疗自身，此效果至少回复1点生命值。')
    ])
    event.add('celestial_core:death_essence', [
        Text.of('§7可制作')
    ])
    event.add('celestial_artifacts:destroyer_badge', [
        Text.of('§7同时佩戴终结者头骨和毁灭者徽章时，对任何生物的最终伤害提高10%，且造成伤害的0.8%用于治疗自身，此效果至少回复1点生命值。')
    ])
    event.add('moonstone:badgeofthedead', [
        Text.of('§7可在箱子中找到，击杀1000个亡灵生物后也可获得，需注意影蚀生物不属于亡灵。')
    ])
    event.add('celestial_artifacts:sacrificial_object', [
        Text.of('§7同时佩戴古代殉葬品和不死者护符/焦点围巾时，受到的最终伤害降低5%')
    ])
    event.add('moonstone:max_blood_cube', [
        Text.of('§7无法获取')
    ])
    event.add('celestial_artifacts:twisted_heart', [
        Text.of('§7原获取方式已禁用'),
        Text.of('§7佩戴侵蚀之种击杀甘草女巫有15%概率获得。')
    ])
    event.add('moonstone:nightmareeye', [
        Text.of('§4只有开局选择吞噬之核才能获得。')
    ])
    event.add('moonstone:thefruit', [
        Text.of('§7佩戴吞噬之核杀死尸鬼（mebahelcreaturesdraugr模组）有50%概率掉落，此外，监守者也必定掉落。')
    ])
    event.add('moonstone:nightmare_virus', [
        Text.of('§7佩戴侵蚀之种杀死生于混沌的生物（born in chaos模组）有35%概率掉落。')
    ])
    event.add('moonstone:nightmaremoai', [
        Text.of('§4拾取经验球后的5秒内受到伤害降低10%。')
    ])
    event.add('moonstone:nightmare_heart', [
        Text.of('§4深渊立方会持续对周围一定范围内的生物造成伤害')
    ])
    event.add('moonstone:nightmarecharm', [
        Text.of('&u佩戴时，每7秒生成一个无经验经验球在你所在的位置。'),
        Text.of('&u拾取任何经验球后均可获得0.5秒无敌。')
    ])
    event.add('moonstone:diemug', [
        Text.of('§7可在箱子中找到')
    ])
    event.add('moonstone:greedamout', [
        Text.of('§7与另外两色符石不同，此符石不可在箱子中被找到。')
    ])
    event.add('moonstone:rage_eye', [
        Text.of('§4可在箱子中找到'),
        Text.of('§4⚠⚠⚠注意！不建议接受了吞噬之核的玩家用它来合成七星炼体决！')
    ])
    event.add('moonstone:at_a_book', [
        Text.of('§1佩戴时会不断进行修炼，随等阶提升属性，有上限。')
    ])
    event.add('moonstone:nightmarerotten', [
        Text.of('&u当你攻击敌人时，有（敌人身上负面效果数量 + 20）%的概率为其附加一层持续5秒的“枯朽”，最多达到4层。'),
        Text.of('§c枯朽：每层减少20%抗性，护甲，治疗和5%的的伤害，移速，攻速')
    ])
    event.add('celestial_core:virtual_gold_nugget', [
        Text.of('§7将金块丢入火中也有30%概率转化'),
        Text.of('§4不要一次性把大量金块丢进去！有可能全部烧掉！')
    ])
    event.add('moonstone:nightmare_orb', [
        Text.of('§4能够加强窥眸者的暗染之眼。')
    ])
    event.add('moonstone:nightmare_cube', [
        Text.of('&u若同时佩戴了共鸣者法球，那么在造成伤害的0.5秒内若敌人再次受到伤害会被强制扣除50 + 装备者攻击伤害点生命值并进入3秒冷却。')
    ])
    event.add('alexscaves:raw_scarlet_neodymium', [
        Text.of('§7可在磁场洞穴挖到对应节点，也可在箱子中获得。')
    ])
    event.add('alexscaves:raw_azure_neodymium', [
        Text.of('§7可在磁场洞穴挖到对应节点，也可在箱子中获得。')
    ])
    event.add('legendary_monsters:corrupted_soul', [
        Text.of('§7击杀堕落圣骑可获得')
    ])
    event.add('moonstone:killer', [
        Text.of('§7可通过§5影蚀叩问§7制作。')
    ])
    event.add('moonstone:nightmare_base_start_power', [
        Text.of('§7既可合成也可通过§5影蚀叩问§7制作。')
    ])
    event.add('celestial_artifacts:cursed_totem', [
        Text.of('§7既可合成也可通过§5影蚀叩问§7制作。')
    ])
    event.add('moonstone:ring', [
        Text.of('§7既可合成也可通过§5影蚀叩问§7制作。')
    ])
    event.add('celestial_artifacts:titan_scabbard', [
        Text.of('§7接受了吞噬之核后可通过§5影蚀叩问§7制作出更强力的版本，详见任务描述。')
    ])
    event.add('celestial_artifacts:lock_of_abyss', [
        Text.of('§7既可合成也可通过§5影蚀叩问§7制作。')
    ])
    event.add('moonstone:nightmarewater', [
        Text.of('§4佩戴时获得常驻的魔力耗尽、狱火、抗火。'),
        Text.of('§7既可合成也可通过§5影蚀叩问§7制作。')
    ])
    event.add('celestial_artifacts:hidden_bracelet', [
        Text.of('§7可能使部分怪物脱战。')
    ])
    event.add('celestial_core:light_fragment', [
        Text.of('§7击杀巫妖后也有5%的概率在击杀尸壳时掉落，和上述掉落独立计算。')
    ])
    event.add('celestial_core:midnight_fragment', [
        Text.of('§7击杀巫妖后也有5%的概率在击杀流浪者时掉落，和上述掉落独立计算。')
    ])
    event.add('celestial_core:heart_fragment', [
        Text.of('§7村民被爆炸类伤害击杀时必定掉落。')
    ])
    event.addAdvanced("tacz:modern_kinetic_gun",(item,advanced,text)=>{
        if (item.nbt.getString('wComponent') == '' || !item.nbt.getString('wComponent')) {
            text.add(1,Text.darkPurple("§l| 若装配了巫术组件，会显示在此处"))
        } else {
            text.add(1,Text.darkPurple("§l| " + item.nbt.getString('wComponent')))
        }
    })
    event.addAdvanced("kubejs:magic_carrier",(item,advanced,text)=>{
        if (item.getOrCreateTag().getString('wComponent') == '' || !item.nbt.getString('wComponent')) {
            text.add(1,Text.darkPurple("§l| 若负载了巫术，这里会显示"))
        } else {
            text.add(1,Text.darkPurple("§l| " + item.nbt.getString('wComponent')))
        }
    })
    event.addAdvanced('celestial_artifacts:cursed_talisman', (item, advanced, text) => {
        let player = Client.player;

        let armorLst = [player.getHeadArmorItem(), player.getChestArmorItem(), player.getLegsArmorItem(), player.getFeetArmorItem()];
        let totalDurability = 0;
        armorLst.forEach(armor => {
            if (!armor.isEmpty() && armor.isDamageableItem()) {
                totalDurability += (armor.maxDamage - armor.damageValue);
            }
        });

        let progress = Math.min(totalDurability / 2000, 1);
        let reduction = (0.2 * progress * 100).toFixed(1); // 减免百分比

        text.add(Text.of('§5你的装备当前的总耐久越高，最终伤害减免就越高，最多达到20%。'));
        text.add(Text.of('§5达到20%时，每次受击你将获得额外的5秒力量V效果。'));
        text.add(Text.of('§9当前的伤害减免：' + reduction + '%'));
    })
    event.addAdvanced('moonstone:nightmare_base_start_power', (item, advanced, text) => {
        let benelvl = 0;
        if (item.nbt && item.nbt.contains('benelvl')) {
            benelvl = item.nbt.getInt('benelvl');
        }
        const displayLevel = benelvl + 1;
        text.add(Text.of('§9当前正面效果等级：' + displayLevel));
    })
    event.add('celestial_artifacts:leech_scabbard', [
        Text.of('§7可在大型沉船中找到，接受吞噬之核后也可以制作获得。')
    ])
    event.add('celestial_artifacts:deer_inscribed_amulet', [
        Text.of('&q受到致命伤害时规避该伤害并立即回复2点生命值然后获得2秒抗性提升II，此效果有120秒冷却。'),
        Text.of('&q每次死亡后重置冷却。')
    ])
    event.add('celestial_artifacts:yellow_duck', [
        Text.of('§7我保留了它的配方，这样你才知道这东西到底有没有用。')
    ])
    event.add('celestial_artifacts:demon_curse', [
        Text.of('§7击杀凋灵前也可制作'),
        Text.of('§4不要在再生力较低的情况下佩戴，会只有负面效果。')
    ])
    event.add('celestial_artifacts:holy_sword', [
        Text.of('§c受到伤害时：'),
        Text.of('§c-若此次伤害的120%大于你最大生命值的5%，降低20%受到伤害；'),
        Text.of('§c-若第一条不满足，则如果此次伤害的120%大于你最大生命值的3%，降低10%受到伤害；'),
        Text.of('§c-若均不满足，此次受到的伤害提高20%')
    ])
    event.add('explorerscompass:explorerscompass', [
        Text.of('§7可以定位结构和群系。')
    ])
    event.add('celestial_artifacts:netherite_ring', [
        Text.of('§7身处暮色森林时也有伤害减免效果。'),
        Text.of('§7抗火效果能够使你免疫九头蛇的大部分伤害。')
    ])
    event.add('celestial_artifacts:spirit_arrow_bag', [
        Text.of('§2每多佩戴一件此套装中的遗物，子弹伤害提高10%。'),
        Text.of('§8亚尔夫海姆怎么不能有现代科技？')
    ])
    event.add('celestial_artifacts:spirit_necklace', [
        Text.of('§2每多佩戴一件此套装中的遗物，子弹伤害提高10%。'),
        Text.of('§8亚尔夫海姆怎么不能有现代科技？')
    ])
    event.add('celestial_artifacts:spirit_crown', [
        Text.of('§2每多佩戴一件此套装中的遗物，子弹伤害提高10%。'),
        Text.of('§8亚尔夫海姆怎么不能有现代科技？')
    ])
    event.add('celestial_artifacts:spirit_bracelet', [
        Text.of('§2每多佩戴一件此套装中的遗物，子弹伤害提高10%。'),
        Text.of('§8亚尔夫海姆怎么不能有现代科技？')
    ])
    event.add(/.*pixie_jar_(?!empty).*/, [
        Text.of('§7使用广口瓶抓捕小精灵获得。')
    ])
    event.addAdvanced('celestial_artifacts:abyss_core', (item, advanced, text) => {
        let mult = item.getOrCreateTag().getFloat('CurrentMuilt')
        let addmult = 0
        if (mult) {
            addmult = (item.getOrCreateTag().getFloat('CurrentMuilt') - 1) * 100
        }
        
        text.add(3, Text.of('&q同时佩戴此遗物和深渊之锁/深渊意志徽章时，你的生命值越低，会同时提高你受到的伤害和治疗量。'))
        text.add(4, Text.of('&q最大提高20%。'))
        text.add(5, '§3当前提高系数：' + addmult.toFixed(1) + '%')
    })
    event.add('celestial_artifacts:red_ruby_bracelet', [
        Text.of('§7焰魔有45%的概率掉落。')
    ])
    event.add('celestial_artifacts:charming_bracelet',[
        Text.of('§7接受吞噬之核后也可以制作获得。')
    ])
    event.add('celestial_artifacts:nebula_cube', [
        Text.of('§7满足刻蚀板条件掉落仍然生效。'),
        Text.of('§7击杀第二章任何主线boss均有35%概率获得，接受吞噬之核后也可制作。')
    ])
    event.add('mebahelcreaturesdraugr:stalhrim', [
        Text.of('§7可以在尸鬼相关遗迹中找到。')
    ])
    event.add('born_in_chaos_v1:magical_holiday_candy', [
        Text.of('§7击杀南瓜领主可获得。')
    ])
    event.addAdvanced(/.*born_in_chaos_v1:nightmare_mantleofthe_night_*./, (item,advanced,text)=>{
        text.add(Text.gold("按住 [Shift] 查看额外套装效果"))
        if (event.isShift()){
            text.remove(1)
            text.remove(1)
            text.add(Text.of('&u* 痛苦反哺：每次攻击敌人时，自身获得5秒力量I、缓慢I'))
            text.add(Text.of('&u* 梦魇之触：杀死敌人有50%概率回复2点生命值'))
        }
    })
    event.add('mebahelcreaturesdraugr:draugr_awakening_soul_gem', [
        Text.of('§7带在身上时，击杀尸鬼即可汲取其灵魂。')
    ])
    event.add('mebahelcreaturesdraugr:filled_draugr_awakening_soul_gem', [
        Text.of('§7将其放入箱子中的第七个槽位后关闭箱子，它会被消耗并在七秒后召唤一支火焰侍灵小队。'),
        Text.of('§7注意，必须在下界才生效。')
    ])
    event.add('mebahelcreaturesdraugr:ingredient/flame_atronach_heart', [
        Text.of('获取方式详见尸鬼觉醒灵魂石，也可以通过火焰侍灵召唤法杖召唤。')
    ])
    event.add('moonstone:medicinebox', [
        Text.of('§4此物品的JEI显示有误，实际上任意药水均可用于合成。')
    ])
    event.add('moonstone:immortal', [
        Text.of('§4同时存在两条线的玩家时，可在龙前制作。')
    ])
    event.addAdvanced(/.*born_in_chaos_v1:dark_metal_armor_*./, (item,advanced,text)=>{
        text.add(Text.gold("按住 [Shift] 查看额外套装效果"))
        if (event.isShift()){
            text.remove(1)
            text.remove(1)
            text.add(Text.of('§4* 暗影汲取：攻击的敌人身上每有一个负面效果就会使你获得一级的伤害吸收，最高五级，持续时间为30秒'))
            text.add(Text.of('§4* 苦痛转化：当前自己身上每有三个负面效果，获得一级生命恢复，等级没有上限，持续时间为3秒'))
            text.add(Text.of('§4* 噩梦回响：杀死敌人时有40%概率回复4点生命值'))
            text.add(Text.of('§4* 暗色诅咒：受到或造成大于自身1%最大生命值的伤害时，均有（10*负面效果数量 + 10）%的概率获得一层暗影之力，每层提供5%全伤害加成和1%治疗力，最大4层，持续时间为（负面效果数量的两倍 + 3）秒）'))
        }
    })
    event.addAdvanced(/.*terramity:ruby_armor_*./, (item,advanced,text)=>{
        text.add(2,Text.gold("按住 [Shift] 查看额外套装效果"))
        if (event.isShift()){
            text.remove(1)
            text.remove(1)
            text.add(Text.of('§5* 汲取：命中敌人有20%概率回复相当于本次造成伤害1%的生命值'))
            text.add(Text.of('§5* 怒火中烧：不为满血时造成的伤害提高15%'))
            text.add(Text.of('§5* 渊红：无论以何种方式回复生命值，其数值都将降低50%并使你下一击伤害提高25%'))
        }
    })
    event.add('inventorypets:pet_nether_portal', [
        Text.of('§7无法获取')
    ])
    event.add('inventorypets:pet_juggernaut', [
        Text.of('§7无法获取')
    ])
    event.add('inventorypets:pet_end_portal', [
        Text.of('§7无法获取')
    ])
    event.add('inventorypets:pet_sponge', [
        Text.of('§7无法获取')
    ])
    event.add('inventorypets:pet_juggernaut', [
        Text.of('§7无法获取')
    ])
    event.add('minecraft:blaze_powder', [
        Text.of('§7可由火药制作。')
    ])
    event.add('moonstone:nightmare_base_stone_brain', [
        Text.of('§5通过影蚀叩问获得')
    ])
    event.add('inventorypets:pet_illuminati', [
        Text.of('§7无法获取')
    ])
    event.add(/.*inventorypets:pet_meta*./, [
        Text.of('§7已被禁用')
    ])
    event.add('inventorypets:pet_biome', [
        Text.of('§7蹲下右键可选择要定位的生物群系，右键即可追踪，无需指南针。')
    ])
    event.add('cataclysm:flame_eye', [
        Text.of('§7可通过§5影蚀叩问§7制作。')
    ])
    event.add('celestial_artifacts:sands_talisman', [
        Text.of('§7仅远古遗魂有10%概率掉落。')
    ])
    event.add('cataclysm:necklace_of_the_desert', [
        Text.of('§7使用刷子考古诅咒金字塔结构中可疑的沙子有概率获得。')
    ])
    event.add('cataclysm:amethyst_crab_meat', [
        Text.of('§7击杀生成于主世界的紫水晶蟹巢中的紫水晶巨蟹可获得。')
    ])
    event.add('cataclysm:blessed_amethyst_crab_meat', [
        Text.of('§7将紫水晶蟹肉放入紫水晶祭坛中一段时间后转化。'),
        Text.of('§7紫水晶祭坛生成于沉没之城。')
    ])
    event.add('terramity:accursed_soul', [
        Text.of('§7挖掘刷怪笼可获得。')
    ])
    event.add('cataclysm:monstrous_eye', [
        Text.of('§7可通过§5影蚀叩问§7制作。')
    ])
    event.addAdvanced(/.*hadean_breathe:enforcer_(?!treasure)(?!key)(?!altar).*/, (item,advanced,text)=>{
        text.add(Text.gold("按住 [Shift] 查看额外套装效果"))
        if (event.isShift()){
            text.remove(1)
            text.remove(1)
            text.add(Text.of('§5* 死战不退：生命值小于30%时获得持续的抗性提升和治疗提升III'))
            text.add(Text.of('§5* 深渊呼唤：消耗背包内的冥焰立方锭可以抵御一次致命伤害，每次需消耗3个，此效果每触发三次会进入60秒冷却'))
            text.add(Text.of('§5* 堕落意志：生命值大于80%时每次攻击对自己造成等同于0.5%最大生命值的伤害，并使下一击伤害提高5%'))
            text.add(Text.of('§5* 诡将之噬：造成的伤害提高，提高倍率等于你损失生命值百分比的平方'))
        }
    })
    event.add('cataclysm:lacrima', [
        Text.of('§7击杀生成于卫城的怪物可获得。')
    ])
    event.add('moonstone:nightmare_base_fool_betray', [
        Text.of('&u攻击敌人时必定将自己身上的负面效果复制到敌人身上。')
    ])
    event.add('moonstone:ring', [
        Text.of('§4受到你攻击的敌人身上负面效果越多，本次伤害越高，最大达到原伤害的160%。'),
        Text.of('§4此效果增长是非线性的。')
    ])
    event.add('celestial_artifacts:cross_necklace', [
        Text.of('§7接受吞噬之核后也可以制作获得。')
    ])
    event.add('celestial_artifacts:fang_necklace', [
        Text.of('§7只能制作获得。')
    ])
    event.add('kubejs:revelation_core', [
        Text.of('§7可以在任务中抽取刻蚀板')
    ])
    event.add('minecraft:quartz', [
        Text.of('§7下界石英现在可以生成在暮色森林矿山。')
    ])
    event.add('minecraft:glowstone_dust', [
        Text.of('§7击杀女巫也可获得。')
    ])
    event.add(/.*mekanism:mekasuit_*./, [
        Text.of('§c你有限的知识储备导致你永远也不能做出这件物品')
    ])
    event.add('mekanism:meka_tool', [
        Text.of('§c你有限的知识储备导致你永远也不能做出这件物品')
    ])
    event.add('iceandfire:hydra_fang', [
        Text.of('§7击败暮色森林的九头蛇也可获得。')
    ])
    event.add('celestial_artifacts:holy_necklace', [
        Text.of('§7不再增加无敌时间，而是增加闪避率。')
    ])
    event.add('born_in_chaos_v1:dark_upgrade', [
        Text.of('§7不可复制，只能由末影守卫和试炼守护者掉落。')
    ])
    event.add('celestial_core:pure_nether_star', [
        Text.of('§7携带5种负面效果时击杀凋灵也有20%概率获得。')
    ])
    event.add(/.*hadean_breathe:platinum_*./, [
        Text.of('§7铂金矿石主要生成于下界。')
    ])
    event.add('gobber2:gobber2_glob', [
        Text.of('§7完成第二章后，手持金锭右键地精雕像，消耗 2 个史莱姆球和 1 个糖，可获得 8 个戈伯团。')
    ])
})

JEIEvents.hideItems(event => {
    event.hide('kubejs:stabilizer_core')
})