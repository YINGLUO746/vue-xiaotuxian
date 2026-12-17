//省市区数据（精简版，够练习用）
//后端要 6 位行政区划码，这里自带一份，避免依赖不存在的地区接口
export const regionData = [
    {
        value: '110000',
        label: '北京市',
        children: [
            {
                value: '110100',
                label: '市辖区',
                children: [
                    { value: '110101', label: '东城区' },
                    { value: '110102', label: '西城区' },
                    { value: '110105', label: '朝阳区' },
                    { value: '110106', label: '丰台区' },
                    { value: '110108', label: '海淀区' }
                ]
            }
        ]
    },
    {
        value: '310000',
        label: '上海市',
        children: [
            {
                value: '310100',
                label: '市辖区',
                children: [
                    { value: '310101', label: '黄浦区' },
                    { value: '310104', label: '徐汇区' },
                    { value: '310105', label: '长宁区' },
                    { value: '310106', label: '静安区' },
                    { value: '310115', label: '浦东新区' }
                ]
            }
        ]
    },
    {
        value: '440000',
        label: '广东省',
        children: [
            {
                value: '440100',
                label: '广州市',
                children: [
                    { value: '440103', label: '荔湾区' },
                    { value: '440104', label: '越秀区' },
                    { value: '440105', label: '海珠区' },
                    { value: '440106', label: '天河区' }
                ]
            },
            {
                value: '440300',
                label: '深圳市',
                children: [
                    { value: '440303', label: '罗湖区' },
                    { value: '440304', label: '福田区' },
                    { value: '440305', label: '南山区' },
                    { value: '440306', label: '宝安区' }
                ]
            }
        ]
    },
    {
        value: '330000',
        label: '浙江省',
        children: [
            {
                value: '330100',
                label: '杭州市',
                children: [
                    { value: '330102', label: '上城区' },
                    { value: '330105', label: '拱墅区' },
                    { value: '330106', label: '西湖区' },
                    { value: '330108', label: '滨江区' }
                ]
            },
            {
                value: '330200',
                label: '宁波市',
                children: [
                    { value: '330203', label: '海曙区' },
                    { value: '330205', label: '江北区' },
                    { value: '330212', label: '鄞州区' }
                ]
            }
        ]
    },
    {
        value: '320000',
        label: '江苏省',
        children: [
            {
                value: '320100',
                label: '南京市',
                children: [
                    { value: '320102', label: '玄武区' },
                    { value: '320104', label: '秦淮区' },
                    { value: '320105', label: '建邺区' },
                    { value: '320106', label: '鼓楼区' }
                ]
            },
            {
                value: '320500',
                label: '苏州市',
                children: [
                    { value: '320505', label: '虎丘区' },
                    { value: '320506', label: '吴中区' },
                    { value: '320507', label: '相城区' },
                    { value: '320508', label: '姑苏区' }
                ]
            }
        ]
    },
    {
        value: '510000',
        label: '四川省',
        children: [
            {
                value: '510100',
                label: '成都市',
                children: [
                    { value: '510104', label: '锦江区' },
                    { value: '510105', label: '青羊区' },
                    { value: '510106', label: '金牛区' },
                    { value: '510107', label: '武侯区' }
                ]
            }
        ]
    }
]
