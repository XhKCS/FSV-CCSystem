<script setup lang="ts">
import { ref, onMounted ,reactive} from 'vue'
import {type AtomicFunction, FunctionType, loadCurrentProject, type Project, type User} from "@/ClassLibrary/Util";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
import Axios from "axios";
import router from "@/components/Router";
Axios.defaults.withCredentials = true

const errorMessageVisible=ref(false)
const successMessageVisible=ref(false)
const addFormVisible=ref(false)
const errorMessage=ref('')
const successMessage=ref('')

const functions=ref<AtomicFunction[]>([])
const tableHeader=[
  { title: '功能ID', key: 'id',value:"functionId" },
  { title: '功能名称', key: 'name',value:"functionName" },
  { title: '功能类型', key: 'type',value: "functionType" },
  { title: '功能复杂度', key: 'complexity',value: "complexity" },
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
const complexity=ref("")
const functionName=ref("")
const functionType=ref("")
const isLoadingCompleted=ref(false)
const getColor=(value:string):string=>{
  if(value===FunctionType.EI||value===FunctionType.EO||value===FunctionType.EQ){
    return FrameWorkColor.Morax
  }
  else{
    return FrameWorkColor.BlackShoreKeeper
  }
}
const addFunction=():void=>{
  newFun.functionName = functionName.value
  newFun.belongProjectId = projectId.value
  newFun.functionType = functionType.value
  newFun.complexity = complexity.value
  Axios.post("http://localhost:8080/function/add", newFun).then((res)=>{
    if(res.data.isOk === true){
      successMessage.value=res.data.msg
      successMessageVisible.value=true
      resetAddForm()
      loadFunction()
      closeAddForm()
    }else{
      errorMessage.value=res.data.msg
      errorMessageVisible.value=true
    }

  })
}

const functionEditVisible=ref(false)
const functionEditConfirmVisible=ref(false)
const editFunctionForm=reactive({
  belongProjectId:"",
  functionName:"",
  functionType:"",
  functionId:"",
  complexity:"",
})
const confirmCloseEditFunctionVisible=ref(false)
const showFunctionEdit=(item:AtomicFunction):void=>{
  editFunctionForm.belongProjectId=item.belongProjectId
  editFunctionForm.functionType=item.functionType
  editFunctionForm.functionName=item.functionName
  editFunctionForm.functionId=item.functionId
  editFunctionForm.complexity=item.complexity
  functionEditVisible.value=true
}
const openEditFormConfirm=():void=>{
  functionEditConfirmVisible.value=true
}
const editFunction=():void=>{
  Axios.post("http://localhost:8080/function/update", editFunctionForm).then((res)=>{
    if(res.data.isOk === true){
      successMessage.value=res.data.msg
      successMessageVisible.value=true
      resetEditForm()
      loadFunction()
      functionEditVisible.value=false
    }else{
      errorMessage.value=res.data.msg
      errorMessageVisible.value=true
    }
    functionEditConfirmVisible.value=false
  })
}
const resetEditForm=():void => {
  editFunctionForm.functionId='',
  editFunctionForm.functionName='',
  editFunctionForm.functionType='',
  editFunctionForm.belongProjectId='',
  editFunctionForm.complexity=''
}
const confirmCloseEditForm=():void=>{
  confirmCloseEditFunctionVisible.value=false
  functionEditVisible.value=false
}

const deleteFunctionVisible=ref(false)
const functionDelete={}as AtomicFunction
const showFunctionDelete=(item:AtomicFunction):void => {
  functionDelete.functionId=item.functionId
  functionDelete.belongProjectId=item.belongProjectId
  deleteFunctionVisible.value=true
}
const deleteFunction=():void => {
  Axios.post("http://localhost:8080/function/delete", functionDelete).then((res)=>{
    if(res.data.isOk === true){
      successMessage.value=res.data.msg
      successMessageVisible.value=true
      loadFunction()
    }else{
      errorMessage.value=res.data.msg
      errorMessageVisible.value=true
    }
  })
  functionDelete.functionId=0
  functionDelete.belongProjectId=0
  deleteFunctionVisible.value=false
}

const resetAddForm = (): void => {
  functionName.value = ""; // 清空 functionName
  functionType.value = ""; // 清空 functionType
  complexity.value = "";   // 清空 complexity

  // 重置 newFun 对象
  newFun.functionName = "";
  newFun.belongProjectId = 0;
  newFun.functionType = "";
  newFun.complexity = "";
};
const closeAddForm=(): void => {
  addFormVisible.value = false
  resetAddForm()
}
const currentProject = ref<Project>({})
const funTypes=['ILF','EIF','EI','EO','EQ']
const newFun={} as AtomicFunction
onMounted(()=>{
  loadFunction()
})
const loadFunction = ():void=>{
  Axios.post("http://localhost:8080/function/listByProjectId", {
    projectId: projectId.value,
  }).then((res) => {
    if (res.data.functionList != null) {
      functions.value = res.data.functionList;
    }
    isLoadingCompleted.value=true
  })
}
</script>


<template>
  <div class="container fill-height " v-if="isLoadingCompleted" >
    <div class="header"  style=" margin-left: 50%;height: 15%">
      <v-label> 项目结构管理</v-label>
    </div>
    <div class="main">
      <v-label class="ml-4 w-75" > 项目名称:{{projectName}}</v-label>
      <v-dialog  max-width="700" v-model="addFormVisible">
        <template v-slot:activator="{ props: activatorProps}">
          <v-btn v-bind="activatorProps" prepend-icon="mdi-plus" style="margin-left: 8%;color:white" :color="FrameWorkColor.BlackShoreKeeper">添加</v-btn>
        </template>
        <template v-slot:default="{ isActive: addFormVisible}">
          <v-card class="background-addForm">
            <v-card-title class="d-flex justify-center align-center">
              <h3 style="margin: 0;">添加功能</h3>
            </v-card-title>
            <div class="mb-2" style="font-weight: bold;">功能名称</div>
            <v-text-field v-model="functionName" label="功能名称" class="mb-4">
            </v-text-field>
            <div class="mb-2" style="font-weight: bold;">功能点类型</div>
            <v-combobox v-model="functionType" :items="funTypes" label="选择功能点类型" prepend-icon="mdi-filter-variant" variant="solo" chips></v-combobox>
            <div class="mb-4">
              <div class="mb-2" style="font-weight: bold;">复杂度</div>
              <v-radio-group v-model="complexity">
                <v-radio label="低" value="低"></v-radio>
                <v-radio label="中" value="中"></v-radio>
                <v-radio label="高" value="高"></v-radio>
              </v-radio-group>
            </div>
            <div class="button-container">
              <v-btn :color="FrameWorkColor.BlackShoreKeeper" class="custom-submit-btn" style="width: 300px; color: white"  @click="addFunction">添加</v-btn>
              <v-btn :color="FrameWorkColor.Waring" class="custom-cancel-btn" style="width: 300px; color: white"  @click="closeAddForm">取消</v-btn>
            </div>
          </v-card>
        </template>
      </v-dialog>

<!--      修改功能点表单   -->
      <v-dialog  max-width="700" v-model="functionEditVisible">
        <template v-slot:default="">
          <v-card class="background-addForm">
            <v-card-title class="d-flex justify-center align-center">
              <h3 style="margin: 0;">编辑功能</h3>
            </v-card-title>
            <div class="mb-2" style="font-weight: bold;">功能名称</div>
            <v-text-field v-model="editFunctionForm.functionName" label="功能名称" class="mb-4">
            </v-text-field>
            <div class="mb-2" style="font-weight: bold;">功能点类型</div>
            <v-combobox v-model="editFunctionForm.functionType" :items="funTypes" label="选择功能点类型" prepend-icon="mdi-filter-variant" variant="solo" chips></v-combobox>
            <div class="mb-4">
              <div class="mb-2" style="font-weight: bold;">复杂度</div>
              <v-radio-group v-model="editFunctionForm.complexity">
                <v-radio label="低" value="低"></v-radio>
                <v-radio label="中" value="中"></v-radio>
                <v-radio label="高" value="高"></v-radio>
              </v-radio-group>
            </div>
            <div class="button-container">
              <v-btn :color="FrameWorkColor.BlackShoreKeeper" class="custom-submit-btn" style="width: 300px; color:white"  @click="openEditFormConfirm">修改</v-btn>
              <v-btn :color="FrameWorkColor.Waring" class="custom-cancel-btn" style="width: 300px; color:white"  @click="confirmCloseEditFunctionVisible = true">取消</v-btn>
            </div>
          </v-card>
        </template>
      </v-dialog>

      <v-data-table :items="functions" :headers="tableHeader">
        <template v-slot:item.type="{ value }">
          <v-chip :color="getColor(value)">
            {{ value }}
          </v-chip>
        </template>
        <template v-slot:item.actions="{ item }">
          <!-- 编辑按钮 -->
          <v-btn
              variant="plain"
              color="primary"
              prepend-icon="mdi-pencil"
              @click="showFunctionEdit(item)"
          >
            修改
          </v-btn>
          <!-- 删除按钮 -->
          <v-btn
              variant="plain"
              color="error"
              prepend-icon="mdi-trash-can"
              @click="showFunctionDelete(item)"
          >
            删除
          </v-btn>
        </template>
      </v-data-table>
    </div>
  </div>
  <div v-else>
    <v-empty-state headline="加载中" text="如长时间未加载，请联系管理员">
      <v-progress-circular color="primary" indeterminate></v-progress-circular>
    </v-empty-state>
  </div>
<!--  错误提示框-->
  <v-dialog v-model="errorMessageVisible" max-width="250px">
    <v-alert
        :text="errorMessage"
        title="错误"
        type="error"
        :color="FrameWorkColor.Waring"
        style="color:white"
    ></v-alert>
  </v-dialog>

<!--  操作成功提示框-->
  <v-dialog v-model="successMessageVisible" max-width="250px">
    <v-alert
        :text="successMessage"
        title="成功"
        type="success"
        :color="FrameWorkColor.Success"
        style="color:white"
    ></v-alert>
  </v-dialog>

<!--  关闭编辑提示框-->
  <v-dialog v-model="confirmCloseEditFunctionVisible" max-width="400px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="提示"
        text="关闭后将不会保存更改，确认关闭吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="confirmCloseEditForm">
          是
        </v-btn>
        <v-btn variant="text" @click="confirmCloseEditFunctionVisible = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

  <!--  修改确认提示框-->
  <v-dialog v-model="functionEditConfirmVisible" max-width="400px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="提示"
        text="确认修改功能点吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="editFunction">
          是
        </v-btn>
        <v-btn variant="text" @click="functionEditConfirmVisible = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

  <!--  确认删除提示框-->
  <v-dialog v-model="deleteFunctionVisible" max-width="400px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="提示"
        text="确认删除此功能点吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="deleteFunction">
          是
        </v-btn>
        <v-btn variant="text" @click="deleteFunctionVisible = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>
</template>

<style scoped>
.button-container {
  display: flex;           /* 使用 Flexbox 布局 */
  flex-direction: column;
  align-items: center;
  gap: 16px;               /* 设置按钮之间的距离 */
  margin-top: 16px;        /* 按钮容器与其他内容的间距 */
}
.custom-cancel-btn{
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.custom-submit-btn {
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.background-addForm{
  background-image: linear-gradient(-225deg, #FFFEFF 0%, #E1DBE9 100%);
  padding: 20px; /* 添加适当的内边距 */
}

</style>