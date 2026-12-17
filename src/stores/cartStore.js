//购物车模块
import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useUserStore } from "./userStore";
import { insertCartAPI, findNewCartListAPI, delCartAPI } from "@/apis/cart";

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
    //全选功能
    const allCheck = (selected) => {
        cartList.value.forEach(item => item.selected = selected)
    }

    //单选功能
    const singleCheck = (skuId, selected) => {
        const item = cartList.value.find((item) => item.skuId === skuId)
        item.selected = selected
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
        singleCheck
    }
}, {
    persist: true
})