import httpInstance from "@/utils/http";


//加入购物车 
export function insertCartAPI({ skuId, count }) {
    return httpInstance({
        url: '/member/cart',
        method: 'POST',
        data: {
            skuId,
            count
        }
    })
}

//获取最新的购物车列表
export const findNewCartListAPI = () => {
    return httpInstance({
        url: '/member/cart'
    })
}
//删除购物车
export const delCartAPI = (ids) => {
    return httpInstance({
        url: '/member/cart',
        method: 'DELETE',
        data: {
            ids
        }
    })
}

//合并购物车
export const mergeCartAPI = (data) => {
    return httpInstance({
        url: '/member/cart/merge',
        method: 'POST',
        data
    })
}

//购物车数量/勾选情况更新
export const updateCartAPI = (skuId, data) => {
    return httpInstance({
        url: `/member/cart/${skuId}`,
        method: 'PUT',
        data//{count,selected}
    })
}

//全选/取消全选
export const selectedAllCartAPI = (selected, ids) => {
    return httpInstance({
        url: `/member/cart/selected`,
        method: 'PUT',
        data: {
            selected,
            ids
        }
    })
}