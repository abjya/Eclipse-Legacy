// 刻蚀板
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('kubejs:eclipse_cata_heart'),
        [
            'celestial_artifacts:life_etching',
            'celestial_artifacts:chaotic_etching',
            'celestial_artifacts:origin_etching',
            'celestial_artifacts:truth_etching',
            'celestial_artifacts:desire_etching',
            'celestial_artifacts:nihility_etching',
            'celestial_artifacts:end_etching'
        ]
    )
    event.shaped(
        Item.of('celestial_artifacts:life_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: 'minecraft:prismarine',
                B: 'celestial_core:death_essence',
                C: 'celestial_artifacts:undead_charm'
            }
    )
    event.shaped(
        Item.of('celestial_artifacts:chaotic_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: 'gobber2:gobber2_ingot_nether',
                B: 'twilightforest:fiery_ingot',
                C: 'twilightforest:carminite'
            }
    )
    event.shaped(
        Item.of('celestial_artifacts:origin_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: 'natures_spirit:light_blue_chalk',
                B: 'twilightforest:fiery_ingot',
                C: 'kubejs:eclipse_core_fate_1'
            }
    )
    event.shaped(
        Item.of('celestial_artifacts:truth_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: 'minecraft:gold_ingot',
                B: 'celestial_core:reinforced_ocean_ingot',
                C: 'minecraft:nether_star'
            }
    )
    event.shaped(
        Item.of('celestial_artifacts:desire_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: '#curios:medicine',
                B: 'celestial_core:heart_fragment',
                C: 'mebahelcreaturesdraugr:ingredient/flame_atronach_heart'
            }
    )
    event.shaped(
        Item.of('celestial_artifacts:nihility_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: 'alexscaves:flood_basalt',
                B: 'apotheosis:potion_charm',
                C: 'inventorypets:pet_qcm'
            }
    )
    event.shaped(
        Item.of('celestial_artifacts:end_etching', 1),
            [
                'ABA',
                'ACA',
                'ABA'
            ],
            {
                A: 'alexscaves:scrap_metal',
                B: 'kubejs:fear_fragment',
                C: 'twilightfinalexpansion:moon_block'
            }
    )
})
// 为什么烈焰粉会被烧掉啊混蛋
ServerEvents.recipes(event => {
    event.recipes.lychee.item_burning('minecraft:blaze_powder')
        .post([
            Post.drop_item('minecraft:blaze_powder'),
            Post.prevent_default()
        ])
    event.recipes.lychee.item_burning('iceandfire:siren_tear')
        .post([
            Post.drop_item('minecraft:ghast_tear'),
            Post.prevent_default()
        ])
    event.recipes.lychee.item_burning('minecraft:gold_block')
        .contextual(Contextual.chance(0.3))
        .post([
            Post.drop_item('celestial_core:virtual_gold_nugget'),
        ])
    event.recipes.lychee.item_burning('celestial_artifacts:undead_charm')
        .post([
            Post.drop_item('celestial_artifacts:undead_charm'),
            Post.prevent_default()
        ])
    event.recipes.lychee.item_burning('minecraft:gunpowder')
        .post([
            Post.drop_item('minecraft:blaze_powder'),
            Post.prevent_default()
        ])
    event.recipes.lychee.item_exploding(
        ['celestial_artifacts:catastrophe_scroll'],
        [Post.drop_item('celestial_artifacts:catastrophe_scroll')]
    )
    event.recipes.lychee.lightning_channeling('minecraft:phantom_membrane')
        .contextual(Contextual.chance(0.5))
        .post([
            Post.drop_item('celestial_core:soaring_wings'),
        ])
    event.recipes.lychee.lightning_channeling('celestial_artifacts:undead_charm')
        .contextual(Contextual.chance(0.5))
        .post([
            Post.drop_item('celestial_core:death_essence'),
            Post.prevent_default()
        ])
});
// 戈伯
ServerEvents.recipes(event => {
    event.remove({output: 'gobber2:gobber2_medallion_nether'})
    event.remove({output: 'gobber2:gobber2_helmet_nether'})
    event.remove({output: 'gobber2:gobber2_chestplate_nether'})
    event.remove({output: 'gobber2:gobber2_leggings_nether'})
    event.remove({output: 'gobber2:gobber2_boots_nether'})
    event.remove({output: 'gobber2:gobber2_helmet_end'})
    event.remove({output: 'gobber2:gobber2_chestplate_end'})
    event.remove({output: 'gobber2:gobber2_leggings_end'})
    event.remove({output: 'gobber2:gobber2_boots_end'})
    event.shaped(
        Item.of('gobber2:gobber2_medallion_nether', 1),
        [
            ' A ',
            'ABA',
            ' A '
        ],
        {
            A: 'gobber2:gobber2_ingot_nether',
            B: 'gobber2:gobber2_medallion'
        }
    )
})
// 不知道怎么分类
ServerEvents.recipes(event => {
    event.remove({output: 'gobber2:gobber2_foo'});
    event.remove({output: 'gobber2:gobber2_ingot'});
    event.remove({output: 'gobber2:gobber2_ingot_nether'});
    event.remove({output: 'gobber2:gobber2_ingot_end'});
    event.remove({input: 'moonstone:nightmare_virus'});
    event.remove({output: 'twilightfinalexpansion:sunglass_sword'})
    event.remove({output: 'rsinfinitybooster:infinity_card'})
    event.remove({output: 'rsinfinitybooster:dimension_card'})
    event.remove({output: 'mekanism:mekasuit_helmet'})
    event.remove({output: 'mekanism:mekasuit_bodyarmor'})
    event.remove({output: 'mekanism:mekasuit_pants'})
    event.remove({output: 'mekanism:mekasuit_boots'})
    event.remove({output: 'mekanism:meka_tool'})
    event.remove({output: 'refinedstorage:grid'})
    event.remove({output: 'mebahelcreaturesdraugr:ingredient/flame_atronach_heart'})
    event.remove({output: 'refinedstorageaddons:wireless_crafting_grid'})
    event.shapeless(
        Item.of('refinedstorageaddons:creative_wireless_crafting_grid', 1),
        [
            'refinedstorageaddons:wireless_crafting_grid',
            'gobber2:gobber2_ingot_nether'
        ]
    )
    event.shapeless(
        Item.of('kubejs:eclipse_core_fate_1', 1),
        [
            'kubejs:eclipse_core_base',
            'terramity:archangel_halo'
        ]
    )
    event.shaped(
        Item.of('rsinfinitybooster:infinity_card', 1),
        [
            'ERE',
            'RSR',
            'NNN'
        ],
        {
            E: 'minecraft:ender_eye',
            N: 'gobber2:gobber2_ingot',
            R: 'refinedstorage:range_upgrade',
            S: 'kubejs:resonance_booster'
        }
    )
    event.shaped(
        Item.of('refinedstorage:grid', 1),
        [
            'PCG',
            'EMG',
            'PDG'
        ],
        {
            P: 'refinedstorage:improved_processor',
            C: 'refinedstorage:construction_core',
            G: '#forge:glass',
            E: 'refinedstorage:quartz_enriched_iron',
            M: 'refinedstorage:machine_casing',
            D: 'refinedstorage:destruction_core'
        }
    )
    event.shaped(
        Item.of('refinedstorageaddons:wireless_crafting_grid', 1),
        [
            'EPE',
            'EGE',
            'EAE'
        ],
        {
            E: 'refinedstorage:quartz_enriched_iron',
            P: 'minecraft:ender_pearl',
            G: 'celestial_core:virtual_gold_nugget',
            A: 'refinedstorage:advanced_processor'
        }
    )
    event.shaped(
        Item.of('refinedstorage:64k_storage_part', 1),
        [
            ' EP',
            'SRS',
            'PS '
        ],
        {
            P: 'refinedstorage:advanced_processor',
            E: 'refinedstorage:quartz_enriched_iron',
            S: 'gobber2:gobber2_ingot',
            R: 'minecraft:redstone'
        }
    )
    event.shaped(
        Item.of('kubejs:eclipse_core_base', 1),
        [
            'CBB',
            'BAB',
            'BBC'
        ],
        {
            A: 'kubejs:resonance_booster',
            B: 'gobber2:gobber2_ingot',
            C: 'kubejs:resonance_fuel'
        }
    )
    event.shaped(
        Item.of('terramity:gnome_statue', 1),
        [
            'BAB',
            'BBB',
            ' B '
        ],
        {
            A: 'minecraft:waxed_weathered_copper',
            B: 'minecraft:stone'
        }
    )
    event.shaped(
        Item.of('kubejs:eclipse_core_fate_2', 1),
        [
            'CBD',
            'BAB',
            'EBC'
        ],
        {
            A: 'kubejs:eclipse_core_fate_1',
            B: 'gobber2:gobber2_ingot_nether',
            C: 'kubejs:wizard_fragment',
            D: 'moonstone:immortal',
            E: 'celestial_artifacts:end_etching'
        }
    )
    event.shaped(
        Item.of('kubejs:eclipse_core_fate_3', 1),
        [
            'CBD',
            'BAB',
            'DBC'
        ],
        {
            A: 'kubejs:eclipse_core_fate_2',
            B: 'minecraft:nether_star',
            C: 'apotheosis:mythic_material',
            D: 'gobber2:dragon_star'
        }
    )
    event.shaped(
        Item.of('rsinfinitybooster:dimension_card', 1),
        [
            '  R',
            'NEN',
            'R  '
        ],
        {
            E: 'minecraft:ender_eye',
            N: 'gobber2:gobber2_ingot_nether',
            R: 'rsinfinitybooster:infinity_card'
        }
    )
    event.shapeless(
        Item.of('minecraft:netherite_upgrade_smithing_template', 1),
        [
            '#kubejs:hammer',
            'gobber2:gobber2_ingot_nether',
            'minecraft:cracked_nether_bricks',
            'minecraft:cracked_nether_bricks',
            'minecraft:cracked_nether_bricks',
            'minecraft:cracked_nether_bricks',
            'minecraft:cracked_nether_bricks',
            'minecraft:cracked_nether_bricks'
        ]
    )
    event.shapeless(
        Item.of('kubejs:resonance_fuel', 1),
        [
            'minecraft:coal',
            '#minecraft:logs',
            'minecraft:clay_ball'
        ]
    )
    event.shapeless(
        Item.of('gobber2:gobber2_foo', 1),
            [
                'minecraft:coal',
                'minecraft:coal',
                'minecraft:coal',
                'minecraft:coal',
                'minecraft:coal',
                'minecraft:coal',
                'minecraft:coal',
                'minecraft:coal',
                'gobber2:gobber2_glob'
            ]
    )
    event.shaped(
        Item.of('kubejs:primordial_shard', 1),
            [
                'DBC',
                ' A ',
                'CBD'
            ],
            {
                A: 'kubejs:the_tip',
                B: 'minecraft:iron_ingot',
                C: '#minecraft:logs',
                D: 'kubejs:resonance_fuel'
            }
    )
    event.shaped(
        Item.of('kubejs:resonance_crystal', 1),
        [
            ' B ',
            'ACA',
            ' B '
        ],
        {
            A: 'kubejs:resonance_fuel',
            B: 'minecraft:diamond',
            C: 'minecraft:gold_ingot'
        }
    )
    event.shaped(
        Item.of('kubejs:resonance_booster', 1),
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            A: 'refinedstorage:quartz_enriched_iron',
            B: 'gobber2:gobber2_ingot',
            C: 'minecraft:ender_eye'
        }
    )
    event.shaped(
        Item.of('gobber2:gobber2_glass_nether', 1),
            [
                'ABA',
                'BCB',
                'ABA'
            ],
            {
                A: 'gobber2:gobber2_block',
                B: 'minecraft:blaze_powder',
                C: 'gobber2:gobber2_glass'
            }
    )
});

// 基于mek的配方
ServerEvents.recipes(event => {
    event.recipes.mekanism.metallurgic_infusing('gobber2:gobber2_ingot', 'gobber2:gobber2_glob',{infuse_type: 'mekanism:fungi'})
    event.custom({
        type: "mekanism:metallurgic_infusing",
        chemicalInput: {
            amount: 60,
            tag: "mekanism:tin"
        },
        itemInput: {
            amount: 1,
            ingredient: {
                tag: "kubejs:pixie_jar"
            }
        },
        output: {
            item: "kubejs:pure_essence"
        }
    })
    event.recipes.mekanism.metallurgic_infusing('gobber2:gobber2_ingot_nether', 'gobber2:gobber2_glob_nether',{infuse_type: 'mekanism:refined_obsidian'})
    event.recipes.mekanism.metallurgic_infusing('gobber2:gobber2_ingot_end', 'gobber2:gobber2_glob_end',{infuse_type: 'mekanism:refined_obsidian'})
    event.recipes.mekanism.metallurgic_infusing('kubejs:magic_carrier', 'refinedstorage:pattern',{infuse_type: 'mekanism:refined_obsidian'})
    event.custom({
        type: 'mekanism:combining',
        mainInput: {
            amount: 1,
            ingredient: { item: 'kubejs:revelation_core' }
        },
        extraInput: {
            amount: 3,
            ingredient: { item: 'twilightforest:fiery_blood' }
        },
        output: { item: 'kubejs:resonance_key' }
    })
    event.custom({
        type: 'mekanism:combining',
        mainInput: {
            amount: 1,
            ingredient: { item: 'kubejs:revelation_core' }
        },
        extraInput: {
            amount: 3,
            ingredient: { item: 'twilightforest:fiery_tears' }
        },
        output: { item: 'kubejs:resonance_key' }
    })
})

// 塔罗牌
ServerEvents.recipes(event => {
    event.remove({output: 'tarotcards:tarot_deck'});
    event.shapeless(
        Item.of('tarotcards:tarot_deck', 1),
        [
            'tarotcards:the_fool',
            'tarotcards:the_emperor',
            'tarotcards:the_chariot',
            'tarotcards:the_high_priestess',
            'tarotcards:the_hierophant',
            'tarotcards:the_magician',
            'tarotcards:wheel_of_fortune',
            'tarotcards:the_empress',
            'tarotcards:temperance'
        ]
    )
    event.shaped(
    Item.of('tarotcards:the_fool', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:turtle_helmet',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:the_emperor', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:golden_helmet',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:the_chariot', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:iron_boots',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:the_high_priestess', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:totem_of_undying',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:the_hierophant', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:trident',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:the_magician', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:experience_bottle',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:wheel_of_fortune', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:snowball',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:the_empress', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:golden_apple',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
    event.shaped(
    Item.of('tarotcards:temperance', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'minecraft:golden_carrot',
            B: 'moonstone:nightmare_virus',
            C: 'minecraft:string',
            D: 'minecraft:paper'
        }
    )
})

// tm修改
ServerEvents.recipes(event => {
    event.remove({output: 'terramity:ruby'})
    event.remove({output: 'terramity:focus_scarf'})
    event.remove({output: 'terramity:ring_of_luck'})
    event.remove({output: 'terramity:lucky_dice'})
    event.remove({output: 'terramity:die_of_revival'})
    event.shapeless(
        Item.of('terramity:giant_sniffers_hoof', 1),
        [
            'terramity:super_sniffers_pelt',
            'born_in_chaos_v1:transmuting_elixir'
        ]
    )
    event.shapeless(
        Item.of('terramity:super_sniffers_pelt', 1),
        [
            'terramity:giant_sniffers_hoof',
            'born_in_chaos_v1:transmuting_elixir'
        ]
    )
    event.shaped(
    Item.of('terramity:die_of_revival', 1),
    [
        'ABA',
        'ACA',
        'ADA'
    ],
    {
        A: 'minecraft:gold_ingot',
        B: 'celestial_artifacts:life_etching',
        C: 'terramity:lucky_dice',
        D: 'moonstone:nightmare_virus'
    }
)
    event.shaped(
        Item.of('terramity:ring_of_luck', 1),
        [
            ' A ',
            'CBC',
            ' D '
        ],
        {
            A: 'minecraft:emerald',
            B: 'terramity:empty_ring',
            C: 'minecraft:gold_ingot',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('terramity:lucky_dice', 1),
        [
            'ADA',
            'BCB',
            'ADA'
        ],
        {
            A: 'minecraft:rabbit_foot',
            B: 'terramity:decayed_bedrock_dust',
            C: 'moonstone:ectoplasmstar',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('terramity:focus_scarf', 1),
        [
            'ABA',
            'CEC',
            'DAD'
        ],
        {
            A: 'terramity:iridium_chunk',
            B: 'minecraft:totem_of_undying',
            C: '#minecraft:wool',
            D: 'minecraft:rabbit_foot',
            E: 'moonstone:thefruit'
        }
    )
})

// ms修改
ServerEvents.recipes(event => {
    event.remove({output: 'moonstone:max_blood_cube'})
    event.remove({output: 'moonstone:killer'})
    event.remove({output: 'moonstone:soulbattery'})
    event.remove({output: 'moonstone:greedamout'})
    event.remove({output: 'moonstone:ectoplasmstar'})
    event.remove({output: 'moonstone:seven_star'})
    event.remove({output: 'moonstone:ectoplasmcloub'})
    event.remove({output: 'moonstone:medicinebox'})
    event.shapeless(
        Item.of('moonstone:seven_star', 1),
        [
            'moonstone:rage_eye',
            'moonstone:soulbook',
            'moonstone:ectoplasmprism',
            '#iceandfire:mob_skulls'
        ]
    )
    event.shapeless(
        Item.of('moonstone:medicinebox', 1),
        [
            'minecraft:chest',
            'moonstone:ectoplasmsoul',
            'gobber2:gobber2_medallion_healing',
            '#forge:potions'
        ]
    )
    event.shapeless(
        Item.of('moonstone:greedamout', 1),
        [
            'minecraft:stone',
            'moonstone:ectoplasmprism',
            'moonstone:greedcrystal',
            'moonstone:nightmare_virus'
        ]
    )
    event.shapeless(
        Item.of('moonstone:ectoplasmcloub', 1),
        [
            'moonstone:ectoplasmball',
            'moonstone:ectoplasmball',
            'kubejs:wizard_fragment'
        ]
    )
    event.shapeless(
        Item.of('moonstone:luck_ring', 1),
        [
            'terramity:ring_of_luck',
            'moonstone:luck_stone',
            'moonstone:nightmare_virus'
        ]
    )
    event.shaped(
        Item.of('moonstone:ectoplasmstar', 1),
        [
            'ABA',
            'DCD',
            'ABA'
        ],
        {
            A: 'moonstone:ectoplasmprism',
            B: 'moonstone:nightmare_virus',
            C: 'twilightforest:twilight_scepter',
            D: 'minecraft:diamond'
        }
    )
    event.shaped(
        Item.of('moonstone:soul_apple', 1),
        [
            'ABA',
            'CDE',
            'AFA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'gobber2:gobber2_gooey_apple_nether',
            C: 'minecraft:enchanted_golden_apple',
            D: 'born_in_chaos_v1:magical_holiday_candy',
            E: 'alexscaves:darkened_apple',
            F: 'alexscaves:caramel_apple'
        }
    )
    event.shaped(
        Item.of('moonstone:soulbattery', 1),
        [
            ' C ',
            'ABA',
            ' C '
        ],
        {
            A: 'moonstone:battery',
            B: 'terramity:battery',
            C: 'moonstone:ectoplasmcloub'
        }
    )
})

// 星月修改
ServerEvents.recipes(event => {
    event.remove({output: 'celestial_artifacts:gold_ring'})
    event.remove({output: 'celestial_artifacts:destroyer_badge'})
    event.remove({output: 'celestial_artifacts:undead_charm'})
    event.remove({output: 'celestial_artifacts:war_dead_badge'})
    event.remove({output: 'celestial_artifacts:emerald_ring'})
    event.remove({output: 'celestial_artifacts:emerald_necklace'})
    event.remove({output: 'celestial_artifacts:emerald_bracelet'})
    event.remove({output: 'celestial_artifacts:sacrificial_object'})
    event.remove({output: 'celestial_artifacts:corrupt_badge'})
    event.remove({output: 'celestial_artifacts:shadow_pendant'})
    event.remove({output: 'celestial_artifacts:cursed_talisman'})
    event.remove({output: 'celestial_artifacts:deers_mercy_amulet'})
    event.remove({output: 'celestial_artifacts:deer_inscribed_amulet'})
    event.remove({output: 'celestial_artifacts:nebula_cube'})
    event.remove({output: 'celestial_artifacts:twisted_scabbard'})
    event.remove({output: 'celestial_artifacts:twisted_scroll'})
    event.remove({output: 'celestial_artifacts:prayer_crown'})
    event.remove({output: 'celestial_artifacts:iron_scabbard'})
    event.remove({output: 'celestial_artifacts:cursed_protector'})
    event.remove({output: 'celestial_artifacts:cursed_totem'})
    event.remove({output: 'celestial_artifacts:soul_box'})
    event.remove({output: 'celestial_artifacts:holy_talisman'})
    event.remove({output: 'celestial_artifacts:flight_ring'})
    event.remove({output: 'celestial_artifacts:amethyst_ring'})
    event.remove({output: 'celestial_artifacts:netherite_ring'})
    event.remove({output: 'celestial_artifacts:holy_sword'})
    event.remove({output: 'celestial_artifacts:lock_of_abyss'})
    event.remove({output: 'celestial_artifacts:angel_heart'})
    event.remove({output: 'celestial_artifacts:abyss_will_badge'})
    event.remove({output: 'celestial_artifacts:bearing_stamen'})
    event.remove({output: 'celestial_artifacts:abyss_core'})
    event.shapeless(
        Item.of('celestial_artifacts:leech_scabbard', 1),
        [
            'celestial_artifacts:iron_scabbard',
            'twilightforest:lifedrain_scepter'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:spirit_bracelet', 1),
        [
            'celestial_artifacts:life_bracelet',
            '#kubejs:pixie_jar',
            'moonstone:thefruit'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:spirit_necklace', 1),
        [
            'terramity:cardboard_necklace',
            '#kubejs:pixie_jar',
            'moonstone:thefruit',
            '#minecraft:saplings'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:spirit_crown', 1),
        [
            '#minecraft:flowers',
            '#minecraft:flowers',
            '#minecraft:flowers',
            '#minecraft:flowers',
            '#minecraft:flowers',
            '#minecraft:flowers',
            '#minecraft:flowers',
            '#kubejs:pixie_jar',
            'moonstone:thefruit'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:spirit_arrow_bag', 1),
        [
            'celestial_artifacts:magic_arrow_bag',
            '#kubejs:pixie_jar',
            'moonstone:thefruit'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:netherite_ring', 1),
        [
            'gobber2:gobber2_ring_nether'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:charming_bracelet', 1),
        [
            'celestial_artifacts:life_bracelet',
            'moonstone:thefruit'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:nebula_cube', 1),
        [
            'celestial_core:treasure_fragment',
            'moonstone:thefruit',
            'kubejs:resonance_fuel',
            'kubejs:resonance_fuel',
            'kubejs:resonance_fuel',
            'kubejs:resonance_fuel',
            'kubejs:resonance_fuel',
            'kubejs:resonance_fuel',
            'kubejs:resonance_fuel'
        ]
    )
    event.shapeless(
        Item.of('celestial_artifacts:holy_talisman', 1),
        [
            'celestial_core:pure_nether_star',
            'gobber2:gobber2_ingot_end',
            'moonstone:thefruit'
        ]
    )
    event.shapeless(
        Item.of('moonstone:nightmare_axe', 1),
        [
            'minecraft:wooden_axe',
            'gobber2:gobber2_tree_axe',
            'celestial_core:sakura_axe',
            'minecraft:stone_axe',
            'minecraft:iron_axe',
            'minecraft:golden_axe',
            'minecraft:diamond_axe',
            'moonstone:thefruit',
            'moonstone:thefruit'
        ]
    )
    event.shaped(
        Item.of('celestial_artifacts:cursed_talisman', 1),
        [
            'ABA',
            '1E1',
            'CDC'
        ],
        {
            '1': 'moonstone:thefruit',
            A: 'celestial_artifacts:the_end_dust',
            B: 'celestial_core:midnight_fragment',
            C: 'celestial_artifacts:nebula_cube',
            D: 'celestial_core:heart_fragment',
            E: 'celestial_artifacts:unowned_pendant'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:bearing_stamen', 1),
        [
            'DFD',
            'BEA',
            'DCD'
        ],
        {
            A: 'celestial_core:fire_essence',
            B: 'celestial_core:ocean_essence',
            C: 'minecraft:ghast_tear',
            D: 'minecraft:mossy_cobblestone',
            E: 'celestial_core:sakura_fragment',
            F: 'minecraft:spore_blossom'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:corrupt_badge', 1),
        [
            'FEF',
            'CBA',
            'FDF'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'celestial_artifacts:the_end_dust',
            C: 'minecraft:ender_pearl',
            D: 'celestial_artifacts:chaotic_etching',
            E: 'celestial_artifacts:end_etching',
            F: 'celestial_artifacts:nebula_cube'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:scarlet_bracelet', 1),
        [
            'CBD',
            '1A2',
            'EBC'
        ],
        {
            '1': 'celestial_artifacts:nihility_etching',
            '2': 'celestial_artifacts:truth_etching',
            A: 'celestial_artifacts:red_ruby_bracelet',
            B: 'celestial_core:warden_sclerite',
            C: 'celestial_artifacts:nebula_cube',
            D: 'moonstone:thefruit',
            E: 'alexscaves:tectonic_shard'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:abyss_core', 1),
        [
            'EAE',
            'CBC',
            'DCD'
        ],
        {
            A: 'celestial_artifacts:nebula_cube',
            B: 'cataclysm:abyssal_egg',
            C: 'minecraft:prismarine_shard',
            D: 'moonstone:thefruit',
            E: 'celestial_artifacts:the_end_dust'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:abyss_will_badge', 1),
        [
            'DCD',
            'FBF',
            'EAE'
        ],
        {
            A: 'moonstone:thefruit',
            B: 'celestial_artifacts:nihility_etching',
            C: 'celestial_artifacts:end_etching',
            D: 'celestial_artifacts:the_end_dust',
            E: 'cataclysm:cursium_block',
            F: 'celestial_artifacts:nebula_cube'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:prayer_crown', 1),
        [
            'BEB',
            'BAB',
            'CDC'
        ],
        {
            A: 'minecraft:redstone_block',
            B: 'celestial_core:virtual_gold_ingot',
            C: 'minecraft:iron_ingot',
            D: 'celestial_artifacts:cross_necklace',
            E: 'kubejs:eclipse_blight_olfactory_glands'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:soul_box', 1),
        [
            'FEF',
            'ABA',
            'CDC'
        ],
        {
            A: 'moonstone:thefruit',
            B: 'celestial_core:heart_fragment',
            C: 'cataclysm:ignitium_ingot',
            D: 'celestial_artifacts:nihility_etching',
            E: 'celestial_artifacts:life_etching',
            F: 'celestial_core:warden_sclerite'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:sacrificial_object', 1),
        [
            'ABF',
            '1E2',
            'FDC'
        ],
        {
            '1': 'celestial_artifacts:desire_etching',
            '2': 'celestial_artifacts:truth_etching',
            A: 'celestial_artifacts:the_end_dust',
            B: 'celestial_core:light_fragment',
            C: 'celestial_artifacts:nebula_cube',
            D: 'celestial_core:death_essence',
            E: 'celestial_artifacts:unowned_pendant',
            F: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:lock_of_abyss', 1),
        [
            'AAA',
            'ECE',
            'DBD'
        ],
        {
            A: 'twilightfinalexpansion:fiery_air',
            B: 'celestial_artifacts:chaotic_etching',
            C: 'gobber2:gobber2_ingot_nether',
            D: 'moonstone:thefruit',
            E: 'celestial_core:warden_sclerite'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:emerald_ring', 1),
        [
            ' A ',
            'BCB',
            ' A '
        ],
        {
            A: 'minecraft:emerald',
            B: 'moonstone:nightmare_virus',
            C: 'gobber2:gobber2_ring'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:war_dead_badge', 1),
        [
            'ADA',
            'BCB',
            'AEA'
        ],
        {
            A: 'moonstone:thefruit',
            B: 'twilightforest:fiery_tears',
            C: 'terramity:guardian_grimoire',
            D: 'celestial_artifacts:red_ruby_bracelet',
            E: 'terramity:angel_feather'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:cross_necklace', 1),
        [
            'CAC',
            'ABA',
            ' A '
        ],
        {
            A: 'minecraft:gold_ingot',
            B: 'moonstone:thefruit',
            C: 'gobber2:gobber2_ingot'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:emerald_necklace', 1),
        [
            'ACA',
            'ABA',
            'DED'
        ],
        {
            A: 'minecraft:diamond',
            B: 'celestial_core:treasure_fragment',
            C: 'moonstone:nightmare_virus',
            D: 'minecraft:diamond',
            E: 'minecraft:emerald'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:emerald_bracelet', 1),
        [
            'DAD',
            'BCB',
            '   '
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'minecraft:emerald',
            C: 'celestial_core:treasure_fragment',
            D: 'minecraft:chain'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:angel_heart', 1),
        [
            ' A ',
            'BCB',
            'DED'
        ],
        {
            A: 'terramity:archangel_halo',
            B: 'celestial_core:soaring_wings',
            C: 'terramity:crystal_heart',
            D: 'celestial_artifacts:nebula_cube',
            E: 'moonstone:thefruit'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:demon_heart', 1),
        [
            ' BD',
            'ACB',
            'AA '
        ],
        {
            A: 'gobber2:gobber2_ingot',
            B: 'moonstone:thefruit',
            C: 'celestial_core:heart_fragment',
            D: 'alexscaves:heart_of_iron'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:shadow_pendant', 1),
        [
            'XAF',
            'CED',
            'MBX'
        ],
        {
            A: 'minecraft:amethyst_shard',
            B: 'minecraft:netherite_ingot',
            C: 'moonstone:nightmare_virus',
            D: 'celestial_artifacts:the_end_dust',
            E: 'celestial_artifacts:unowned_pendant',
            F: 'celestial_core:death_essence',
            M: 'celestial_core:midnight_fragment',
            X: 'celestial_artifacts:nebula_cube'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:shadow_pendant', 1),
        [
            'XAF',
            'CED',
            'MBX'
        ],
        {
            A: 'minecraft:amethyst_shard',
            B: 'minecraft:netherite_ingot',
            C: 'moonstone:thefruit',
            D: 'celestial_artifacts:the_end_dust',
            E: 'celestial_artifacts:unowned_pendant',
            F: 'celestial_core:death_essence',
            M: 'celestial_core:midnight_fragment',
            X: 'celestial_artifacts:nebula_cube'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:undead_charm', 1),
        [
            'DCD',
            'EAE',
            ' B '
        ],
        {
            A: 'minecraft:skeleton_skull',
            B: 'minecraft:enchanted_golden_apple',
            C: 'celestial_artifacts:desire_etching',
            D: 'gobber2:gobber2_ingot',
            E: 'minecraft:totem_of_undying'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:destroyer_badge', 1),
        [
            'DAD',
            'DBD',
            'DCD'
        ],
        {
            A: 'moonstone:badgeofthedead',
            B: 'gobber2:gobber2_medallion_nether',
            C: 'terramity:devastation',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:destroyer_badge', 1),
        [
            'DAD',
            'DBD',
            'DCD'
        ],
        {
            A: 'moonstone:badgeofthedead',
            B: 'gobber2:gobber2_medallion_nether',
            C: 'terramity:devastation',
            D: 'moonstone:thefruit'
        }
    )
    event.shaped(
    Item.of('celestial_artifacts:deers_mercy_amulet', 1),
        [
            'IAI',
            'GTG',
            'D D'
        ],
        {
            A: 'moonstone:thefruit',
            D: 'minecraft:iron_ingot',
            G: 'minecraft:gold_ingot',
            I: 'celestial_core:treasure_fragment',
            T: 'minecraft:diamond'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:holy_necklace', 1),
        [
            'AEA',
            'ABA',
            'DCD'
        ],
        {
            A: 'minecraft:gold_ingot',
            B: 'celestial_artifacts:cross_necklace',
            C: 'celestial_core:light_fragment',
            D: 'minecraft:experience_bottle',
            E: 'moonstone:thefruit'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:deer_inscribed_amulet', 1),
        [
            'IAI',
            'GTG',
            'DXD'
        ],
        {
            A: 'legendary_monsters:corrupted_soul',
            D: 'celestial_core:light_fragment',
            G: 'minecraft:diamond',
            I: 'minecraft:feather',
            T: 'celestial_artifacts:deers_mercy_amulet',
            X: 'celestial_artifacts:life_etching'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:twisted_scabbard', 1),
        [
            'EGB',
            'FAF',
            'DCE'
        ],
        {
            A: 'celestial_artifacts:iron_scabbard',
            B: 'minecraft:end_crystal',
            C: 'minecraft:netherite_ingot',
            D: 'celestial_core:death_essence',
            E: 'moonstone:thefruit',
            F: 'gobber2:gobber2_ingot',
            G: 'celestial_artifacts:twisted_scroll'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:twisted_scroll', 1),
        [
            'XAA',
            'ADB',
            'AAC'
        ],
        {
            A: 'minecraft:paper',
            B: 'moonstone:thefruit',
            C: 'celestial_core:death_essence',
            D: 'celestial_core:midnight_fragment',
            X: 'celestial_artifacts:nebula_cube'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:iron_scabbard', 1),
        [
            'BA ',
            'ATA',
            'CAB'
        ],
        {
            A: 'gobber2:gobber2_ingot',
            B: 'minecraft:leather',
            C: 'moonstone:thefruit',
            T: 'celestial_core:treasure_fragment'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:cursed_protector', 1),
        [
            'ABA',
            'ACA',
            'EDE'
        ],
        {
            A: 'hadean_breathe:flame_copper_ingot',
            B: 'celestial_core:death_essence',
            C: 'celestial_artifacts:chaotic_etching',
            D: 'moonstone:thefruit',
            E: 'celestial_artifacts:nebula_cube'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:cursed_totem', 1),
        [
            'AEA',
            'CDC',
            'BFB'
        ],
        {
            A: 'minecraft:echo_shard',
            B: 'moonstone:thefruit',
            C: 'celestial_core:death_essence',
            D: 'kubejs:revelation_core',
            E: 'celestial_artifacts:end_etching',
            F: 'celestial_artifacts:life_etching'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:demon_curse', 1),
        [
            'BAC',
            'ADA',
            'CAB'
        ],
        {
            A: 'gobber2:gobber2_ingot_nether',
            B: 'twilightforest:fiery_blood',
            C: 'moonstone:thefruit',
            D: 'kubejs:archmage_eye'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:fang_necklace', 1),
        [
            ' A ',
            'ACA',
            ' B '
        ],
        {
            A: 'gobber2:gobber2_ingot',
            B: 'iceandfire:hydra_fang',
            C: 'celestial_artifacts:red_heart_necklace'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:demon_curse', 1),
        [
            'BAC',
            'ADA',
            'CAB'
        ],
        {
            A: 'gobber2:gobber2_ingot_nether',
            B: 'twilightforest:fiery_tears',
            C: 'moonstone:thefruit',
            D: 'kubejs:archmage_eye'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:flight_ring', 1),
        [
            ' C ',
            'BAB',
            'EDE'
        ],
        {
            A: 'celestial_artifacts:gold_ring',
            B: 'minecraft:feather',
            C: 'celestial_artifacts:amethyst_ring',
            D: 'twilightfinalexpansion:moon_block',
            E: 'moonstone:thefruit'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:amethyst_ring', 1),
        [
            ' B ',
            'BAB',
            ' C '
        ],
        {
            A: 'celestial_artifacts:gold_ring',
            B: 'minecraft:amethyst_shard',
            C: 'moonstone:thefruit'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:gold_ring', 1),
        [
            ' C ',
            'BAB',
            ' C '
        ],
        {
            A: 'gobber2:gobber2_ring',
            B: 'minecraft:gold_ingot',
            C: 'celestial_artifacts:treasure_fragment'
        }
    )
    event.shaped(
        Item.of('celestial_artifacts:holy_sword', 1),
        [
            'DAD',
            'CEC',
            'FBF'
        ],
        {
            A: 'terramity:archangel_halo',
            B: 'celestial_core:light_fragment',
            C: 'celestial_core:soaring_wings',
            D: 'gobber2:gobber2_ingot_nether',
            E: 'celestial_artifacts:desire_etching',
            F: 'moonstone:thefruit'
        }
    )
})

// 噩梦
ServerEvents.recipes(event => {
    event.remove({output: 'moonstone:hidden_blade'})
    event.remove({output: 'moonstone:candle'})
    event.shapeless(
        Item.of('moonstone:nightmare_base_black_eye_eye', 1),
        [
            '#forge:raw_meat',
            'cataclysm:monstrous_horn',
            'moonstone:nightmare_virus',
            'alexscaves:dinosaur_chop',
            'cataclysm:amethyst_crab_meat'
        ]
    )
    event.shapeless(
        Item.of('moonstone:nightmare_base_redemption_degenerate', 1),
        [
            'twilightforest:naga_scale',
            'minecraft:scute',
            'moonstone:nightmare_virus',
            'twilightforest:fiery_blood',
        ]
    )
    event.shapeless(
        Item.of('moonstone:nightmare_base_reversal_card', 1),
        [
            '#curios:tarot',
            'moonstone:nightmare_virus',
            'alexscaves:tectonic_shard',
            'alexscaves:tectonic_shard',
            'moonstone:nightmare_base_reversal_orb'
        ]
    )
    event.shapeless(
        Item.of('moonstone:apple', 1),
        [
            'alexscaves:darkened_apple',
            'moonstone:nightmare_virus'
        ]
    )
    event.shaped(
        Item.of('moonstone:tricky_puppets', 1),
        [
            ' B ',
            ' A ',
            'ACA'
        ],
        {
            A: '#minecraft:logs',
            B: 'moonstone:nightmare_virus',
            C: 'gobber2:gobber2_foo'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_stone_virus', 1),
        [
            'BAB',
            'ECE',
            'BDB'
        ],
        {
            A: 'minecraft:emerald',
            B: 'hadean_breathe:flame_copper_ingot',
            C: 'moonstone:brain',
            D: 'moonstone:nightmare_virus',
            E: 'cataclysm:ignitium_ingot'
        }
    )
    event.shaped(
        Item.of('moonstone:end_bone', 1),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'alexscaves:hollow_bone'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_stone_meet', 1),
        [
            ' E ',
            'FDF',
            'ABC'
        ],
        {
            A: 'moonstone:blueamout',
            B: 'moonstone:greedamout',
            C: 'moonstone:redamout',
            D: 'moonstone:ectoplasmprism',
            E: 'minecraft:spore_blossom',
            F: 'kubejs:fear_fragment'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_reversal_orb', 1),
        [
            ' A ',
            'DBD',
            ' C '
        ],
        {
            A: 'celestial_core:soaring_wings',
            B: 'moonstone:blackeorb',
            C: 'celestial_core:death_essence',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_reversal_mysterious', 1),
        [
            'AFA',
            'BDC',
            'AEA'
        ],
        {
            A: 'twilightforest:naga_scale',
            B: 'iceandfire:shiny_scales',
            C: '#iceandfire:scales/sea_serpent',
            D: 'moonstone:nightmare_base_reversal_orb',
            E: 'terramity:super_sniffers_pelt',
            F: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('moonstone:candle', 1),
        [
            'DAD',
            'DBD',
            'DCD'
        ],
        {
            A: 'moonstone:evilcandle',
            B: 'moonstone:nightmare_virus',
            C: 'celestial_artifacts:undead_charm',
            D: '#minecraft:candles'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_redemption_deception', 1),
        [
            'DAD',
            'DBD',
            'DCD'
        ],
        {
            A: 'dummmmmmy:target_dummy',
            B: 'celestial_artifacts:undead_charm',
            C: 'gobber2:gobber2_medallion_healing',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_redemption_down_and_out', 1),
        [
            'FEF',
            'FDF',
            'ABC'
        ],
        {
            A: 'twilightfinalexpansion:solidified_rune',
            B: 'moonstone:nightmare_virus',
            C: 'twilightfinalexpansion:solidified_rune',
            D: 'moonstone:nightmare_base_reversal_orb',
            E: 'moonstone:mayhemcrystal',
            F: 'kubejs:eclipse_fragment'
        }
    )
    event.shaped(
        Item.of('moonstone:hypocritical_self_esteem', 1),
        [
            'DAD',
            'DBD',
            'DCD'
        ],
        {
            A: 'iceandfire:cyclops_eye',
            B: 'hadean_breathe:guardian_greatsword',
            C: 'gobber2:gobber2_medallion_healing',
            D: 'celestial_artifacts:war_dead_badge'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_fool_betray', 1),
        [
            'DAD',
            'DBD',
            'DCD'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'moonstone:beacon',
            C: 'moonstone:nightmare_virus',
            D: '#iceandfire:dragon_armors'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_fool_bone', 1),
        [
            'ACA',
            'BAB',
            'ADA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'born_in_chaos_v1:shattered_skull',
            C: 'born_in_chaos_v1:lifestealer_skull',
            D: 'cataclysm:remnant_skull'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_fool_soul', 1),
        [
            ' FG',
            'CDE',
            'AB '
        ],
        {
            A: 'terramity:spiteful_soul',
            B: 'terramity:spectral_soul',
            C: 'terramity:accursed_soul',
            D: 'minecraft:stonecutter',
            E: 'terramity:lost_soul',
            F: 'born_in_chaos_v1:ethereal_spirit',
            G: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_insight_drug', 1),
        [
            'FEF',
            'FDF',
            'ABA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'moonstone:nightmare_base_black_eye_red',
            D: 'minecraft:cauldron',
            E: 'terramity:poisonguard_pendant',
            F: '#curios:medicine'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_insight_insane', 1),
        [
            'ABA',
            'ACA',
            'AAA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'terramity:chthonic_shell_casing',
            C: 'alexscaves:heart_of_iron'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_insight_collapse', 1),
        [
            'CDB',
            'BAB',
            'BDC'
        ],
        {
            A: 'gobber2:gobber2_glass_end',
            B: 'celestial_artifacts:amethyst_reinforce_plate',
            C: 'moonstone:soul_apple',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('moonstone:ring', 1),
        [
            'ABA',
            'ACA',
            'DAD'
        ],
        {
            A: 'hadean_breathe:haderite_ingot',
            B: 'terramity:band_of_power',
            C: 'gobber2:gobber2_ring_nether',
            D: 'moonstone:nightmare_virus'
        }
    )
    event.shapeless(
        Item.of('moonstone:hidden_blade', 1),
        [
            'twilightforest:ironwood_sword',
            'twilightforest:steeleaf_sword',
            'twilightforest:knightmetal_sword',
            'minecraft:nether_star',
            'twilightforest:fiery_sword',
            '#curios:nightmare',
            'twilightforest:ice_sword',
            'twilightforest:giant_sword',
            'twilightforest:glass_sword'
        ]
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_start_pod', 1),
        [
            'GAG',
            'BCD',
            'EGF'
        ],
        {
            A: 'legendary_monsters:spiky_shield',
            B: 'legendary_monsters:dinosaur_bone_shield',
            C: 'moonstone:ectoplasmshild',
            D: 'legendary_monsters:frostbitten_shield',
            E: 'legendary_monsters:buckler_of_annihilation',
            F: 'legendary_monsters:shulker_shield',
            G: 'moonstone:nightmare_virus'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_start_egg', 1),
        [
            'ABA',
            'ACA',
            'ADA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'cataclysm:sandstorm_in_a_bottle',
            C: 'legendary_monsters:skeletosaurus_egg',
            D: 'cataclysm:ancient_metal_block'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_base_start_power', 1),
        [
            'ABC',
            'DEF',
            'GHI'
        ],
        {
            A: 'cataclysm:abyssal_egg',
            B: 'kubejs:eclipse_fragment',
            C: 'moonstone:nightmare_virus',
            D: 'cataclysm:the_incinerator',
            E: 'celestial_artifacts:corrupt_badge',
            F: 'cataclysm:the_annihilator',
            G: 'minecraft:nether_star',
            H: 'terramity:prismatic_gauntlet',
            I: 'cataclysm:abyssal_egg'
        }
    )
    event.shaped(
        Item.of('moonstone:wolf', 1),
        [
            'AAA',
            'ABA',
            'ACA'
        ],
        {
            A: 'moonstone:nightmare_virus',
            B: 'born_in_chaos_v1:fangofthe_hound_leader',
            C: 'moonstone:soulbattery'
        }
    )
})

// 深渊修改
ServerEvents.recipes(event => {
    event.remove({output: 'moonstone:nightmareeye'})
    event.remove({output: 'moonstone:nightmaretreasure'})
    event.remove({output: 'moonstone:nightmare_head'})
    event.remove({output: 'moonstone:nightmare_cube'})
    event.shapeless(
        Item.of('moonstone:nightmare_head', 1),
        [
            'moonstone:nightmare_heart',
            'moonstone:nightmare_orb',
            'moonstone:nightmareanchor',
            'moonstone:nightmarecharm',
            'moonstone:ectoplasmcube',
            'moonstone:ectoplasmprism',
            'minecraft:ender_eye',
            'minecraft:ender_eye',
            'moonstone:rage_eye'
        ]
    )
    event.shapeless(
        Item.of('moonstone:nightmare_cube', 1),
        [
            'kubejs:wizard_fragment',
            'moonstone:thefruit',
            'moonstone:nightmarestone',
            'moonstone:nightmarewater',
            'moonstone:ectoplasmcube',
            'moonstone:ectoplasmprism',
            'minecraft:ender_eye',
            'kubejs:eclipse_fragment',
            'cataclysm:witherite_ingot'
        ]
    )
    event.shaped(
        Item.of('moonstone:nightmaretreasure', 1),
        [
            'AAA',
            'BCD',
            'AAA'
        ],
        {
            A: 'minecraft:obsidian',
            B: 'moonstone:the_heart',
            C: 'moonstone:thefruit',
            D: 'moonstone:biggreedcrystal'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_orb', 1),
        [
            ' AA',
            'ABA',
            'AA '
        ],
        {
            A: 'moonstone:thefruit',
            B: 'alexscaves:tesla_bulb'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmareanchor', 1),
        [
            ' B ',
            ' C ',
            'ADA'
        ],
        {
            A: 'iceandfire:silver_ingot',
            B: 'legendary_monsters:monstrous_anchor',
            C: 'moonstone:thefruit',
            D: 'minecraft:respawn_anchor'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmaremoai', 1),
        [
            'FBG',
            'ACD',
            'FEF'
        ],
        {
            A: 'apotheosis:rectifier',
            B: 'moonstone:thefruit',
            C: 'minecraft:lantern',
            D: 'apotheosis:infused_seashelf',
            E: 'minecraft:campfire',
            F: 'minecraft:stone',
            G: 'celestial_artifacts:chaotic_pendant'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmare_heart', 1),
        [
            'ABA',
            'ACA',
            'ADA'
        ],
        {
            A: 'twilightforest:naga_scale',
            B: 'moonstone:thefruit',
            C: 'celestial_artifacts:nebula_cube',
            D: 'moonstone:ectoplasmsoul'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmarecharm', 1),
        [
            ' AB',
            ' CA',
            'D  '
        ],
        {
            A: 'moonstone:thefruit',
            B: 'twilightforest:lifedrain_scepter',
            C: 'gobber2:gobber2_medallion',
            D: 'celestial_core:soaring_wings'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmarewater', 1),
        [
            'BCD',
            'EEE',
            ' A '
        ],
        {
            A: 'moonstone:diemug',
            B: 'kubejs:wizard_fragment',
            C: 'celestial_core:treasure_fragment',
            D: 'kubejs:fear_fragment',
            E: 'minecraft:water_bucket'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmarestone', 1),
        [
            'AAA',
            'ABA',
            'ACA'
        ],
        {
            A: 'moonstone:thefruit',
            B: 'moonstone:nightmarewater',
            C: '#kubejs:gravestone'
        }
    )
    event.shaped(
        Item.of('moonstone:nightmarerotten', 1),
        [
            'BAB',
            'DCD',
            'FEF'
        ],
        {
            A: 'twilightfinalexpansion:solidified_rune',
            B: 'alexscaves:pure_darkness',
            C: 'cataclysm:essence_of_the_storm',
            D: 'gobber2:gobber2_ingot_nether',
            E: 'celestial_core:virtual_gold_ingot',
            F: 'moonstone:thefruit'
        }
    )
})

// 装备
ServerEvents.recipes(event => {
    event.remove({output: 'born_in_chaos_v1:dark_upgrade'})
    event.remove({output: 'born_in_chaos_v1:dark_metal_armor_helmet'})
    event.remove({output: 'born_in_chaos_v1:dark_metal_armor_chestplate'})
    event.remove({output: 'born_in_chaos_v1:dark_metal_armor_leggings'})
    event.remove({output: 'born_in_chaos_v1:dark_metal_armor_boots'})
    event.remove({output: 'born_in_chaos_v1:nightmare_mantleofthe_night_helmet'})
    event.remove({output: 'born_in_chaos_v1:nightmare_mantleofthe_night_chestplate'})
    event.remove({output: 'born_in_chaos_v1:nightmare_mantleofthe_night_leggings'})
    event.remove({output: 'born_in_chaos_v1:nightmare_mantleofthe_night_boots'})
    event.remove({output: 'terramity:ruby_armor_helmet'})
    event.remove({output: 'terramity:ruby_armor_chestplate'})
    event.remove({output: 'terramity:ruby_armor_leggings'})
    event.remove({output: 'terramity:ruby_armor_boots'})
    event.remove({output: 'cataclysm:ignitium_helmet'})
    event.remove({output: 'cataclysm:ignitium_chestplate'})
    event.remove({output: 'cataclysm:ignitium_leggings'})
    event.remove({output: 'cataclysm:ignitium_boots'})
    event.blasting('terramity:ruby', 'cataclysm:ignitium_ingot')
    event.blasting('5x cataclysm:ignitium_ingot', 'celestial_artifacts:red_ruby_bracelet')
    event.smithing(
        'born_in_chaos_v1:dark_metal_armor_helmet',
        'born_in_chaos_v1:dark_upgrade',
        'born_in_chaos_v1:nightmare_mantleofthe_night_helmet',
        'gobber2:gobber2_ingot_nether'
    )
    event.smithing(
        'born_in_chaos_v1:dark_metal_armor_chestplate',
        'born_in_chaos_v1:dark_upgrade',
        'born_in_chaos_v1:nightmare_mantleofthe_night_chestplate',
        'gobber2:gobber2_ingot_nether'
    )
    event.smithing(
        'born_in_chaos_v1:dark_metal_armor_leggings',
        'born_in_chaos_v1:dark_upgrade',
        'born_in_chaos_v1:nightmare_mantleofthe_night_leggings',
        'gobber2:gobber2_ingot_nether'
    )
    event.smithing(
        'born_in_chaos_v1:dark_metal_armor_boots',
        'born_in_chaos_v1:dark_upgrade',
        'born_in_chaos_v1:nightmare_mantleofthe_night_boots',
        'gobber2:gobber2_ingot_nether'
    )
    event.smithing(
        'terramity:ruby_armor_helmet',
        'cataclysm:ignitium_upgrade_smithing_template',
        'minecraft:netherite_helmet',
        'terramity:ruby'
    )
    event.smithing(
        'terramity:ruby_armor_chestplate',
        'cataclysm:ignitium_upgrade_smithing_template',
        'minecraft:netherite_chestplate',
        'terramity:ruby'
    )
    event.smithing(
        'terramity:ruby_armor_leggings',
        'cataclysm:ignitium_upgrade_smithing_template',
        'minecraft:netherite_leggings',
        'terramity:ruby'
    )
    event.smithing(
        'terramity:ruby_armor_boots',
        'cataclysm:ignitium_upgrade_smithing_template',
        'minecraft:netherite_boots',
        'terramity:ruby'
    )
    event.shaped(
        Item.of('born_in_chaos_v1:nightmare_mantleofthe_night_boots', 1),
        [
            'C C',
            'A A',
            'B B'
        ],
        {
            A: 'born_in_chaos_v1:dark_metal_nugget',
            B: 'born_in_chaos_v1:monster_skin',
            C: 'twilightforest:naga_scale'
        }
    )
    event.shaped(
        Item.of('born_in_chaos_v1:nightmare_mantleofthe_night_helmet', 1),
        [
            'ADA',
            'ABA',
            'C C'
        ],
        {
            A: 'born_in_chaos_v1:monster_skin',
            B: 'born_in_chaos_v1:nightmare_stalker_skull',
            C: 'born_in_chaos_v1:dark_metal_nugget',
            D: 'twilightforest:naga_scale'
        }
    )
    event.shaped(
        Item.of('born_in_chaos_v1:nightmare_mantleofthe_night_leggings', 1),
        [
            'ABA',
            'C C',
            'A A'
        ],
        {
            A: 'born_in_chaos_v1:monster_skin',
            B: 'born_in_chaos_v1:dark_metal_ingot',
            C: 'twilightforest:naga_scale'
        }
    )
    event.shaped(
        Item.of('born_in_chaos_v1:nightmare_mantleofthe_night_chestplate', 1),
        [
            'A A',
            'BCB',
            'BBB'
        ],
        {
            A: 'born_in_chaos_v1:dark_metal_ingot',
            B: 'born_in_chaos_v1:monster_skin',
            C: 'kubejs:nightmare_origin'
        }
    )
    event.smithing(
        'cataclysm:ignitium_boots',
        'cataclysm:ignitium_upgrade_smithing_template',
        'terramity:ruby_armor_boots',
        'alexscaves:tectonic_shard'
    )
    event.smithing(
        'cataclysm:ignitium_chestplate',
        'cataclysm:ignitium_upgrade_smithing_template',
        'terramity:ruby_armor_chestplate',
        'alexscaves:tectonic_shard'
    )
    event.smithing(
        'cataclysm:ignitium_helmet',
        'cataclysm:ignitium_upgrade_smithing_template',
        'terramity:ruby_armor_helmet',
        'alexscaves:tectonic_shard'
    )
    event.smithing(
        'cataclysm:ignitium_leggings',
        'cataclysm:ignitium_upgrade_smithing_template',
        'terramity:ruby_armor_leggings',
        'alexscaves:tectonic_shard'
    )
    // 分割一下
    event.smithing(
        'hadean_breathe:enforcer_boots',
        'hadean_breathe:haderite_ingot',
        'terramity:ruby_armor_boots',
        'kubejs:abyss_fruit'
    )
    event.smithing(
        'hadean_breathe:enforcer_chestplate',
        'hadean_breathe:haderite_ingot',
        'terramity:ruby_armor_chestplate',
        'kubejs:abyss_fruit'
    )
    event.smithing(
        'hadean_breathe:enforcer_hood',
        'hadean_breathe:haderite_ingot',
        'terramity:ruby_armor_helmet',
        'kubejs:abyss_fruit'
    )
    event.smithing(
        'hadean_breathe:enforcer_leggings',
        'hadean_breathe:haderite_ingot',
        'terramity:ruby_armor_leggings',
        'kubejs:abyss_fruit'
    )
})

// 背包宠物
ServerEvents.recipes(event => {
    event.remove({output: 'explorerscompass:explorerscompass'})
    event.remove({output: 'inventorypets:pet_nether_portal'})
    event.remove({output: 'inventorypets:pet_sponge'})
    event.remove({output: 'inventorypets:item_petrifier'})
    event.remove({output: 'inventorypets:pet_juggernaut'})
    event.remove({output: 'inventorypets:pet_moon'})
    event.remove({output: /.*inventorypets:pet_meta*./})
    event.shapeless(
        Item.of('explorerscompass:explorerscompass', 1),
        [
            'minecraft:compass',
            'inventorypets:pet_biome',
            'kubejs:resonance_booster'
        ]
    )
    event.shapeless(
        Item.of('inventorypets:pet_moon', 1),
        [
            'twilightfinalexpansion:moon_block'
        ]
    )
})
// eyyyyyyyyyyyyyyyes
ServerEvents.recipes(event => {
    event.remove({output: 'iceandfire:fire_stew'})
    event.remove({output: 'cataclysm:flame_eye'})
    event.remove({output: 'cataclysm:monstrous_eye'})
    event.remove({output: 'cataclysm:void_eye'})
    event.remove({output: 'cataclysm:storm_eye'})
    event.remove({output: 'cataclysm:abyss_eye'})
    event.remove({output: 'cataclysm:abyssal_sacrifice'})
    event.remove({output: 'cataclysm:mech_eye'})
    event.remove({output: 'cataclysm:cursed_eye'})
    event.remove({output: 'cataclysm:desert_eye'})
    event.shapeless(
        Item.of('iceandfire:fire_stew', 1),
        [
            'minecraft:bowl',
            'kubejs:secret_sauce',
            'iceandfire:fire_lily'
        ]
    )
    event.shaped(
        Item.of('cataclysm:abyss_eye', 1),
        [
            '#OA',
            'OEO',
            'BO#'
        ],
        {
            '#': 'minecraft:crying_obsidian',
            O: 'minecraft:obsidian',
            E: 'minecraft:ender_eye',
            A: 'gobber2:gobber2_ingot_nether',
            B: 'cataclysm:essence_of_the_storm'
        }
    )
    event.shaped(
        Item.of('cataclysm:storm_eye', 1),
        [
            '#L#',
            'EVE',
            'CWC'
        ],
        {
            '#': 'minecraft:prismarine_shard',
            W: 'minecraft:water_bucket',
            E: 'minecraft:diamond',
            V: 'gobber2:gobber2_ingot_nether',
            C: 'minecraft:prismarine_crystals',
            L: 'minecraft:lightning_rod'
        }
    )
    event.shapeless(
        Item.of('cataclysm:abyssal_sacrifice', 1),
        [
            'cataclysm:blessed_amethyst_crab_meat',
            'alexscaves:dinosaur_chop',
            'cataclysm:crystallized_coral',
            'minecraft:diamond_block',
            'minecraft:heart_of_the_sea',
            'minecraft:emerald_block',
            'minecraft:iron_block',
            'minecraft:amethyst_block',
            'minecraft:gold_block'
        ]
    )
    event.shaped(
        Item.of('cataclysm:mech_eye', 1),
        [
            '#I#',
            'AEA',
            '#I#'
        ],
        {
            A: 'cataclysm:black_steel_ingot',
            '#': 'minecraft:redstone_block',
            I: 'gobber2:gobber2_glass_nether',
            E: 'minecraft:nether_star'
        }
    )
    event.shaped(
        Item.of('cataclysm:cursed_eye', 1),
        [
            'ABC',
            'PEP',
            'GRG'
        ],
        {
            A: 'born_in_chaos_v1:elixir_of_vampirism',
            C: 'born_in_chaos_v1:elixirof_wither_resistance',
            G: 'minecraft:gold_ingot',
            B: 'kubejs:fear_fragment',
            P: 'minecraft:phantom_membrane',
            E: 'minecraft:ender_eye',
            R: 'terramity:accursed_soul'
        }
    )
    event.shaped(
        Item.of('cataclysm:desert_eye', 1),
        [
            'ACE',
            'DOG',
            'RCB'
        ],
        {
            A: 'minecraft:gold_ingot',
            C: 'minecraft:chiseled_sandstone',
            E: 'minecraft:emerald',
            D: 'minecraft:dead_bush',
            O: 'legendary_monsters:crystal_of_sandstorm',
            G: 'minecraft:cactus',
            R: 'gobber2:gobber2_ingot_nether',
            B: 'minecraft:bone'
        }
    )
    event.stonecutting('alexscaves:hollow_bone', 'minecraft:bone_block')
})

// 戈伯方块重新分解为 9 个对应锭
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('gobber2:gobber2_ingot', 9),
        ['gobber2:gobber2_block']
    )
    event.shapeless(
        Item.of('gobber2:gobber2_ingot_nether', 9),
        ['gobber2:gobber2_block_nether']
    )
    event.shapeless(
        Item.of('gobber2:gobber2_ingot_end', 9),
        ['gobber2:gobber2_block_end']
    )
})