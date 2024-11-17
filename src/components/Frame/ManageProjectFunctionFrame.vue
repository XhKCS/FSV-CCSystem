<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {type AtomicFunction, FunctionType} from "@/ClassLibrary/Util";
const projectName=ref("BlackShoreKeepPlan")
const functions=ref<AtomicFunction[]>([])

onMounted(()=>{
  const initFunction ={
    functionId:1,
    functionName:"BlackShore",
    functionType:FunctionType.EI,
    complexity: "低",
    fp:1
  } as AtomicFunction
  functions.value.push(initFunction)
})

</script>

<template>
  <div class="container fill-height " >
    <div class="header"  style=" margin-left: 50%;height: 15%">
    <v-label> 项目结构管理</v-label>
    </div>
    <div class="main">
      <v-label> 项目名称:{{projectName}}</v-label>
      <v-data-table :items="functions">

      </v-data-table>
    </div>
  </div>

</template>

<style scoped>

</style>