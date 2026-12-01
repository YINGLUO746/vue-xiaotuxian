import { getSkuStockAPI } from '@/apis/goods'

/**
 * 校验单个 SKU 是否可购买
 * @param {string} skuId
 * @returns {Promise<{skuId:string, valid:boolean, stock:number, isEffective:boolean, error:boolean}>}
 */
export const fetchSkuStock = async (skuId) => {
    try {
        const res = await getSkuStockAPI(skuId)
        const { stock, isEffective } = res.result
        return {
            skuId,
            valid: Boolean(isEffective) && stock > 0,//两个条件都满足才可以购买
            stock,
            isEffective,
            error: false
        }
    } catch (e) {
        // 接口异常（401/网络等）统一当作不可购买，避免阻塞流程
        return { skuId, valid: false, stock: 0, isEffective: false, error: true }
    }
}

/**
 * 批量校验 SKU（并发）
 * @param {string[]} skuIds
 * @returns {Promise<Map<string, object>>}
 */
export const fetchSkuStockMap = async (skuIds = []) => {
    const list = await Promise.all(skuIds.map(fetchSkuStock))
    return new Map(list.map(item => [item.skuId, item]))
}