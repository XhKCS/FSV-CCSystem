<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {type AtomicFunction, FunctionType, loadCurrentProject, type Project} from "@/ClassLibrary/Util";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
const projectName=ref("BlackShoreKeepPlan")
import Axios from "axios";
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()

// 记得要加这一句，让axios请求的session不变
Axios.defaults.withCredentials = true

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

const initFunction = {
  functionName: "BlackShore!!",
  functionType: "EI",
  belongProjectId: 1,
  fp: 123,
  complexity: "低"
} as AtomicFunction

const currentProject = ref<Project>({})

const add=()=>{
  Axios.post("http://127.0.0.1:8080/function/add",initFunction)
}

onMounted(()=>{
  const initFunction ={
    functionId:1,
    functionName:"BlackShore",
    functionType:FunctionType.EI,
    fp:123
  }
  // functions.value.push(initFunction)

  // 加载当前正在评估的项目，并获取该项目已有的功能点列表
  // loadCurrentProject().then((project) => {
  //   console.log("project: ", project)
  //   if (project != null) {
  //     currentProject.value = project;
  //     Axios.post("http://127.0.0.1:8080/function/listByProjectId", {
  //       projectId: currentProject.value.projectId,
  //     }).then((res) => {
  //       if (res.data.functionList != null) {
  //         functions.value = res.data.functionList;
  //         console.log(functions);
  //       }
  //     })
  //   }
  // });
  console.log(route)
  let projectId = Number(route.query.projectId)
  console.log(projectId)
  if (projectId != null) {
    Axios.post("http://127.0.0.1:8080/project/getById", {
      projectId: projectId,
    }).then((res) => {
      if (res.data.project != null) {
        currentProject.value = res.data.project;
        Axios.post("http://127.0.0.1:8080/function/listByProjectId", {
          projectId: currentProject.value.projectId,
        }).then((res) => {
          if (res.data.functionList != null) {
            functions.value = res.data.functionList;
            console.log(functions);
          }
        })
      }
    })
  }
})

</script>

<template>
  <div class="container fill-height " >
    <div class="header"  style=" margin-left: 50%;height: 15%">
    <v-label> 项目结构管理</v-label>
    </div>
    <div class="main">
      <v-label> 项目名称:{{currentProject.projectName}}</v-label>
      <v-data-table :items="functions">

      </v-data-table>
    </div>
  </div>

</template>

<style scoped>

</style>