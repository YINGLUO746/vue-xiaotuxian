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
import { useCategoryStore } from "@/stores/Category.js";
import { onMounted } from "vue";

const CategoryStore=useCategoryStore()

onMounted(()=>CategoryStore.getCategory())
</script>

<style scoped>


</style>