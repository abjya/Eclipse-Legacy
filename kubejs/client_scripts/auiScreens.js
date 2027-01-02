// AUI 测试界面快捷键：O = 追忆图鉴（静态数据）、P = 沉淀清单（注入真实数据）、U = 仪式之择（终末原型）
// 仅在无任何界面打开时生效
const AUIMinecraft = Java.loadClass('net.minecraft.client.Minecraft')
const AUIKeyEvent = Java.loadClass('net.minecraftforge.client.event.InputEvent$Key')
const AUIClientTick = Java.loadClass('net.minecraftforge.event.TickEvent$ClientTickEvent')
const DepositListBuilder = Java.loadClass('com.abjya.eclipse_legacy.deposit.DepositListBuilder')

let auiDepositJSON = null
let auiDepositPending = false
let auiDepositTries = 0

function auiCollectDeposit() {
    let mc = AUIMinecraft.getInstance()
    let entries = DepositListBuilder.build(mc.level.getRecipeManager(), mc.level.registryAccess())
    let inv = mc.player.getInventory()
    let counts = {}
    for (let i = 0; i < 37; i++) {
        let st = inv.getItem(i)
        if (!st || st.isEmpty()) continue
        let id = String(st.id)
        counts[id] = (counts[id] || 0) + st.count
    }
    let data = []
    for (let i = 0; i < entries.size(); i++) {
        let e = entries.get(i)
        let stack = e.stack()
        let hintText = ''
        let hints = e.killHints()
        if (hints && hints.size() > 0) {
            let arr = []
            for (let h = 0; h < hints.size(); h++) arr.push(String(hints.get(h)))
            hintText = arr.join('、')
        }
        let mats = []
        let mlist = e.materials()
        for (let m = 0; m < mlist.size(); m++) {
            let ms = mlist.get(m)
            let mstack = ms.stack()
            let mid = String(mstack.id)
            mats.push({
                name: mstack.getHoverName().getString(),
                id: mid,
                count: ms.count(),
                have: counts[mid] || 0
            })
        }
        data.push({
            name: stack.getHoverName().getString(),
            id: String(stack.id),
            required: e.required(),
            hint: hintText,
            materials: mats
        })
    }
    return JSON.stringify(data)
}

function auiOpenDeposit() {
    let mc = AUIMinecraft.getInstance()
    if (!mc.player) return
    try {
        auiDepositJSON = auiCollectDeposit()
    } catch (err) {
        console.error('[aui] deposit data failed: ' + err)
        auiDepositJSON = '[]'
    }
    auiDepositPending = true
    auiDepositTries = 0
    ApricityUI.screen('screens/deposit.html')
}

NativeEvents.onEvent(AUIKeyEvent, event => {
    if (event.getAction() !== 1) return
    let key = event.getKey()
    if (key !== 79 && key !== 80 && key !== 85) return
    let mc = AUIMinecraft.getInstance()
    if (mc.screen !== null || !mc.player) return
    try {
        if (key === 79) {
            ApricityUI.screen('screens/codex.html')
        } else if (key === 80) {
            auiOpenDeposit()
        } else if (key === 85) {
            ApricityUI.screen('screens/ritual.html')
        }
    } catch (err) {
        console.error('[aui] open failed: ' + err)
    }
})

NativeEvents.onEvent(AUIClientTick, event => {
    if (!auiDepositPending) return
    auiDepositTries++
    if (auiDepositTries > 200) {
        auiDepositPending = false
        return
    }
    let docs = ApricityUI.getDocument('screens/deposit.html')
    if (!docs || docs.length === 0) return
    let el = docs[0].getElementById('deposit-data')
    if (!el) return
    el.textContent = auiDepositJSON
    auiDepositPending = false
})
