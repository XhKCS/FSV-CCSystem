<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {type AtomicFunction, FunctionType} from "@/ClassLibrary/Util";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
const projectName=ref("BlackShoreKeepPlan")
import Axios from "axios";
import axios from "axios";
const functions=ref<AtomicFunction[]>([])
const tableHeader=[
  { title: '功能ID', key: 'id',value:"functionId" },
  { title: '功能名称', key: 'name',value:"functionName" },
  { title: '功能类型', key: 'type',value: "functionType" },
  { title: 'fp', key: 'fp' ,value: "fp"},
  { title: '操作', key: 'actions', sortable: false }
]
const getColor=(value:string):string=>{
  if(value===FunctionType.EI||value===FunctionType.EO||value===FunctionType.EQ){
    return FrameWorkColor.Morax
  }
  else{
    return FrameWorkColor.Elysia
  }
}

const initFunction:AtomicFunction={
  functionName: "BlackShore!!",
  functionType: "EI",
  belongProjectId: 1,
  fp: 123,
  complexity: "低"
}

const add=()=>{
  axios.post("http://127.0.0.1:8080/function/add",initFunction)
}

onMounted(()=>{
  const initFunction ={
    functionId:1,
    functionName:"BlackShore",
    functionType:FunctionType.EI,
    fp:123
  }
  functions.value.push(initFunction)
}
)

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