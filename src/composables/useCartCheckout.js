import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCartStore } from '@/stores/cartStore'
import { fetchSkuStock } from '@/utils/stock'

/**
 * 购物车结算前校验
 * 用法：const { checking, goCheckout } = useCartCheckout()
 */
export function useCartCheckout(targetPath = '/checkout') {
    const cartStore = useCartStore()
    const router = useRouter()
    const checking = ref(false)

    const goCheckout = async () => {
        //防止重复点击
        if (checking.value) return
        //只校验勾选的商品
        const selectedList = cartStore.cartList.filter(item => item.selected)
        if (selectedList.length === 0) {
            ElMessage.warning('请先选择要结算的商品')
            return
        }

        checking.value = true
        try {
            // 1. 并发校验所有选中商品
            const checkedList = await Promise.all(
                selectedList.map(async (item) => {
                    const result = await fetchSkuStock(item.skuId)
                    return {
                        item,
                        valid: result.valid,
                        unauthorized: result.unauthorized
                    }
                })
            )
            // 登录过期：全局拦截器已提示并跳转，不能把商品当失效剔除
            if (checkedList.some(c => c.unauthorized)) return

            const invalidList = checkedList.filter(c => !c.valid).map(c => c.item)

            // 2. 有失效商品：确认后剔除
            if (invalidList.length > 0) {
                await ElMessageBox.confirm(
                    `有 ${invalidList.length} 件商品已失效或库存不足，将自动从购物车剔除，是否继续结算？`,
                    '提示',
                    {
                        confirmButtonText: '继续结算',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }
                )
                for (const item of invalidList) {
                    await cartStore.delCart(item.skuId)
                }
            }

            // 3. 还有选中商品才跳转
            if (cartStore.cartList.some(item => item.selected)) {
                router.push(targetPath)
            } else {
                ElMessage.warning('没有可结算的商品了')
            }
        } catch {
            // 用户点“取消”，或接口异常：留在购物车
        } finally {
            checking.value = false
        }
    }

    return { checking, goCheckout }
}