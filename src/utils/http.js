//axios基础封装
import axios from "axios";
import { ElMessage } from "element-plus";
import { useUserStore } from "@/stores/userStore";
import router from "@/router";

const httpInstance = axios.create({
    baseURL: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
    timeout: 50000
})

//拦截器
//1.axios请求拦截器
httpInstance.interceptors.request.use(config => {
    //从pinia获取token数据
    const userStore = useUserStore()
    const token = userStore.userInfo.token
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, e => Promise.reject(e))
//2.axios响应式拦截器
httpInstance.interceptors.response.use(res => res.data, e => {
    //统一错误提示
    const userStore = useUserStore()
    ElMessage({
        type: 'warning',
        message: e.response?.data?.message || '网络异常，请稍后重试'
    })

    //401token失效处理
    if (e.response?.status === 401) {
        userStore.clearUserInfo()
        router.push('/')
    }
    return Promise.reject(e)
})

export default httpInstance