
//图片懒加载
import { useIntersectionObserver } from '@vueuse/core'
export const lazyPlugin = {
    install(app) {
        app.directive('img-lazy', {
            mounted(el, binding) {
                //binding:binding.value
                const { stop } = useIntersectionObserver(
                    el,
                    ([{ isIntersecting }]) => {
                        // console.log(isIntersecting);//测试图片是否在视口时加载
                        if (isIntersecting) {
                            if (binding.value) {
                                el.src = binding.value
                            }
                            stop()
                        }
                    }
                )
                el._stopLazy = stop;
            },
            unmounted(el) {
                el._stopLazy?.()//卸载时清除，避免泄露
            }
        })
    }
}