# 小兔鲜电商前台（Vue 3）

基于 **Vue 3 + Vite + Pinia** 实现的 PC 端电商前台，覆盖首页、分类、商品详情、购物车、订单结算、支付宝沙箱支付、个人中心（订单 / 收货地址管理）完整链路。

> **在线预览**：https://www.xiaotuxian.asia
> **仓库地址**：https://github.com/YINGLUO746/vue-xiaotuxian
> **演示账号**：`heima287` / `hm#qd@23!`（公共测试环境，下单请使用虚拟收货信息）

## 功能

- **首页**：轮播图、分类导航、新鲜好物、人气推荐、商品分类模块
- **分类**：一级分类、二级分类商品列表
- **商品详情**：SKU 规格选择与禁用联动、库存校验、热榜切换、图片放大
- **购物车**：未登录本地存储 / 登录后服务端存储、登录后合并、单选 / 全选、数量修改、删除
- **订单结算**：收货地址展示与切换、地址管理跳转、提交订单
- **支付**：支付宝沙箱支付、支付倒计时、支付结果回跳查询
- **个人中心**：用户信息、我的订单（状态 tab）、收货地址管理（增删改查 / 设默认 / 省市区级联）
- **其他**：登录 / 退出、路由登录守卫、404 页面、图片懒加载

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 框架 | Vue 3（`<script setup>` 组合式 API） |
| 构建 | Vite |
| 路由 | Vue Router 4（嵌套路由、导航守卫、路由级懒加载） |
| 状态管理 | Pinia + pinia-plugin-persistedstate |
| UI 组件 | Element Plus |
| 网络请求 | Axios（请求 / 响应拦截器封装） |
| 工具库 | VueUse（`useIntersectionObserver`、`useDebounceFn`） |
| 样式 | Sass（全局变量注入） |
| 代码规范 | ESLint + Oxlint |
| 部署 | Vercel + 自定义域名 |

## 技术亮点

1. **SKU 规格选择**：基于幂集算法（2ⁿ）生成规格组合路径字典，实现规格选中 / 禁用联动与库存校验，选中完整规格后定位唯一 SKU。
2. **库存校验竞态处理**：为每次校验分配递增请求 ID，丢弃过期响应，解决快速切换规格时旧请求覆盖新状态的问题。
3. **异常分级**：库存校验区分 401（登录过期）、网络异常与业务无货，避免 token 失效时把购物车商品误判为失效并剔除。
4. **路由与权限**：路由级懒加载拆分 14 个页面 chunk，首屏主包由 1.13 MB 降至 839 KB；`beforeEach` 实现白名单式登录守卫（带 `redirect` 回跳），补充 404 通配路由。
5. **购物车**：未登录走本地存储、登录后合并至服务端；勾选与数量变更同步服务端接口，采用乐观更新 + 失败回滚，数量修改 400 ms 防抖。
6. **结算与支付**：结算前并发校验勾选商品库存，失效商品确认后自动剔除；提交订单使用按钮 loading + 逻辑锁防连点，`router.replace` 避免浏览器后退重复提交。
7. **收货地址管理**：新增 / 编辑共用弹窗；基于本地行政区划数据实现省市区级联选择；设默认采用“先取消其他默认再设置当前”的两步更新保证唯一默认。
8. **自定义指令**：`v-img-lazy` 图片懒加载（IntersectionObserver，组件卸载时清理观察器）。

## 本地运行

环境要求：Node.js >= 22

```sh
# 安装依赖
npm install

# 开发环境
npm run dev

# 构建生产包
npm run build

# 本地预览构建产物
npm run preview

# 代码规范检查（oxlint + eslint）
npm run lint
```

## 目录结构

```
src/
├── apis/            # 接口封装（按业务模块拆分）
├── assets/          # 静态资源
├── components/      # 公共组件（XtxSku 规格选择、Imgview 图片预览）
├── composables/     # 组合式函数（useSkuStock、useCartCheckout、useCountDown）
├── constants/       # 常量数据（region.js 省市区数据）
├── directives/      # 自定义指令（v-img-lazy）
├── router/          # 路由配置与登录守卫
├── stores/          # Pinia store（userStore、cartStore、CategoryStore）
├── styles/          # 全局样式与主题变量
├── utils/           # 工具（http.js 请求封装、stock.js 库存校验）
└── views/           # 页面
    ├── Home/        # 首页
    ├── Category/    # 一级分类
    ├── SubCategory/ # 二级分类
    ├── Detail/      # 商品详情
    ├── CartList/    # 购物车
    ├── Checkout/    # 订单结算
    ├── pay/         # 支付与支付结果
    ├── Member/      # 个人中心（用户信息 / 订单 / 地址管理）
    ├── Login/       # 登录
    ├── NotFound/    # 404
    └── Layout/      # 布局（头部、导航、页脚）
```

## 开发记录（踩坑）

- **Windows 本地正常、Vercel 构建报 `Could not resolve`**：导入路径写成 `Homecategory.vue`，而仓库里文件名是 `HomeCategory.vue`。Windows 不区分大小写所以本地能过，Linux 构建机区分大小写就报错；统一改为 `HomeCategory.vue`。
- **接口文档与实际不一致**：文档写更新购物车用 `PUT /member/cart`，实际返回 method not supported；真实可用的是 `PUT /member/cart/{skuId}` 和 `PUT /member/cart/selected`，且 `ids` 传的是 skuId 而不是购物车条目 id。
- **`v-img-lazy` 指令清理**：最初只在图片进入视口时 `stop()`，组件提前卸载会泄漏观察器；补充指令的 `unmounted` 钩子统一清理。

## 说明与已知限制

- 接口使用公开测试环境（`pcapi-xiaotuxian-front-devtest.itheima.net`），CORS 开放，但服务稳定性不受控；测试账号为多人共用，订单 / 地址数据可能被他人改动，演示时请使用虚拟收货信息。
- 后端无地区接口，省市区数据为本地精简版（`src/constants/region.js`，覆盖 6 个省份）。
- 支付回调地址基于 `location.origin` 动态生成，本地与线上部署均可使用。

## 后续计划

- [ ] 接入 Vitest 单元测试（幂集、库存校验竞态、路由守卫判断）
- [ ] GitHub Actions：lint / test / build
- [ ] Element Plus 按需引入，进一步降低首屏体积
