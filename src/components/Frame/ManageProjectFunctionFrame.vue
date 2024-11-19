<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {type AtomicFunction, FunctionType, loadCurrentProject, type Project, type User} from "@/ClassLibrary/Util";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
import Axios from "axios";
// import { useRouter, useRoute } from 'vue-router'
import router from "@/components/Router";
const route = router.currentRoute.value
Axios.defaults.withCredentials = true

const functions=ref<AtomicFunction[]>([])
const tableHeader=[
  { title: '功能ID', key: 'id',value:"functionId" },
  { title: '功能名称', key: 'name',value:"functionName" },
  { title: '功能类型', key: 'type',value: "functionType" },
  { title: 'fp', key: 'fp' ,value: "fp"},
  { title: '操作', key: 'actions', sortable: false }
]

const groupOrder=[
  {
    key: 'type',
    order: 'asc',
  },
]

const projectName=ref(router.currentRoute.value.query.projectName)
const projectId=ref(parseInt(router.currentRoute.value.query.projectId))
const getColor=(value:string):string=>{
  if(value===FunctionType.EI||value===FunctionType.EO||value===FunctionType.EQ){
    return FrameWorkColor.Morax
  }
  else{
    return FrameWorkColor.Elysia
  }
}
const currentProject = ref<Project>({})
const funTypes=['ILF','ELF','EI','EO','EQ']
const newFun={} as AtomicFunction

onMounted(()=>{
  projectId.value = Number(route.query.projectId)
  // console.log(projectId)
  if (projectId.value != null) {
    Axios.post("http://localhost:8080/project/getById", {
      projectId: projectId.value,
    }).then((res) => {
      if (res.data.project != null) {
        currentProject.value = res.data.project;
        projectName.value = currentProject.value.projectName
      }
      Axios.post("http://localhost:8080/function/listByProjectId", {
        projectId: projectId.value,
      }).then((res) => {
        if (res.data.functionList != null) {
          functions.value = res.data.functionList;
        }
      })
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
      <v-label class="ml-4 w-75" > 项目名称:{{projectName}}</v-label>
      <v-dialog  max-width="700">
        <template v-slot:activator="{ props: activatorProps }">
          <v-btn v-bind="activatorProps" prepend-icon="mdi-plus" style="margin-left: 8%" :color="FrameWorkColor.BlackShoreKeeper">添加</v-btn>
        </template>
        <template v-slot:default="{ isActive }">
          <v-card title="Dialog">
            <v-text-field label="功能名称">
            </v-text-field>
            <v-combobox :items="funTypes" label="Your favorite hobbies" prepend-icon="mdi-filter-variant" variant="solo" chips></v-combobox>
          </v-card>
        </template>
      </v-dialog>
      <v-btn prepend-icon="mdi-delete" style="margin-left: 1%" :color="FrameWorkColor.Waring">删除</v-btn>
      <v-data-table :items="functions" :headers="tableHeader">
        <template v-slot:item.type="{ value }">
          <v-chip :color="getColor(value)">
            {{ value }}
          </v-chip>
        </template>
        <template v-slot:item.actions="{ item }">
          <v-icon class="me-2"  >mdi-pencil</v-icon>
          <v-icon class="ml-4">mdi-delete</v-icon>
        </template>
      </v-data-table>
    </div>
  </div>
</template>

<style scoped>

</style>