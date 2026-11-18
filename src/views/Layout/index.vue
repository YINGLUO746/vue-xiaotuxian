<template>
  <div>
    <LayoutNav/>
    <LayoutFixnav/>
    <LayoutHeader/>
    <RouterView/>
    <LayoutFooter/>
  </div>
</template>

<script setup>
import LayoutNav  from "./components/LayoutNav.vue";
import LayoutHeader  from "./components/LayoutHeader.vue";
import LayoutFooter  from "./components/LayoutFooter.vue";
import LayoutFixnav from "./components/LayoutFixnav.vue";

//触发获取导航列表action
import { useCategoryStore } from "@/stores/CategoryStore.js";
import { onMounted } from "vue";

const CategoryStore=useCategoryStore()
//挂载在layout的父组件里面，子组件通信获取数据
onMounted(()=>CategoryStore.getCategory())
</script>

<style scoped>


</style>