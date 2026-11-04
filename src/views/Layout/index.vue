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
</script>

<style scoped>


</style>