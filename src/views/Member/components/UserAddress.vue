<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import { getAddressListAPI, addAddressAPI, updateAddressAPI, deleteAddressAPI } from '@/apis/address'
import { regionData } from '@/constants/region'

const route=useRoute()
const router=useRouter()
//列表数据
const list = ref([])
//加载盒子
const loading = ref(false)
const getList = async () => {
    loading.value = true
    try {
        const res = await getAddressListAPI()
        list.value = res.result || []
    } catch {
        //阻止异常继续冒泡
    } finally {
        loading.value = false
    }
}
onMounted(() => getList())

//默认地址排到最前面：isDefault 为 0 表示默认，升序排序即可
const sortedList = computed(() => {
    return [...list.value].sort((a, b) => a.isDefault - b.isDefault)
})
const fromCheckout = computed(() => route.query.from === 'checkout')
const choose = (item) => {
    router.push({
        path: '/checkout',
        query: { addressId: item.id }
    })
}

//根据省市区编码反查级联路径；老数据编码不合法时返回空数组
const findRegionPath = (p, c, d) => {
    const prov = regionData.find(x => x.value === p)
    if (!prov) return []
    const city = (prov.children || []).find(x => x.value === c)
    if (!city) return []
    const county = (city.children || []).find(x => x.value === d)
    return county ? [p, c, d] : []
}

//把列表项裁剪成"提交所需字段"
const toPayload = (a) => ({
    receiver: a.receiver,
    contact: a.contact,
    provinceCode: a.provinceCode,
    cityCode: a.cityCode,
    countyCode: a.countyCode,
    address: a.address,
    isDefault: a.isDefault
})

//弹窗：editingId 为空 = 新增，有值 = 编辑
const dialogVisible = ref(false)
const editingId = ref('')
const formRef = ref(null)
const submitting = ref(false)

//表单模板
const createForm = () => ({ 
    receiver: '',//收货人
    contact: '',//联系方式
    region: [],//省市区编码 [省, 市, 区]
    address: '',//地址
    isDefault: 1 //是否默认,0为默认
})
const form = ref(createForm())
//填写规则
const rules = {
    receiver: [{ required: true, message: '请填写收货人', trigger: 'blur' }],
    contact: [
        { required: true, message: '请填写联系方式', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
    ],
    region: [{ type: 'array', required: true, len: 3, message: '请选择省市区', trigger: 'change' }],
    address: [{ required: true, message: '请填写详细地址', trigger: 'blur' }]
}

const openAdd = () => {
    editingId.value = ''
    form.value = createForm()//重新创建表单
    dialogVisible.value = true
}
//编辑
const openEdit = (item) => {
    editingId.value = item.id
    form.value = {
        receiver: item.receiver,
        contact: item.contact,
        region: findRegionPath(item.provinceCode, item.cityCode, item.countyCode),
        address: item.address,
        isDefault: item.isDefault
    }
    dialogVisible.value = true
}
//提交
const submit = async () => {
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return

    submitting.value = true
    try {
        //把级联选中的 [省, 市, 区] 拆回后端要的三个字段
        const { region, ...rest } = form.value
        const payload = {
            ...rest,
            provinceCode: region[0],
            cityCode: region[1],
            countyCode: region[2]
        }
        if (editingId.value) {
            await updateAddressAPI(editingId.value, payload)
            ElMessage.success('修改成功')
        } else {
            await addAddressAPI(payload)
            ElMessage.success('添加成功')
        }
        dialogVisible.value = false
        await getList()
    } finally {
        submitting.value = false
    }
}
//移除
const remove = async (item) => {
    await deleteAddressAPI(item.id)
    ElMessage.success('已删除')
    await getList()
}

//设为默认：先取消其他默认，再设置当前
const setDefault = async (item) => {
    const others = list.value.filter(i => i.id !== item.id && i.isDefault === 0)
    for (const o of others) {
        await updateAddressAPI(o.id, { ...toPayload(o), isDefault: 1 })
    }
    await updateAddressAPI(item.id, { ...toPayload(item), isDefault: 0 })
    ElMessage.success('已设为默认地址')
    await getList()
}
</script>

<template>
    <div class="address-page">
        <div class="head">
            <h3>收货地址</h3>
            <el-button type="primary" @click="openAdd">新增收货地址</el-button>
        </div>
        <p class="tip" v-if="fromCheckout">点击「选择此地址」即可用于本次订单</p>
        <div class="list" v-loading="loading">
            <el-empty v-if="!loading && list.length === 0" description="还没有收货地址，先添加一个吧" class="empty" />

            <div class="item" v-for="item in sortedList" :key="item.id" :class="{ default: item.isDefault === 0 }">
                <div class="info">
                    <div class="top">
                        <span class="name">{{ item.receiver }}</span>
                        <span class="tag" v-if="item.isDefault === 0">默认</span>
                        <span class="phone">{{ item.contact }}</span>
                    </div>
                    <p class="addr">{{ item.fullLocation }} {{ item.address }}</p>
                </div>
                <div class="ops">
                    <a v-if="fromCheckout" @click="choose(item)">选择此地址</a>
                    <a v-if="item.isDefault !== 0" @click="setDefault(item)">设为默认</a>
                    <a @click="openEdit(item)">编辑</a>
                    <el-popconfirm title="确认删除该地址吗?" confirm-button-text="确认" cancel-button-text="取消"
                        @confirm="remove(item)">
                        <template #reference>
                            <a class="danger">删除</a>
                        </template>
                    </el-popconfirm>
                </div>
            </div>
        </div>

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑收货地址' : '新增收货地址'" width="460px" center>
            <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="收货人" prop="receiver">
                    <el-input v-model="form.receiver" placeholder="请输入收货人姓名" />
                </el-form-item>
                <el-form-item label="联系方式" prop="contact">
                    <el-input v-model="form.contact" maxlength="11" placeholder="请输入手机号" />
                </el-form-item>
                <el-form-item label="所在地区" prop="region">
                    <el-cascader
                        v-model="form.region"
                        :options="regionData"
                        :props="{ value: 'value', label: 'label', children: 'children' }"
                        placeholder="请选择省 / 市 / 区"
                        style="width: 100%"
                    />
                </el-form-item>
                <el-form-item label="详细地址" prop="address">
                    <el-input v-model="form.address" type="textarea" :rows="2" placeholder="街道、门牌号等" />
                </el-form-item>
                <el-form-item label="设为默认">
                    <el-switch v-model="form.isDefault" :active-value="0" :inactive-value="1" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" :loading="submitting" @click="submit">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<style scoped lang="scss">
.address-page {
    padding: 20px;

    .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;

        h3 {
            font-size: 18px;
            font-weight: 400;
            color: #333;
        }
    }

    .tip {
        font-size: 13px;
        color: #999;
        margin-bottom: 12px;
    }

    .list {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 200px;
    }

    .item {
        display: flex;
        align-items: center;
        gap: 24px;
        border: 1px solid #f0f0f0;
        border-radius: 6px;
        padding: 16px 20px;
        transition: all 0.3s;

        &:hover {
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        &.default {
            border-color: $xtxColor;
        }

        .info {
            flex: 1;
            min-width: 0;
        }

        .top {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 6px;

            .name {
                font-size: 16px;
                color: #333;
            }

            .tag {
                font-size: 12px;
                color: #fff;
                background: $xtxColor;
                border-radius: 2px;
                padding: 1px 6px;
                line-height: 18px;
            }

            .phone {
                font-size: 14px;
                color: #999;
            }
        }

        .addr {
            color: #666;
            line-height: 1.6;
        }

        .ops {
            flex: none;
            display: flex;
            align-items: center;
            gap: 16px;
            font-size: 14px;

            a {
                cursor: pointer;
                color: $xtxColor;

                &:hover {
                    opacity: 0.8;
                }

                &.danger {
                    color: $priceColor;
                }
            }
        }
    }
}
</style>
