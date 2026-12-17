<template>
  <div class="not-found">
    <div class="container">
        <h2>404</h2>
        <p>抱歉,你访问的页面不存在</p>
        <RouterLink to="/" class="btn">返回首页</RouterLink>
    </div>
  </div>
</template>

<script setup>


</script>

<style scoped lang="scss">
.not-found{
    padding: 120px 0;
    text-align: center;
    background: #fff;

    h2{
        font-size: 100px;
        font-weight: 400;
        color: $xtxColor;
        line-height: 1;
    }
    p {
        color: #999;
        margin: 20px 0 30px;
        font-size: 16px;
    }
    .btn {
        display: inline-block;
        padding: 10px 30px;
        border-radius: 4px;
        background: $xtxColor;
        color: #fff;

        &:hover {
            opacity: 0.9;
        }
    }

}
</style>