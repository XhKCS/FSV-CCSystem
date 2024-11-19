<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {type AtomicFunction, FunctionType, loadCurrentProject, type Project, type User} from "@/ClassLibrary/Util";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
import Axios from "axios";
import router from "@/components/Router";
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
  Axios.post("http://localhost:8080/function/listByProjectId", {
    projectId: projectId.value,
  }).then((res) => {
    if (res.data.functionList != null) {
      functions.value = res.data.functionList;
    }
  })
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
          <v-card title="添加功能" class="pa-4">
            <div class="mb-2" style="font-weight: bold;">功能名称</div>
            <v-text-field label="功能名称" class="mb-4">
            </v-text-field>
            <div class="mb-2" style="font-weight: bold;">功能点类型</div>
            <v-combobox :items="funTypes" label="选择功能点类型" prepend-icon="mdi-filter-variant" variant="solo" chips></v-combobox>
            <div class="mb-4">
              <div class="mb-2" style="font-weight: bold;">复杂度</div>
              <v-radio-group v-model="complexity">
                <v-radio label="低" value="低"></v-radio>
                <v-radio label="中" value="中"></v-radio>
                <v-radio label="高" value="高"></v-radio>
              </v-radio-group>
            </div>
            <div class="button-container">
              <v-btn class="custom-submit-btn" style="width: 300px;"  @click="   ">保存</v-btn>
              <v-btn class="custom-cancel-btn" style="width: 300px;"  @click="closeAddForm">取消</v-btn>
            </div>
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
.button-container {
  display: flex;           /* 使用 Flexbox 布局 */
  flex-direction: column;
  align-items: center;
  gap: 16px;               /* 设置按钮之间的距离 */
  margin-top: 16px;        /* 按钮容器与其他内容的间距 */
}
.custom-submit-btn {
  background-color: #71c9ce; /* 背景颜色 */
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.custom-cancel-btn{
  background-color: #f6416c; /* 背景颜色 */
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}

</style>