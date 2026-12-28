// 梦到哪里写哪里
const Mob = Java.loadClass('net.minecraft.world.entity.Mob')
const Component = Java.loadClass('net.minecraft.network.chat.Component');
const Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes');

StartupEvents.registry('entity_type', event => {
    event.create('scholar', 'entityjs:mob').isPersistenceRequired(true)
        .isAttackable(entity => {
            return false;
        })
        .sized(0.6, 1.8)
})
EntityJSEvents.createAttributes(event => {
    event.create("kubejs:scholar", attribute => {
        attribute.add("minecraft:generic.max_health", 999999)
        attribute.add("minecraft:generic.armor", 999999)
        attribute.add("minecraft:generic.armor_toughness", 999999)
        
    })
})

StartupEvents.registry('entity_type', event => {
    event.create('wandering_bard', 'entityjs:mob').isPersistenceRequired(true)
        .isAttackable(entity => {
            return false;
        })
        .sized(0.6, 1.8)
})
EntityJSEvents.createAttributes(event => {
    event.create("kubejs:wandering_bard", attribute => {
        attribute.add("minecraft:generic.max_health", 999999)
        attribute.add("minecraft:generic.armor", 999999)
        attribute.add("minecraft:generic.armor_toughness", 999999)
        
    })
})

StartupEvents.registry('entity_type', event => {
    event.create('anvil_smith', 'entityjs:mob').isPersistenceRequired(true)
        .isAttackable(entity => {
            return false;
        })
        .sized(0.6, 1.8)
})
EntityJSEvents.createAttributes(event => {
    event.create("kubejs:anvil_smith", attribute => {
        attribute.add("minecraft:generic.max_health", 999999)
        attribute.add("minecraft:generic.armor", 999999)
        attribute.add("minecraft:generic.armor_toughness", 999999)
        
    })
})

StartupEvents.registry('entity_type', event => {
    event.create('campfire_cook', 'entityjs:mob').isPersistenceRequired(true)
        .isAttackable(entity => {
            return false;
        })
        .sized(0.6, 1.8)
})
EntityJSEvents.createAttributes(event => {
    event.create("kubejs:campfire_cook", attribute => {
        attribute.add("minecraft:generic.max_health", 999999)
        attribute.add("minecraft:generic.armor", 999999)
        attribute.add("minecraft:generic.armor_toughness", 999999)
        
    })
})