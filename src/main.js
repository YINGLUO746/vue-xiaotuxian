import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import '@/styles/common.scss'
import router from './router'
import App from './App.vue'

import { getCategory } from './apis/test.js'
getCategory().then(res => {
    console.log(res);

})

const app = createApp(App)

app.use(router)
app.use(ElementPlus)
app.mount('#app')