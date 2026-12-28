// 大部分参考了mcmod上的教程）

const $ServerLevel = Java.loadClass('net.minecraft.server.level.ServerLevel');
const $StructurePlaceSettings = Java.loadClass('net.minecraft.world.level.levelgen.structure.templatesystem.StructurePlaceSettings');
const $Rotation = Java.loadClass('net.minecraft.world.level.block.Rotation');
const $Mirror = Java.loadClass('net.minecraft.world.level.block.Mirror');
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

function placeStructure(level, structurePath, pos) {
    if (!(level instanceof $ServerLevel)) {
        return false;
    }

    const manager = level.getServer().getStructureManager();
    const location = new $ResourceLocation('eclipse_legacy', structurePath);
    const template = manager.get(location);

    if (!template.isPresent()) {
        return false;
    }

    const [x, y, z] = pos;
    template.ifPresent((temp) => {
        temp.placeInWorld(
            level,
            new BlockPos(x, y, z),
            new BlockPos(x, y, z),
            new $StructurePlaceSettings()
                .setRotation($Rotation.NONE)
                .setMirror($Mirror.NONE),
            level.getRandom(),
            2
        );
    });
    return true;
}

ServerEvents.loaded((event) => {
    const server = event.server;
    const data = server.persistentData;

    if (data.getBoolean('genesis_place_placed')) {
        return;
    }

    const level = server.getLevel('minecraft:the_end');
    if (!(level instanceof $ServerLevel)) {
        return;
    }

    server.schedule(5, () => {
        const success = placeStructure(
            level,
            'the_place_of_genesis',
            [32767, 200, 64]
        );

        if (success) {
            data.putBoolean('genesis_place_placed', true);
        }
    });
});