//购物车模块
import { defineStore } from "pinia";
import { ref } from "vue";

export const useCartStore = defineStore('cart', () => {
    //1.定义state
    const cartList = ref([])
    //2.定义action
    const addCart = (goods) => {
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
    return {
        cartList,
        addCart
    }
}, {
    persist: true
})