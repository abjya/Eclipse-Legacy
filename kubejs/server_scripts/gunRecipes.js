ServerEvents.recipes(event => {
    event.remove({output: 'tacz:gun_smith_table'})
    event.shaped(
        Item.of('tacz:gun_smith_table', 1),
        [
            'LAL',
            'IBI',
            'I I'
        ],
        {
            A: '#kubejs:hammer',
            L: '#minecraft:logs',
            I: '#forge:ingots/iron',
            B: 'minecraft:iron_block'
        }
    )
    event.remove({id: 'tacz:gun/aa12'})
    event.remove({id: 'tacz:gun/ai_awp'})
    event.remove({id: 'tacz:gun/uzi'})
    event.remove({id: 'tacz:gun/ak47'})
    event.remove({id: 'tacz:gun/aug'})
    event.remove({id: 'tacz:gun/b93r'})
    event.remove({id: 'tacz:gun/cz75'})
    event.remove({id: 'tacz:gun/db_long'})
    event.remove({id: 'tacz:gun/db_short'})
    event.remove({id: 'tacz:gun/deagle'})
    event.remove({id: 'tacz:gun/deagle_golden'})
    event.remove({id: 'tacz:gun/fn_evolys'})
    event.remove({id: 'tacz:gun/fn_fal'})
    event.remove({id: 'tacz:gun/g36k'})
    event.remove({id: 'tacz:gun/glock_17'})
    event.remove({id: 'tacz:gun/hk_g3'})
    event.remove({id: 'tacz:gun/hk_mk23'})
    event.remove({id: 'tacz:gun/hk_mp5a5'})
    event.remove({id: 'tacz:gun/hk416d'})
    event.remove({id: 'tacz:gun/kar98'})
    event.remove({id: 'tacz:gun/lonetrail'})
    event.remove({id: 'tacz:gun/m4a1'})
    event.remove({id: 'tacz:gun/m9a4'})
    event.remove({id: 'tacz:gun/m16a1'})
    event.remove({id: 'tacz:gun/m16a4'})
    event.remove({id: 'tacz:gun/m95'})
    event.remove({id: 'tacz:gun/m107'})
    event.remove({id: 'tacz:gun/m249'})
    event.remove({id: 'tacz:gun/m320'})
    event.remove({id: 'tacz:gun/m700'})
    event.remove({id: 'tacz:gun/m870'})
    event.remove({id: 'tacz:gun/m1014'})
    event.remove({id: 'tacz:gun/m1911'})
    event.remove({id: 'tacz:gun/minigun'})
    event.remove({id: 'tacz:gun/mk14'})
    event.remove({id: 'tacz:gun/p90'})
    event.remove({id: 'tacz:gun/p320'})
    event.remove({id: 'tacz:gun/qbz_95'})
    event.remove({id: 'tacz:gun/qbz_191'})
    event.remove({id: 'tacz:gun/rhino357'})
    event.remove({id: 'tacz:gun/rpg7'})
    event.remove({id: 'tacz:gun/rpk'})
    event.remove({id: 'tacz:gun/scar_h'})
    event.remove({id: 'tacz:gun/scar_l'})
    event.remove({id: 'tacz:gun/sks_tactical'})
    event.remove({id: 'tacz:gun/spas_12'})
    event.remove({id: 'tacz:gun/spr15hb'})
    event.remove({id: 'tacz:gun/springfield1873'})
    event.remove({id: 'tacz:gun/taurus500'})
    event.remove({id: 'tacz:gun/timeless50'})
    event.remove({id: 'tacz:gun/type_81'})
    event.remove({id: 'tacz:gun/ump45'})




















































    

    // TACZ 1.2.0 新增枪械：删除默认配方
    event.remove({ id: 'tacz:gun/svd' })
    event.remove({ id: 'tacz:gun/m1866' })
    event.remove({ id: 'tacz:gun/ak12' })
    event.remove({ id: 'tacz:gun/scar_mk20' })
    event.remove({ id: 'tacz:gun/ak74m' })
    event.remove({ id: 'tacz:gun/mk18' })
    event.remove({ id: 'tacz:gun/urgi' })
    event.remove({ id: 'tacz:gun/hk_mp7a1' })
    event.remove({ id: 'tacz:gun/qr_24' })
    event.remove({ id: 'tacz:gun/hcar' })
    event.remove({ id: 'tacz:gun/mrad' })
    event.remove({ id: 'tacz:gun/tec_9' })
    event.remove({ id: 'tacz:gun/mcx_spear_lt' })
    event.remove({ id: 'tacz:gun/pkm' })
    event.remove({ id: 'tacz:gun/hm50b' })
    event.remove({ id: 'tacz:gun/m1897' })

    // 删除 Blue Archive 枪包默认配方
    event.remove({ id: 'bluearchive:gun/ako' })
    event.remove({ id: 'bluearchive:gun/ayane' })
    event.remove({ id: 'bluearchive:gun/azusa' })
    event.remove({ id: 'bluearchive:gun/chinatsu' })
    event.remove({ id: 'bluearchive:gun/fuuka' })
    event.remove({ id: 'bluearchive:gun/haruna' })
    event.remove({ id: 'bluearchive:gun/hina' })
    event.remove({ id: 'bluearchive:gun/hoshino' })
    event.remove({ id: 'bluearchive:gun/ibuki' })
    event.remove({ id: 'bluearchive:gun/iroha' })
    event.remove({ id: 'bluearchive:gun/kurumi' })
    event.remove({ id: 'bluearchive:gun/makoto' })
    event.remove({ id: 'bluearchive:gun/midori' })
    event.remove({ id: 'bluearchive:gun/mika' })
    event.remove({ id: 'bluearchive:gun/miku' })
    event.remove({ id: 'bluearchive:gun/miyako' })
    event.remove({ id: 'bluearchive:gun/miyuu' })
    event.remove({ id: 'bluearchive:gun/moe' })
    event.remove({ id: 'bluearchive:gun/momoi' })
    event.remove({ id: 'bluearchive:gun/natsu' })
    event.remove({ id: 'bluearchive:gun/niko' })
    event.remove({ id: 'bluearchive:gun/noa' })
    event.remove({ id: 'bluearchive:gun/nonomi' })
    event.remove({ id: 'bluearchive:gun/otogi' })
    event.remove({ id: 'bluearchive:gun/serika' })
    event.remove({ id: 'bluearchive:gun/shiroko' })
    event.remove({ id: 'bluearchive:gun/toki' })
    event.remove({ id: 'bluearchive:gun/wakamo' })
    event.remove({ id: 'bluearchive:gun/wakamoswim' })
    event.remove({ id: 'bluearchive:gun/yukino' })
    event.remove({ id: 'bluearchive:gun/yuuka' })


    // 枪械配方（按梯队 BOSS 掉落）































    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:aa12",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:ai_awp",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:ak47",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:aug",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:b93r",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:cz75",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:db_long",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:db_short",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:deagle",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:deagle_golden",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:fn_evolys",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:fn_fal",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:g36k",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:glock_17",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:hk416d",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:hk_g3",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:hk_mk23",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:smg_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:hk_mp5a5",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:kar98",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:lonetrail",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m1014",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 2 },
            { item: { item: "kubejs:eclipse_cata_heart" }, count: 1 },
            { item: { item: "terramity:chthonic_shell_casing" }, count: 2 }
        ],
        result: {
            type: "gun",
            id: "tacz:m107",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m16a1",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:m16a4",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:m1911",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m249",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:m320",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m4a1",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:m700",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m870",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m95",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:m9a4",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:minigun",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:mk14",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:p320",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:smg_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:p90",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:qbz_191",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:qbz_95",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:rhino357",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:rpg7",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:rpk",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:scar_h",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:scar_l",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:sks_tactical",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:spas_12",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:spr15hb",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:springfield1873",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:taurus500",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:taurus943",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:timeless50",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:type_81",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:smg_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:ump45",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:smg_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:uzi",
            count: 1
        }
    })

    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:smg_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:vector45",
            count: 1
        }
    })


    // BA 涂装配方：任意原型枪 + 虹彩碎片








    // BA 涂装：工作台，任意原型枪 + 虹彩碎片








    // BA 涂装：TACZ 工作台，原型材料 + 虹彩碎片








    // TACZ 1.2.0 新增枪械：svd（第1梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:svd",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：m1866（第1梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:m1866",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：ak12（第1梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:ak12",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：scar_mk20（第1梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "twilightforest:naga_scale" }, count: 2 },
            { item: { item: "graveyard:black_bone_staff" }, count: 1 },
            { item: { item: "minecraft:gold_ingot" }, count: 4 }
        ],
        result: {
            type: "gun",
            id: "tacz:scar_mk20",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：ak74m（第2梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:ak74m",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：mk18（第2梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:mk18",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：urgi（第2梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:urgi",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：hk_mp7a1（第2梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:smg_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:hk_mp7a1",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：qr_24（第3梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:qr_24",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：hcar（第3梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:hcar",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：mrad（第3梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:mrad",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：tec_9（第3梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:pistol_slide" }, count: 1 },
            { item: { item: "cataclysm:ignitium_ingot" }, count: 2 },
            { item: { item: "cataclysm:lava_power_cell" }, count: 1 },
            { item: { item: "cataclysm:gauntlet_of_guard" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:tec_9",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：mcx_spear_lt（第4梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:rifle_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:mcx_spear_lt",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：pkm（第4梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:machine_gun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:pkm",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：hm50b（第4梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:sniper_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:hm50b",
            count: 1
        }
    })
    // TACZ 1.2.0 新增枪械：m1897（第4梯队）
    event.custom({
        type: "tacz:gun_smith_table_crafting",
        materials: [
            { item: { item: "kubejs:shotgun_bolt" }, count: 1 },
            { item: { item: "terramity:energized_core" }, count: 2 },
            { item: { item: "terramity:iridescent_shard" }, count: 2 },
            { item: { item: "cataclysm:essence_of_the_storm" }, count: 1 }
        ],
        result: {
            type: "gun",
            id: "tacz:m1897",
            count: 1
        }
    })
})