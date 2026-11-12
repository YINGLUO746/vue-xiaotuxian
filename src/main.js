import { createApp } from 'vue'
import { createPinia } from 'pinia'
//数据持久化
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

//自定义插件引入

//1.懒加载
import { lazyPlugin } from '@/directives/index'
//全局组件
import { componentPlugin } from './components'

import ElementPlus from 'element-plus'
// Element Plus 组件样式（配合 vite.config.js 里的 additionalData 自定义主题）
import 'element-plus/theme-chalk/src/index.scss'
import '@/styles/common.scss'
import router from './router'
import App from './App.vue'

const pinia = createPinia()
const app = createApp(App)
//注册持久化插件
pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.use(lazyPlugin)
app.use(componentPlugin)
app.mount('#app')

