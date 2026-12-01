import httpInstance from "@/utils/http";

/**
 * 获取 SKU 的库存/价格有效性
 * @param {string} skuId
 */
export const getSkuStockAPI = (skuId) => {
    return httpInstance({
        url: `/goods/stock/${skuId}`
    })
}