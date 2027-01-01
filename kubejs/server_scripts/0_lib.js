// 专门写个运行库会显得我很厉害
// 不过这里还有一些不知道放哪里的东西
const ItemUseStartEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Start')
const ItemUseFinishEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Finish')
const ItemUseStopEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Stop')
const LivingDamageEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingDamageEvent');
const LivingHurtEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingHurtEvent');
const LivingAttackEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingAttackEvent')
const LivingDeathEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingDeathEvent');
const LivingHealEvent = Java.loadClass('net.minecraftforge.event.entity.living.LivingHealEvent');
const MobEffectRemoveEvent = Java.loadClass('net.minecraftforge.event.entity.living.MobEffectEvent$Remove')
const MobEffectExpireEvent = Java.loadClass('net.minecraftforge.event.entity.living.MobEffectEvent$Expired')
const AnvilUpdateEvent = Java.loadClass('net.minecraftforge.event.AnvilUpdateEvent')
const PickupXpEvent = Java.loadClass('net.minecraftforge.event.entity.player.PlayerXpEvent$PickupXp');
const CriticalHitEvent = Java.loadClass('net.minecraftforge.event.entity.player.CriticalHitEvent');
const PlayerTickEvent = Java.loadClass('net.minecraftforge.event.TickEvent$PlayerTickEvent');
const IronGolem = Java.loadClass('net.minecraft.world.entity.animal.IronGolem');
const LivingEntityUseItemEvent$Finish = Java.loadClass('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Finish');
const DamageTypes = Java.loadClass('net.minecraft.world.damagesource.DamageTypes');
let MobEffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance');
const ApothCriticalStrikeEvent = Java.loadClass('dev.shadowsoffire.attributeslib.api.ApothCriticalStrikeEvent');
const ListTag = Java.loadClass('net.minecraft.nbt.ListTag');
const StringTag = Java.loadClass('net.minecraft.nbt.StringTag');
const Projectile = Java.loadClass('net.minecraft.world.entity.projectile.Projectile')
const IntegryProperty = Java.loadClass('net.minecraft.world.level.block.state.properties.IntegerProperty')
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
const ResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
const DamageTypeTags = Java.loadClass('net.minecraft.tags.DamageTypeTags')
const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
const Registries = Java.loadClass('net.minecraft.core.registries.Registries')
const EntityAnchor = Java.loadClass('net.minecraft.commands.arguments.EntityAnchorArgument$Anchor');
const LivingSpawnCheckEvent = Java.loadClass('net.minecraftforge.event.entity.living.MobSpawnEvent$FinalizeSpawn')
const SpawnResult = Java.loadClass('net.minecraftforge.eventbus.api.Event$Result')

// 深渊
const ABYSSAL_MAGIC = ResourceKey.create(
    Registries.DAMAGE_TYPE, 
    new ResourceLocation('celestial_core', 'abyssal_magic')
)
// 子弹，不过应该用不到？
const BULLET = ResourceKey.create(
    Registries.DAMAGE_TYPE, 
    new ResourceLocation('tacz', 'bullet')
)
const curiosHelper = Java.loadClass('top.theillusivec4.curios.api.CuriosApi').getCuriosHelper();// getCuriosHelper()真弃用了吗（
const UUID = Java.loadClass('java.util.UUID');
let Player = Java.loadClass('net.minecraft.world.entity.player.Player')
let Naga = Java.loadClass('twilightforest.entity.boss.Naga')
let UrGhast = Java.loadClass('twilightforest.entity.boss.UrGhast')
let Magnetron = Java.loadClass('com.github.alexmodguy.alexscaves.server.entity.living.MagnetronEntity')
const CORE_ITEM = 'kubejs:eclipse_core_base';
const SEED_ITEM = 'kubejs:erosion_seed';
const HEART_ITEM = 'kubejs:devouring_heart';
const EMBER_ITEM = 'kubejs:void_ember';
const ABYSS_ITEM = 'moonstone:nightmareeye';

// 又是类轮......
function countItems(player, itemId) {
    if (!player.isPlayer()) return 0;
    let inventory = player.getInventory();
    let total = 0

    for (let i = 0; i < 37; i++) {
        if (inventory.getItem(i).id == itemId) {
            total += inventory.getItem(i).count;
        }
    }

    return total;
}
function getEffectName(effect) {
    const key = effect.getEffect().descriptionId;
    const spld = key.startsWith('effect.') ? key.substring('effect.'.length) : key;
    return String(spld).replace('.', ':');
}
function formatEntityType(typeStr) {
    if (!typeStr) return "";
    
    let result = String(typeStr);

    if (result.startsWith("entity.")) {
        result = result.substring(7);
    }

    let firstDotIndex = result.indexOf(".");
    if (firstDotIndex !== -1) {
        result = result.substring(0, firstDotIndex) + ":" + result.substring(firstDotIndex + 1);
    }
    
    return result;
}
// 没有随机数谁绷得住
function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
}
// 不知道为什么后面的都得global
global.isEquippedSeed = function(entity) {
    if (!entity) return false;
    return entity.isCuriosEquipped(SEED_ITEM);
}
global.isEquippedHeart = function(entity) {
    if (!entity) return false;
    return entity.isCuriosEquipped(HEART_ITEM);
}
global.isEquippedCore = function(entity) {
    if (!entity) return false;
    return entity.isCuriosEquipped(CORE_ITEM);
}
global.isEquippedSeed = function(entity) {
    if (!entity) return false;
    return entity.isCuriosEquipped(SEED_ITEM);
}
global.isEquippedEmber = function(entity) {
    if (!entity) return false;
    return entity.isCuriosEquipped(EMBER_ITEM);
}
function isEquippedAbyss(entity) {
    if (!entity) return false;
    return curiosHelper.findFirstCurio(entity, ABYSS_ITEM).isPresent();
}

// 谁是墓碑
ServerEvents.tags('item', event => {
    event.add('kubejs:gravestone', /.*gravestone.*/);
    // 有情绪特质的书籍与纸条
    event.add('kubejs:knowledge', 'kubejs:lore_research_notes');
    event.add('kubejs:knowledge', 'kubejs:lore_wall_log');
    event.add('kubejs:knowledge', 'kubejs:lore_heretic_notes');
    event.add('kubejs:knowledge', 'kubejs:lore_soldier_letter');
    event.add('kubejs:knowledge', 'kubejs:lore_blacksmith_letter');
    event.add('kubejs:knowledge', 'kubejs:lore_last_chant');
    event.add('kubejs:knowledge', 'kubejs:lore_medic_log');
    event.add('kubejs:knowledge', 'kubejs:lore_secret_letter');
    event.add('kubejs:knowledge', 'kubejs:lore_deserter_note');
    event.add('kubejs:knowledge', 'kubejs:lore_last_chant_two');
    event.add('kubejs:knowledge', 'kubejs:lore_fastfood_menu');
    event.add('kubejs:knowledge', 'kubejs:lore_engineer_notes');
    event.add('kubejs:knowledge', 'kubejs:lore_noble_love_letter');
    event.add('kubejs:knowledge', 'kubejs:lore_captain_log');
    event.add('kubejs:knowledge', 'kubejs:lore_bloody_message');
    event.add('kubejs:knowledge', 'kubejs:lore_tom_doodle');
    event.add('kubejs:knowledge', 'kubejs:lore_crumpled_paper');
    event.add('kubejs:hammer', /.*gobber2:gobber2_hammer.*/);
    event.add('kubejs:pixie_jar', /.*pixie_jar_(?!empty).*/);
    event.add('curios:scabbard', /.*scabbard.*/)
    event.add('curios:undying', 'terramity:focus_scarf')
    event.add('curios:undying', 'celestial_artifacts:soul_box')
    event.add('curios:undying', 'celestial_artifacts:cursed_totem')
    event.add('curios:undying', 'terramity:die_of_revival')
    event.add('curios:dying', 'celestial_artifacts:demon_curse')
    event.add('curios:undying', 'celestial_artifacts:holy_sword')
    event.add('curios:dying', 'celestial_artifacts:war_dead_badge')
    event.add('curios:abyss_eye', 'moonstone:nightmareeye')
    event.remove('curios:curio', 'moonstone:nightmareeye')
    event.remove('curios:back', /.*scabbard.*/)
    event.remove('curios:necklace', 'terramity:focus_scarf')
    event.remove('curios:charm', 'celestial_artifacts:soul_box')
    event.remove('curios:charm', 'celestial_artifacts:cursed_totem')
    event.remove('curios:charm', 'terramity:die_of_revival')
    event.remove('curios:charm', 'celestial_artifacts:demon_curse')
    event.remove('curios:charm', 'celestial_artifacts:war_dead_badge')
    event.remove('curios:charm', 'celestial_artifacts:holy_sword')
})

const MobEffectCategory = Java.loadClass('net.minecraft.world.effect.MobEffectCategory')

global.isHarmfulEffect = function(effect) {
    if (!effect) return false
    let mobEffect = effect.getEffect ? effect.getEffect() : effect
    if (!mobEffect || !mobEffect.getCategory) return false
    return mobEffect.getCategory() === MobEffectCategory.HARMFUL
}
