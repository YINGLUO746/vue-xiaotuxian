import httpInstance from "@/utils/http";

//获取详情接口
export const getCheckoutAPI = () => {
    return httpInstance({
        url: '/member/order/pre'
    })
}

//创建订单
export const creatBillAPI = (data) => {
    return httpInstance({
        url: '/member/order',
        method: 'POST',
        data
    })
}

//添加收货地址
export const addAddressAPI = (data) => {
    return httpInstance({
        url: '/member/address',
        method: "POST",
        data
    })
}
