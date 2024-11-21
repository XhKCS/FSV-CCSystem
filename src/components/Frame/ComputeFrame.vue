<script lang="ts" setup>

import {onMounted, ref} from "vue";
import router from "@/components/Router";
import {type FpAfDetail, FpAfMethod} from "@/ClassLibrary/Util";
import Axios from "axios";

Axios.defaults.withCredentials = true;

const a=['mdi-numeric-0','mdi-numeric-1','mdi-numeric-2','mdi-numeric-3','mdi-numeric-4','mdi-numeric-5']
const GSCVa=[
  ['数据通信','分布式数据处理','性能','重度配置'],
  ['处理速率','在线数据输入','最终用户使用效率','在线升级'],
  ['复杂处理','可重用性','易安装性','易操作性'],
  ['多场所','支持变更']
]
const SFSelections=['项目立项','项目招标','项目早期','项目中期','项目完成','自定义']
const selectionToSFMap=[2,1.5,1.26,1.26,1]
const computeMethods=['GSC','SF']

const projectName = ref(router.currentRoute.value.query.projectName)
const projectId = ref(parseInt(router.currentRoute.value.query.projectId))
const GSCLue = ref(GSCVa.map(() => new Array(GSCVa[0].length).fill('0')));
const isSelfEnter=ref(true);
const selectMode=ref(true);
const comfirmAlert=ref(false);
const isLoadingCompleted=ref(false)
const sfValue=ref(2)
const projectFpAfDetail = ref<FpAfDetail>(
    {
      methodType: FpAfMethod.GSC,
      sf: 2.00,
      gscValues: "00000000000000",
      belongProjectId: projectId.value
    } as FpAfDetail)
const changeSF=(mode:number)=>{
  if(mode===5){
    isSelfEnter.value=false
    projectFpAfDetail.value.sf=undefined
  }
  else{
    isSelfEnter.value=true
    projectFpAfDetail.value.sf=selectionToSFMap[mode]
  }
}

const changeTypeToString=(methodType:number):string=>{
  if(methodType===FpAfMethod.GSC){
    return "GSC"
  }
  else if(methodType===FpAfMethod.SF){
    return "SF"
  }
}

const confirmCal=()=>{
  if(projectFpAfDetail.value.methodType===FpAfMethod.GSC){
    var GSCVALUE=""
    for(var i=0;i<GSCLue.value.length;i++){
      for(var j=0;j<GSCLue.value[i].length;j++){
        GSCVALUE+=GSCLue.value[i][j]
      }
    }
    projectFpAfDetail.value.gscValues=GSCVALUE
    Axios.post("http://localhost:8080/fpAf/createOrUpdate",projectFpAfDetail.value).then((res) => {
      if(res.data.isOk){
        comfirmAlert.value=true
      }
      console.log(res)
    })
  }else{
    Axios.post("http://localhost:8080/fpAf/createOrUpdate",projectFpAfDetail.value).then((res) => {
      if(res.data.isOk){
        comfirmAlert.value=true
      }
    })
  }
}

const afterSelectMethod=(method)=>{
  projectFpAfDetail.value.methodType=method+1
  stepIndex.value=method+1;
}

const changeGSCLue=(i,j,val)=>{
  GSCLue.value[i][j]=val
}


const stepIndex=ref(computeMethods.indexOf(changeTypeToString(projectFpAfDetail.value.methodType))+1)

onMounted(()=>{
  Axios.post("http://localhost:8080/fpAf/getByProjectId",{"projectId":projectId.value}).then((res) => {
    if(res.data.msg==="查询成功"){
      projectFpAfDetail.value=res.data.fpAf
      var k=0;
      for(var i=0;i<GSCLue.value.length;i++){
        for(var j=0;j<GSCLue.value[i].length;j++){
          GSCLue.value[i][j]=projectFpAfDetail.value.gscValues[k]
          k++
        }
      }
    }
    else{

    }
    isLoadingCompleted.value=true
  })
})

</script>

<template>
  <div class="container fill-height" v-if="isLoadingCompleted">
    <div class="header" style=" margin-left: 50%;height: 5%">
      <v-label> 功能点计算管理</v-label>
    </div>
    <div class="main">
      <v-label class="ml-4 w-75"> 项目名称:{{ projectName }}</v-label>
      <v-timeline direction="horizontal">
        <v-timeline-item>
          选择功能点数调整因子的计算方法
          <template v-slot:opposite>
            <v-menu location="end">
              <template v-slot:activator="{ props }">
                <v-label v-bind="props">
                  当前计算方法:{{changeTypeToString(projectFpAfDetail.methodType)}}
                </v-label>
              </template>
              <v-list>
                <v-list-item v-for="(item, index) in computeMethods" :key="index" @click="afterSelectMethod(index)">
                  <v-list-item-title>{{ item }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </v-timeline-item>
        <v-timeline-item @click="projectFpAfDetail">
          <template v-slot:opposite>
            计算功能点数调整因子
          </template>
        </v-timeline-item>
      </v-timeline>
      <div style="">
        <div v-if="projectFpAfDetail.methodType===1" >
          <div style="width: 100%;margin-left: 5%;margin-top: 4%">
            <v-row v-for="(item,index1) in GSCVa" align="start" style="height: 120px;" no-gutters>
              <v-col v-for="(i,index2) in item" :key="index2">
                <v-speed-dial   location="right center" transition="fade-transition">
                  <template v-slot:activator="{ props: activatorProps }" >
                    <v-label v-bind="activatorProps">{{i}}</v-label>
                  </template>
                    <v-btn v-for="j in 6" :key="j" :icon="a[j-1]" @click="changeGSCLue(index1,index2,j-1)"></v-btn>
                </v-speed-dial>
                <v-label style="margin-left: 19%">{{GSCLue[index1][index2]}}</v-label>
              </v-col>
            </v-row>
          </div>
          <v-btn prepend-icon="mdi-check-outline" style="margin-left: 95%" @click="confirmCal"> 确认</v-btn>
        </div>
        <div v-if="projectFpAfDetail.methodType===2" >
          <div style="width: 100%;margin-left: 5%;margin-top: 4%">
            <div style="display: grid;width: 40%;margin-left: 25%" >
              <v-menu>
                <template v-slot:activator="{ props }">
                  <v-label v-bind="props">
                    当前计算SF为{{projectFpAfDetail.sf}}
                  </v-label>
                </template>
                <v-list>
                  <v-list-item v-for="(item,index) in SFSelections" @click="changeSF(index)" >
                    <v-list-item-title >{{item}}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
              <v-text-field label="SF" variant="underlined" type="number" :disabled="isSelfEnter" v-model="projectFpAfDetail.sf">
                <template v-slot:label>
                  <v-chip style="margin-left: 5%" prepend-icon="$vuetify">
                    SF
                  </v-chip>
                </template>
              </v-text-field>
            </div>
          </div>
          <v-btn prepend-icon="mdi-check-outline" style="margin-left: 95%;margin-top: 18%" @click="confirmCal"> 确认</v-btn>
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    <v-empty-state headline="加载中" text="如长时间未加载，请联系管理员" >
      <v-progress-circular color="primary"indeterminate></v-progress-circular>
    </v-empty-state>
  </div>
  <v-dialog v-model="comfirmAlert" max-width="250px">
    <v-alert
    type="success"
    >
      <v-alert-title >成功</v-alert-title>
      点击提示框外任意处退出
    </v-alert>
  </v-dialog>

</template>

<style scoped>

</style>