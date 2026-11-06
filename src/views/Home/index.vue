<template>
  <div class="container">
    <HomeCategory/>
    <HomeBanner/>
  </div>
  <HomeNew/>
  <HomeHot/>
  <homeProduct/>
</template>

<script setup>
  import HomeCategory from "./components/Homecategory.vue";
  import HomeBanner from "./components/HomeBanner.vue";
  import HomeNew from "./components/HomeNew.vue";
  import HomeHot from "./components/HomeHot.vue";
  import HomeProduct from "./components/HomeProduct.vue";
</script>

<style scoped lang="scss">
.container{
  display: flex;
  width: 1240px;
  margin: 0 auto;
}

</style>