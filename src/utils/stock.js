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
            error: false,
            unauthorized: false
        }
    } catch (e) {
        // 401 是登录过期，不是商品失效：http 拦截器已提示并跳转，这里只做标记
        if (e.response?.status === 401) {
            return { skuId, valid: false, stock: 0, isEffective: false, error: false, unauthorized: true }
        }
        // 其余（网络、500 等）才算校验失败
        return { skuId, valid: false, stock: 0, isEffective: false, error: true, unauthorized: false }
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