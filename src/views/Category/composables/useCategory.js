//封装商品数据相关业务的代码
import { ref, onMounted, watch } from 'vue';
import { getCategoryAPI } from '@/apis/category';
import { useRoute } from 'vue-router'

export function useCategory() {
    const categoryDate = ref({})
    const route = useRoute()
    const getCategory = async () => {
        const res = await getCategoryAPI(route.params.id)//此处有带参数，需要获取路由参数
        categoryDate.value = res.result
    }
    onMounted(() => getCategory())
    watch(
        () => route.params.id,//getter函数：告诉watch要监听哪个数据
        () => getCategory()//监听的数据发生变化时执行
    )

    return {
        categoryDate
    }
}