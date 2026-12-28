ItemEvents.modification(event => {
    event.modify('moonstone:nightmare_base_redemption_down_and_out', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "minecraft:generic.max_health",
                    "identifier",
                    0.1,
                    'multiply_total'
                )
                .addAttribute(
                   "minecraft:generic.attack_damage",
                   "identifier",
                   0.1,
                   'multiply_total'
                )
        )
    })
    event.modify('moonstone:nightmare_base_reversal_mysterious', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:crit_chance",
                    "identifier",
                    0.05,
                    'multiply_total'
                )
                .addAttribute(
                    "attributeslib:crit_damage",
                    "identifier",
                    0.1,
                    'multiply_total'
                )
        )
    })
    event.modify('tarotcards:the_fool', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "minecraft:generic.movement_speed",
                    "f0e1d2c3-b4a5-6789-0123-456789abcdef",
                    -0.3,
                    'multiply_total'
                )
        )
    })
    event.modify('tarotcards:the_empress', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "minecraft:generic.max_health",
                    "7c9e6679-7425-40de-944b-e07fc1f90ae7",
                    -0.1,
                    'multiply_base'
                )
        )
    })
    event.modify('tarotcards:tarot_deck', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "l2damagetracker:crit_rate",
                    "4e5f6a7b-8c9d-4e2f-9a1b-2c3d4e5f6a7b",
                    0.2,
                    'addition'
                )
                .addAttribute(
                    "l2damagetracker:crit_damage",
                    "9a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
                    0.35,
                    'addition'
                )
                .addAttribute(
                    "celestial_core:regen_rate",
                    "2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
                    0.1,
                    'multiply_total'
                )
        )
    })
    event.modify('celestial_artifacts:emerald_ring', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "l2damagetracker:crit_rate",
                    "5d6e7f8a-9b0c-4d1e-8f2a-3b4c5d6e7f8a",
                    0.05,
                    'addition'
                )
                .addAttribute(
                    "minecraft:generic.luck",
                    "6e7f8a9b-0c1d-4e2f-8a3b-4c5d6e7f8a9b",
                    5,
                    'addition'
                )
        )
    })
    event.modify('celestial_artifacts:emerald_necklace', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:crit_chance",
                    "8a9b0c1d-2e3f-4a5b-9c6d-7e8f9a0b1c2d",
                    0.05,
                    'multiply_total'
                )
                .addAttribute(
                    "minecraft:generic.luck",
                    "3c4d5e6f-7a8b-4c9d-0e1f-2a3b4c5d6e7f",
                    0.05,
                    'multiply_total'
                )
        )
    })
    event.modify('moonstone:nightmare_base_black_eye_eye', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:crit_chance",
                    "6e7f8a9b-0c1d-4e2f-8a3b-4c5d6e7f8a9b",
                    -0.05,
                    'multiply_base'
                )
                .addAttribute(
                    "moonstone:all_attack",
                    "identifier",
                    0.02,
                    'multiply_base'
                )
        )
    })
    event.modify('moonstone:nightmare_base_black_eye_heart', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "celestial_core:regen_rate",
                    "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
                    -0.10,
                    'multiply_total'
                )
        )
    })
    event.modify('moonstone:nightmare_base_stone_virus', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "celestial_core:regen_rate",
                    "9b8c7d6e-5f4a-4b3c-8d2e-1f0a9b8c7d6e",
                    0.10,
                    'multiply_total'
                )
                .addAttribute(
                    "moonstone:heal",
                    "b9d8e7f6-5a4b-4c3d-8e2f-1a0b9c8d7e6f",
                    0.33,
                    'multiply_total'
                )
                .addAttribute(
                    "minecraft:generic.attack_damage",
                    "8f7e6d5c-4b3a-4c2d-9e1f-0a8b7c6d5e4f",
                    0.33,
                    'multiply_total'
                )
                .addAttribute(
                    "l2damagetracker:crit_rate",
                    "4d5e6f7a-8b9c-4d0e-8f1a-2b3c4d5e6f7a",
                    0.33,
                    'multiply_total'
                )
        )
    })
    event.modify('moonstone:redamout', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:armor_pierce",
                    "7e8f9a0b-1c2d-4e3f-9a8b-7c6d5e4f3a2b",
                    0.05,
                    'multiply_base'
                )
                .addAttribute(
                    "celestial_core:armor_penetration",
                    "2c3d4e5f-6a7b-4c8d-9e0f-1a2b3c4d5e6f",
                    0.03,
                    'multiply_base'
                )
        )
    })
    event.modify('moonstone:blueamout', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:overheal",
                    "5f6a7b8c-9d0e-4f1a-8b2c-3d4e5f6a7b8c",
                    0.05,
                    'multiply_base'
                )
        )
    })
    event.modify('moonstone:hidden_blade', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:crit_chance",
                    "3b4c5d6e-7f8a-4b9c-0d1e-2f3a4b5c6d7e",
                    0.09,
                    'multiply_base'
                )
        )
    })
    event.modify('moonstone:nightmaremoai', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:experience_gained",
                    "identifier",
                    1.2,
                    'multiply_base'
                )
        )
    })
    event.modify('celestial_artifacts:holy_talisman', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "minecraft:generic.luck",
                    "identifier",
                    2,
                    'multiply_base'
                )
                .addAttribute(
                    "minecraft:generic.max_health",
                    "identifier",
                    0.25,
                    'multiply_base'
                )
        )
    })
    event.modify('celestial_artifacts:amethyst_ring', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "minecraft:generic.attack_damage",
                    "identifier",
                    0.1,
                    'multiply_base'
                )
                .addAttribute(
                    "celestial_core:regen_rate",
                    "identifier",
                    0.4,
                    'multiply_total'
                )
        )
    })
    event.modify('celestial_artifacts:abyss_core', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "moonstone:all_attack",
                    "identifier",
                    0.5,
                    'multiply_base'
                )
        )
    })
    event.modify('celestial_artifacts:holy_necklace', item => {
        item.attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "attributeslib:dodge_chance",
                    "identifier",
                    0.25,
                    'multiply_base'
                )
                .addAttribute(
                    "minecraft:generic.max_health",
                    "identifier",
                    8,
                    'addition'
                )
        )
    })
})