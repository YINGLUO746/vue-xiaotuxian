//把components里面的所有组件进行全局化注册
//通过插件方式
import Imgview from "./Imgview/index.vue"
import XtxSKU from "./XtxSku/index.vue";

export const componentPlugin = {
    install(app) {
        app.component('XtxImgview', Imgview)//component全局注册组件 API
        app.component('XtxSKU', XtxSKU)
    }
}