// 顺便解决一下没有属性的问题
// 哦nb
ForgeModEvents.onEvent('net.minecraftforge.event.entity.EntityAttributeModificationEvent', event => {
    event.getTypes().forEach(entityType => {
        if (entityType === 'minecraft:player') return;

        if (event.has(entityType, 'moonstone:all_attack')) return;

        event.add(entityType, 'moonstone:all_attack');
    })
    event.getTypes().forEach(entityType => {
        if (entityType === 'minecraft:player') return;

        if (event.has(entityType, 'moonstone:hurt')) return;

        event.add(entityType, 'moonstone:hurt');
    })
})
EntityJSEvents.attributes(event => {
    event.modify('cataclysm:ignis', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 160)
        modifyBuilder.add('celestial_core:regen_rate', 1.5)
    })
    event.modify('cataclysm:netherite_monstrosity', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 170)
        modifyBuilder.add('minecraft:generic.armor', 50)
    })
    event.modify('cataclysm:ender_guardian', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 300)
        modifyBuilder.add('attributeslib:dodge_chance', 0.5)
        modifyBuilder.add('minecraft:generic.armor', 40)
    })
    event.modify('terramity:gob', modifyBuilder => {
        modifyBuilder.add('attributeslib:dodge_chance', 0.9)
        modifyBuilder.add('celestial_core:regen_rate', 2)
    })
    event.modify('terramity:virtue', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.armor', 100)
        modifyBuilder.add('moonstone:hurt', -0.5)
    })
    event.modify('terramity:gundalf', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.armor', 5)
        modifyBuilder.add('moonstone:hurt', 0.5)
        modifyBuilder.add('l2damagetracker:magic_damage', 2)
    })
    event.modify('terramity:enchanter_merlin', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.armor', 6)
        modifyBuilder.add('moonstone:hurt', 0.7)
        modifyBuilder.add('l2damagetracker:magic_damage', 1.3)
    })
    event.modify('terramity:sorceress_circe', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.armor', 6)
        modifyBuilder.add('moonstone:hurt', 0.05)
        modifyBuilder.add('l2damagetracker:magic_damage', 1.3)
    })
    event.modify('cataclysm:the_harbinger', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 5000)
        modifyBuilder.add('minecraft:generic.armor', 200)
        modifyBuilder.add('celestial_core:regen_rate', 0.8)
        modifyBuilder.add('attributeslib:crit_chance', 0.9)
        modifyBuilder.add('attributeslib:crit_damage', 1.5)
    })
    event.modify('twilightforest:ur_ghast', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.armor', 0)
        modifyBuilder.add('celestial_core:regen_rate', 0.5)
        modifyBuilder.add('moonstone:all_attack', 1.5)
        modifyBuilder.add('moonstone:hurt', 1.2)
    })
    event.modify('twilightforest:snow_queen', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.armor', 80)
        modifyBuilder.add('moonstone:hurt', 0.5)
        modifyBuilder.add('attributeslib:cold_damage', 1.8)
    })
    event.modify('twilightforest:hydra', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.attack_damage', 40)
        modifyBuilder.add('minecraft:generic.armor', 85)
        modifyBuilder.add('moonstone:hurt', 1.2)
        modifyBuilder.add('attributeslib:fire_damage', 1.8)
    })
    event.modify('alexscaves:luxtructosaurus', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 1500)
        modifyBuilder.add('minecraft:generic.attack_damage', 5)
        modifyBuilder.add('moonstone:all_attack', 0.8)
        modifyBuilder.add('minecraft:generic.armor', 30)
        modifyBuilder.add('attributeslib:fire_damage', 1.3)
    })
    event.modify('alexscaves:magnetron', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 1000)
        modifyBuilder.add('moonstone:all_attack', 2.5)
        modifyBuilder.add('minecraft:generic.armor', 500)
        modifyBuilder.add('celestial_core:regen_rate', 0.5)
    })
    event.modify('cataclysm:the_leviathan', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 10000)
        modifyBuilder.add('moonstone:all_attack', 1.2)
        modifyBuilder.add('minecraft:generic.armor', 200)
        modifyBuilder.add('celestial_core:regen_rate', 0.8)
    })
    event.modify('twilightfinalexpansion:lord_of_plateau', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 12000)
        modifyBuilder.add('moonstone:all_attack', 1.2)
        modifyBuilder.add('minecraft:generic.armor', 120)
        modifyBuilder.add('celestial_core:regen_rate', 5)
        modifyBuilder.add('l2damagetracker:magic_damage', 1.1)
        modifyBuilder.add('attributeslib:dodge_chance', 0.2)
    })
    event.modify('twilightfinalexpansion:cube_of_the_apocalypse', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 16000)
        modifyBuilder.add('moonstone:all_attack', 0.5)
        modifyBuilder.add('minecraft:generic.armor', 200)
        modifyBuilder.add('celestial_core:regen_rate', 0.8)
        modifyBuilder.add('l2damagetracker:magic_damage', 0.5)
    })
    event.modify('twilightfinalexpansion:the_sunrise_and_moonset_of_twilight_forest', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 21000)
        modifyBuilder.add('moonstone:all_attack', 6)
        modifyBuilder.add('minecraft:generic.armor', 10)
        modifyBuilder.add('celestial_core:regen_rate', 5)
        modifyBuilder.add('l2damagetracker:magic_damage', 6)
    })
    event.modify('minecraft:wither', modifyBuilder => {
        modifyBuilder.add('moonstone:all_attack', 4)
        modifyBuilder.add('minecraft:generic.armor', 120)
        modifyBuilder.add('celestial_core:regen_rate', 1.3)
    })
    event.modify('terramity:trial_guardian', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 3900)
        modifyBuilder.add('minecraft:generic.attack_damage', 50)
        modifyBuilder.add('minecraft:generic.armor', 300)
        modifyBuilder.add('celestial_core:regen_rate', 0.5)
        modifyBuilder.add('l2damagetracker:magic_damage', 0.6)
    })
    event.modify('alexscaves:watcher', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 2500)
        modifyBuilder.add('minecraft:generic.attack_damage', 20)
        modifyBuilder.add('moonstone:all_attack', 1.2)
        modifyBuilder.add('minecraft:generic.armor', 60)
        modifyBuilder.add('l2damagetracker:magic_damage', 0.4)
    })
    event.modify('alexscaves:forsaken', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 2300)
        modifyBuilder.add('moonstone:all_attack', 1.1)
        modifyBuilder.add('minecraft:generic.armor', 60)
        modifyBuilder.add('celestial_core:regen_rate', 1.7)
        modifyBuilder.add('l2damagetracker:magic_damage', 1.5)
    })
    event.modify('alexscaves:licowitch', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 9999)
        modifyBuilder.add('minecraft:generic.armor', 70)
        modifyBuilder.add('celestial_core:regen_rate', 20)
        modifyBuilder.add('l2damagetracker:magic_damage', 5)
    })
    event.modify('cataclysm:maledictus', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 1200)
        modifyBuilder.add('moonstone:all_attack', 0.9)
        modifyBuilder.add('minecraft:generic.armor', 160)
        modifyBuilder.add('moonstone:hurt', 0.3)
        modifyBuilder.add('celestial_core:regen_rate', 30)
        modifyBuilder.add('l2damagetracker:magic_damage', 2)
        modifyBuilder.add('attributeslib:cold_damage', 1.3)
    })
    event.modify('terramity:super_sniffer', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.attack_damage', 15)
        modifyBuilder.add('moonstone:all_attack', 5)
        modifyBuilder.add('minecraft:generic.armor', 125)
        modifyBuilder.add('moonstone:hurt', 0.9)
        modifyBuilder.add('celestial_core:regen_rate', 1.1)
    })
    event.modify('hadean_breathe:hadean_enforcer', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 5600)
        modifyBuilder.add('moonstone:all_attack', 0.9)
        modifyBuilder.add('minecraft:generic.armor', 80)
        modifyBuilder.add('celestial_core:regen_rate', 2)
        modifyBuilder.add('l2damagetracker:magic_damage', 1.2)
        modifyBuilder.add('attributeslib:fire_damage', 4)
    })
    event.modify('cataclysm:scylla', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 4200)
        modifyBuilder.add('moonstone:all_attack', 0.95)
        modifyBuilder.add('minecraft:generic.armor', 500)
        modifyBuilder.add('celestial_core:regen_rate', 0.9)
        modifyBuilder.add('l2damagetracker:magic_damage', 1.4)
        modifyBuilder.add('minecraft:generic.attack_knockback', 1.9)
        modifyBuilder.add('tacz:tacz.bullet_resistance', 0.4)
        modifyBuilder.add('attributeslib:current_hp_damage', 0.01)
    })
    event.modify('cataclysm:ancient_remnant', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 3700)
        modifyBuilder.add('minecraft:generic.armor', 100)
        modifyBuilder.add('celestial_core:regen_rate', 0.2)
        modifyBuilder.add('l2damagetracker:magic_damage', 0.6)
        modifyBuilder.add('minecraft:generic.attack_knockback', 1.1)
        modifyBuilder.add('tacz:tacz.bullet_resistance', 0.1)
    })
    event.modify('minecraft:ender_dragon', modifyBuilder => {
        modifyBuilder.add('minecraft:generic.max_health', 10000)
        modifyBuilder.add('minecraft:generic.armor', 600)
        modifyBuilder.add('moonstone:all_attack', 3)
    })
})
