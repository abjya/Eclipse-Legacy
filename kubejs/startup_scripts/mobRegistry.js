EntityJSEvents.attributes(event => {
    event.modify("kubejs:blight_zombie", attributes =>{
        attributes.add("minecraft:generic.max_health",50)
        attributes.add("minecraft:generic.attack_damage", 5)
        attributes.add("minecraft:generic.movement_speed", 0.05)
    })
    event.modify("kubejs:blight_silverfish", attributes =>{
        attributes.add("minecraft:generic.max_health",10)
        attributes.add("minecraft:generic.attack_damage", 2)
        attributes.add("minecraft:generic.movement_speed", 0.07)
    })
    event.modify("kubejs:blight_sovereign", attributes =>{
        attributes.add("minecraft:generic.max_health",800)
        attributes.add("minecraft:generic.attack_damage", 10)
        attributes.add("minecraft:generic.movement_speed", 0)
    })
})

// 影蚀尸
StartupEvents.registry('entity_type', event => {
    let builder = event.create('blight_zombie', 'entityjs:mob')
        .mobCategory('MONSTER')
        .followLeashSpeed(0.3)
        .sized(0.6, 1.95)
        .isPersistenceRequired(true)
        .onTargetChanged(context => {
            let mob = context.entity;
            mob.setHealth(Math.min(mob.getHealth() + 1, mob.getMaxHealth()));
            let target = context.target;
            if (target) {
                let targetId = String(target.uuid);
                if (mob.persistentData.getString('lastTarget') !== targetId) {
                    mob.persistentData.putString('lastTarget', targetId);
                    mob.triggerAnim('Controller', 'target_found');
                    let server = mob.server;
                    if (server) {
                        server.scheduleInTicks(24, tick => {
                            if (!mob || !mob.isAlive()) return;
                            let current = mob.getTarget();
                            if (current && String(current.uuid) === targetId) {
                                mob.triggerAnim('Controller', 'chase_loop');
                            } else if (!current) {
                                mob.triggerAnim('Controller', 'idle_loop');
                            }
                        });
                    }
                }
            } else {
                mob.persistentData.putString('lastTarget', '');
                mob.triggerAnim('Controller', 'idle_loop');
            }
        })
    builder.addAnimationController('Controller', 1, event => {
        event.addTriggerableAnimation('found_target', 'target_found', 'play_once');
        event.addTriggerableAnimation('chase', 'chase_loop', 'loop');
        event.addTriggerableAnimation('idle', 'idle_loop', 'loop');
        event.thenLoop('idle');
        return true;
    })
})

// 蚀巢虫
StartupEvents.registry('entity_type', event => {
    let builder = event.create('blight_silverfish', 'entityjs:mob')
        .mobCategory('MONSTER')
        .followLeashSpeed(0.5)
        .sized(0.4, 0.3)
        .isPersistenceRequired(true)
    builder.addAnimationController('Controller', 1, event => {
        event.thenLoop('idle');
        return true;
    })
})

// 影蚀统御者
StartupEvents.registry('entity_type', event => {
    let builder = event.create('blight_sovereign', 'entityjs:mob')
        .mobCategory('MONSTER')
        .followLeashSpeed(0.5)
        .sized(0.6, 1.95)
        .isPersistenceRequired(true)
    builder.addAnimationController('Controller', 1, event => {
        event.thenLoop('idle');
        return true;
    })
})

// 虚空之眼
StartupEvents.registry('entity_type', event => {
    let builder = event.create('void_eye', 'entityjs:mob')
        .defaultDeathPose(false)
        .mobCategory('MONSTER')
        .followLeashSpeed(0.5)
        .sized(4, 4.1)
        .isPersistenceRequired(true)
        .textureResource(entity => {
            let ratio = entity.getHealth() / Math.max(1, entity.getMaxHealth());
            if (ratio <= 0.25) return 'kubejs:textures/entity/void_eye_overload.png';
            if (ratio <= 0.75) return 'kubejs:textures/entity/void_eye_awakened.png';
            return 'kubejs:textures/entity/void_eye.png';
        })
    builder.addAnimationController('VE', 5, controllerEvent => {
        controllerEvent.addTriggerableAnimation('spawning', 'spawning', 'play_once');
        controllerEvent.addTriggerableAnimation('idle', 'idle', 'loop');
        controllerEvent.addTriggerableAnimation('charge_cast', 'charge_cast', 'play_once');
        controllerEvent.addTriggerableAnimation('slam_impact', 'slam_impact', 'play_once');
        controllerEvent.addTriggerableAnimation('phase_shift', 'phase_shift', 'play_once');
        controllerEvent.addTriggerableAnimation('hurt_recoil', 'hurt_recoil', 'play_once');
        controllerEvent.thenLoop('idle');
        return true;
    })
})

EntityJSEvents.attributes(event => {
    event.modify('kubejs:void_eye', builder => {
        builder.add('minecraft:generic.max_health', 600000)
        builder.add('minecraft:generic.armor', 999)
        builder.add('minecraft:generic.armor_toughness', 200)
        builder.add('moonstone:all_attack', 4)
    })
})

// 蚀影之球
StartupEvents.registry('entity_type', event => {
    let builder = event.create('void_breath', 'entityjs:mob').isPushable(false)
        .isAttackable(entity => {
            return false;
        })
        .sized(1, 1)
    builder.addAnimationController('VE', 5, controllerEvent => {
        controllerEvent.thenPlayAndHold('spawning')
        return true;
    })
})
