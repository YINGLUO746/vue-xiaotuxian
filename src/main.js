import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { useIntersectionObserver } from '@vueuse/core'

import ElementPlus from 'element-plus'
// Element Plus 组件样式（配合 vite.config.js 里的 additionalData 自定义主题）
import 'element-plus/theme-chalk/src/index.scss'
import '@/styles/common.scss'
import router from './router'
import App from './App.vue'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.mount('#app')

//定义全局指令
app.directive('img-lazy', {
    mounted(el, binding) {
        //binding:binding.value
        useIntersectionObserver(
            el,
            ([{ isIntersecting }]) => {
                // console.log(isIntersecting);//测试图片是否在视口时加载
                if (isIntersecting) {
                    el.src = binding.value
                }
            }
        )
    }
})