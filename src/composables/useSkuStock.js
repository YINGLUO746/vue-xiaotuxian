import { computed, ref } from 'vue'
import { fetchSkuStock } from '@/utils/stock'

const STATUS = {
    IDLE: 'idle',//还没选完规格
    LOADING: 'loading',//正在校验
    SUCCESS: 'success',//校验完成
    ERROR: 'error'//接口失败
}

/**
 * SKU 库存校验（详情页用）
 * - 选完规格调用 validateSku(sku)
 * - 页面直接用 addCartDisabled / canBuy / tipText
 */
export function useSkuStock() {
    //当前选中SKU的校验结果，页面模板直接消费
    const skuInfo = ref({
        skuId: '',
        stock: 0,
        isEffective: false,
        status: STATUS.IDLE
    })

    // 加购按钮禁用：未选规格不禁用（点击时提示）；校验中/失败/失效/无货则禁用
    const addCartDisabled = computed(() => {
        const { status, isEffective, stock } = skuInfo.value
        if (status === STATUS.IDLE) return false
        if (status !== STATUS.SUCCESS) return true
        return !isEffective || stock <= 0
    })

    // 加购前二次判断
    const canBuy = computed(() => {
        const { status, isEffective, stock } = skuInfo.value
        return status === STATUS.SUCCESS && isEffective && stock > 0
    })

    // 提示文案
    const tipText = computed(() => {
        const { status, isEffective, stock } = skuInfo.value
        if (status === STATUS.LOADING) return '正在校验库存…'
        if (status === STATUS.ERROR) return '库存校验失败，请重新选择规格'
        if (status === STATUS.SUCCESS) {
            if (!isEffective) return '该商品已下架或价格失效，暂时无法购买'
            if (stock <= 0) return '该规格暂时无货'
            return `库存 ${stock} 件`
        }
        return ''//idle不显示
    })

    const tipType = computed(() => {
        const { status, isEffective, stock } = skuInfo.value
        if (status === STATUS.LOADING) return 'loading'
        if (status === STATUS.ERROR) return 'error'
        if (status === STATUS.SUCCESS && (!isEffective || stock <= 0)) return 'error'
        return 'ok'
    })

    // 竞态守卫：用户快速点击不同规格时，旧请求可能会在后面返回
    //用递增的id保证只有最后一次的请求写入状态
    let reqId = 0
    const validateSku = async (sku) => {
        if (!sku || !sku.skuId) {
            skuInfo.value = { skuId: '', stock: 0, isEffective: false, status: STATUS.IDLE }
            return
        }
        const current = ++reqId
        skuInfo.value = { ...skuInfo.value, skuId: sku.skuId, status: STATUS.LOADING }

        const result = await fetchSkuStock(sku.skuId)
        if (current !== reqId) return

        //登录过期：全局已提示并跳转，这里回到未校验状态，避免误报"无货"
        if (result.unauthorized) {
            skuInfo.value = { skuId: '', stock: 0, isEffective: false, status: STATUS.IDLE }
            return
        }

        skuInfo.value = {
            skuId: sku.skuId,
            stock: result.stock,
            isEffective: result.isEffective,
            status: result.error ? STATUS.ERROR : STATUS.SUCCESS
        }
    }

    return { skuInfo, addCartDisabled, canBuy, tipText, tipType, validateSku }
}