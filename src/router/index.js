import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/views/Layout/index.vue'



const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            component: Layout,
            children: [
                {
                    path: '',
                    component: () => import('@/views/Home/index.vue')
                },
                {
                    path: 'category/:id',
                    component: () => import('@/views/Category/index.vue')
                },
                {
                    path: 'category/sub/:id',
                    component: () => import('@/views/SubCategory/index.vue')
                },
                {
                    path: 'detail/:id',
                    component: () => import('@/views/Detail/index.vue')
                },
                {
                    path: 'cartlist',
                    component: () => import('@/views/CartList/index.vue')
                },
                {
                    path: 'checkout',
                    component: () => import('@/views/Checkout/index.vue')
                },
                {
                    path: 'pay',
                    component: () => import('@/views/pay/index.vue')
                },
                {
                    path: 'paycallback', // 注意路径，必须是paycallback
                    component: () => import('@/views/pay/PayBack.vue')
                },
                {
                    path: 'member',
                    component: () => import('@/views/Member/index.vue'),
                    children: [
                        {
                            path: '',
                            component: () => import('@/views/Member/components/UserInfo.vue')
                        },
                        {
                            path: 'address',
                            component: () => import('@/views/Member/components/UserAddress.vue')
                        },
                        {
                            path: 'order',
                            component: () => import('@/views/Member/components/UserOrder.vue')
                        }
                    ]
                },
                {
                    path: ':pathMatch(.*)*',
                    component: () => import('@/views/NotFound/index.vue')
                },

            ]

        },
        {
            path: '/login',
            component: () => import('@/views/Login/index.vue')
        }
    ],
    //路由滚动行为定制
    scrollBehavior() {
        return {
            top: 0,
            behavior: 'smooth'
        }
    }
})

export default router