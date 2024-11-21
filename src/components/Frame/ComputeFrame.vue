<script setup lang="ts">

import {FrameWorkColor} from "@/ClassLibrary/Theme";
import {ref} from "vue";
import router from "@/components/Router";


const projectName=ref(router.currentRoute.value.query.projectName)
const projectId=ref(parseInt(router.currentRoute.value.query.projectId))

</script>

<template>
  <div class="container fill-height " >
    <div class="header"  style=" margin-left: 50%;height: 15%">
      <v-label> 功能点计算管理</v-label>
    </div>
    <div class="main">
      <v-label class="ml-4 w-75" > 项目名称:{{projectName}}</v-label>
    </div>
  </div>
</template>

<style scoped>

</style>