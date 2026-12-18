//购物车模块
import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useUserStore } from "./userStore";
import { insertCartAPI, findNewCartListAPI, delCartAPI, updateCartAPI, selectedAllCartAPI } from "@/apis/cart";

export const useCartStore = defineStore('cart', () => {
    const userStore = useUserStore()
    const isLogin = computed(() => userStore.userInfo.token)
    const updateCartList = async () => {
        const res = await findNewCartListAPI()
        cartList.value = res.result
    }
    //1.定义state
    const cartList = ref([])
    //2.定义action
    const addCart = async (goods) => {
        const { skuId, count } = goods
        //登录状态检查
        if (isLogin.value) {
            await insertCartAPI({ skuId, count })
            await updateCartList()
        }
        else {
            //购物车操作
            //已添加过:count+相应数量
            //没有添加过:直接push
            const item = cartList.value.find((item) => goods.skuId === item.skuId)
            if (item) {
                item.count += goods.count;
            }
            else {
                cartList.value.push(goods)
            }
        }

    }
    //删除购物车物品
    const delCart = async (skuId) => {
        if (isLogin.value) {
            await delCartAPI([skuId])
            await updateCartList()
        } else {
            //找到要删除项的下标
            const idx = cartList.value.findIndex((item) => skuId === item.skuId)
            cartList.value.splice(idx, 1)
        }

    }
    //清除购物车
    const clearCart = () => {
        cartList.value = []
    }
    //全选功能（乐观更新）
    const allCheck = async (selected) => {
        //先记录原状态，接口失败时用来回滚
        const snapshot = cartList.value.map(item => ({ item, selected: item.selected }))
        //先改本地，界面立即响应
        cartList.value.forEach(item => item.selected = selected)

        if (isLogin.value) {
            try {
                //再同步后端，以服务端数据为准
                await selectedAllCartAPI(selected, cartList.value.map(item => item.skuId))
                await updateCartList()
            } catch {
                //失败：恢复到操作前
                snapshot.forEach(({ item, selected }) => item.selected = selected)
            }
        }
    }

    //单选功能（乐观更新）
    const singleCheck = async (skuId, selected) => {
        const item = cartList.value.find((item) => item.skuId === skuId)
        const old = item.selected
        //先改本地，界面立即响应
        item.selected = selected

        if (isLogin.value) {
            try {
                await updateCartAPI(skuId, { count: item.count, selected })
                await updateCartList()
            } catch {
                //失败：回滚
                item.selected = old
            }
        }
    }
    //修改数量
    const updateCount = async (skuId, count) => {
        if (!isLogin.value) return
        const item = cartList.value.find((item) => item.skuId === skuId)
        try {
            await updateCartAPI(skuId, { count, selected: item.selected })//接口是整条更新，只传count有可能把勾选状态冲掉
            await updateCartList()
        } catch {
            //失败：重新拉服务端数据，把数量还原成真实值
            await updateCartList().catch(() => { })
        }
    }
    //是否全选
    const isAll = computed(() => cartList.value.length > 0 && cartList.value.every((item) => item.selected))
    //计算属性
    //1.总数
    const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
    //2.总价
    const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))
    //3.已选择数量
    const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
    //4.已选择的价钱
    const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))


    return {
        cartList,
        allCount,
        allPrice,
        isAll,
        selectedCount,
        selectedPrice,
        updateCartList,
        clearCart,
        allCheck,
        addCart,
        delCart,
        singleCheck,
        updateCount
    }
}, {
    persist: true
})