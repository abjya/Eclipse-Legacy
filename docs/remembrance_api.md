# 影中追思 KubeJS 接口

入口类：

```js
const RemembranceAPI = Java.loadClass('com.abjya.eclipse_legacy.remembrance.RemembranceAPI')
```

## 物品与 NBT

- 物品：`eclipse_legacy:remembrance`
- 特质 NBT：`traits`，字符串列表
- 情绪特质：`grief` 悲恸、`wrath` 愤怒、`longing` 眷恋、`hope` 希望
- BOSS 特质：`boss:<feature>`。吸收时读取 BOSS 的 `KubeJSPersistentData.feature`；如果 `feature` 本身已经以 `boss:` 开头则直接使用
- 双特质追思：`traits: ['grief', 'wrath']`
- 三特质追思：`traits: ['grief', 'wrath', 'boss:<feature>']`
- 获得第三特质后，前两个情绪特质不变，第三个特质追加在末尾

## 槽位

- Curios 槽位 ID：`remembrance`
- 每个玩家有三个「回忆」槽位
- 只有 `eclipse_legacy:remembrance` 能放进该槽位
- `getActiveRemembrances` 只读取这些 Curios 槽位，按槽位顺序最多返回三个；不再读取主背包

## 方法

| 方法 | 返回 | 说明 |
|---|---|---|
| `getTraits(stack)` | `List<String>` | 读取一件追思的 `traits`；空物品返回空列表 |
| `make(String... traits)` | `ItemStack` | 新建一件带指定特质的追思 |
| `setTraits(stack, List<String>)` | `void` | 修改一件追思的 `traits` NBT；传入的列表会被复制成 NBT 列表 |
| `getActiveRemembrances(player)` | `List<ItemStack>` | 读取玩家「回忆」槽位里的追思，最多三个 |
| `getActiveTraitLists(player)` | `List<List<String>>` | 每件生效追思对应的特质列表，顺序与槽位顺序一致 |
| `comboKey(stack)` | `String` | 把该追思的全部特质排序后用 `+` 连接；三特质时会包含 `boss:` |
| `getTraitName(trait)` | `String` | 返回显示名；未知特质原样返回 |
| `getTraitComponent(trait)` | `Component` | 返回可放进 tooltip 的特质文本；`boss:<id>` 会去掉 `boss:`，能解析实体 ID 时显示实体名 |
| `addTraitTooltip(trait, text)` | `void` | 给某个特质追加一条 tooltip 文本 |
| `getTraitTooltips(trait)` | `List<String>` | 读取某个特质的 tooltip 文本 |
| `addComboTooltip(comboKey, text)` | `void` | 给某个完整组合键追加一条 tooltip 文本 |
| `getComboTooltips(comboKey)` | `List<String>` | 读取某个完整组合键的 tooltip 文本 |

`addTraitTooltip` / `addComboTooltip` 建议在脚本顶层只注册一次；tooltip 文本支持 `§` 颜色码。

## 读取当前生效追思的示例

```js
const RemembranceAPI = Java.loadClass('com.abjya.eclipse_legacy.remembrance.RemembranceAPI')

const PAIR_EROSION = {
    'grief+wrath': 0.12,
    'grief+longing': -0.06,
    'grief+hope': 0.03,
    'longing+wrath': 0.08,
    'hope+wrath': -0.04,
    'hope+longing': -0.10
}

PlayerEvents.tick(event => {
    let player = event.player
    if (event.level.time % 20 !== 0) return

    let active = RemembranceAPI.getActiveRemembrances(player)

    for (let i = 0; i < active.size(); i++) {
        let traits = RemembranceAPI.getTraits(active.get(i))
        if (traits.size() < 2) continue

        let a = String(traits.get(0))
        let b = String(traits.get(1))
        let pairKey = [a, b].sort().join('+')
        let baseDelta = PAIR_EROSION[pairKey] || 0

        let bossTrait = null
        if (traits.size() >= 3) {
            bossTrait = String(traits.get(2))
        }

        // baseDelta 是双特质基础值
        // bossTrait 是第三特质，形如 boss:<feature>
        // 在这里按 (pairKey, bossTrait) 叠加上 BOSS 扩展效果
    }
})
```

注意：`comboKey(stack)` 会把全部特质一起排序，因此三特质时得到的是三特质键；如果只想查双特质，直接用前两个特质自行拼接即可，示例里的 `pairKey` 就是这种做法。

## tooltip 注册示例

```js
RemembranceAPI.addComboTooltip('grief+wrath', '§7余烬：侵蚀指数 +0.12')
RemembranceAPI.addTraitTooltip('boss:kubejs:void_eye', '§7虚空之眼回响')
```

## 当前边界

- 侵蚀指数实际的加成/扣减脚本尚未写在这份文档里；`PAIR_EROSION` 是之后 KJS 效果脚本要接的表
- 第三特质的 BOSS 扩展规则尚未定稿；接口只负责读出特质和提供 tooltip 注册
- 修改 Curios 槽位配置和本模组 Java 改动后需要重启游戏；KJS 脚本改动用 `/reload`
