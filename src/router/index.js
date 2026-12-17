import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/views/Layout/index.vue'
import { useUserStore } from '@/stores/userStore'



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

//登录守卫
const AUTH_PATHS = ['/member', '/checkout', '/pay']//需要登录的路径
const needAuth = (path) => AUTH_PATHS.some(p => path === p || path.startsWith(p + '/'))//防止把支付宝页面拦截

router.beforeEach((to) => {
    if (!needAuth(to.path)) {//不需要登录的页面直接放行
        return
    }
    const userStore = useUserStore()
    if (!userStore.userInfo.token) {//判断带不带token
        return {
            path: '/login',
            query: {
                redirect: to.fullPath
            }
        }
    }
})
export default router