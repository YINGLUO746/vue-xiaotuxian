import httpInstance from "@/utils/http";

//收货地址列表
export const getAddressListAPI = () => {
    return httpInstance({
        url: '/member/address'
    })
}

//新增收货地址
export const addAddressAPI = (data) => {
    return httpInstance({
        url: '/member/address',
        method: 'POST',
        data
    })
}

//修改收货地址
export const updateAddressAPI = (id, data) => {
    return httpInstance({
        url: `/member/address/${id}`,
        method: 'PUT',
        data
    })
}

//删除收货地址
export const deleteAddressAPI = (id) => {
    return httpInstance({
        url: `/member/address/${id}`,
        method: 'DELETE'
    })
}
