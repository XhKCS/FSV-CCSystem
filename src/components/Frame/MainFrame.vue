<template>
  <v-app  id="inspire" >
    <v-app-bar class="px-3" :color="FrameWorkColor.Elysia" flat height="72">
      <v-spacer></v-spacer>
      <v-label style="margin-right: 2%">{{userName}}</v-label>
      <v-menu>
        <template v-slot:activator="{props}">
          <v-avatar v-bind="props" image="https://github.com/MiyamizuSu/MyPicture/blob/main/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20241121215430.jpg?raw=true" size="50"></v-avatar>
        </template>
        <v-list>
          <v-list-item v-for="(item,index) in selfMessageSelections">
            <v-list-item-title @click="handleSelf(index)">
              {{item}}
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>
    <v-navigation-drawer :color="FrameWorkColor.Elysia" rail>
      <v-avatar class="d-block text-center mx-auto mt-4" :color="FrameWorkColor.Morax" size="36"></v-avatar>
      <v-divider class="mx-3 my-5"></v-divider>
      <div v-for="n in page">
        <div v-if="n===3||n===4">
          <v-menu location="end center" >
            <template v-slot:activator="{ props }">
              <v-avatar v-if="selectedIndex===n"  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.BlackShoreKeeper" size="28" ></v-avatar>
              <v-avatar v-else  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.Furina" size="28" ></v-avatar>
            </template>
            <v-list>
              <v-list-item v-for="project in myProject" @click="jumpTo(n,project.projectName,project.projectId)">
                <v-list-item-title>
                  {{project.projectName}}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </div>
        <div v-else @click="jumpTo(n)">
          <v-avatar v-if="selectedIndex===n"  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.BlackShoreKeeper" size="28" ></v-avatar>
          <v-avatar v-else  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.Furina" size="28" ></v-avatar>
        </div>
      </div>
    </v-navigation-drawer>
    <v-main>
      <router-view  :key="$route.fullPath">

      </router-view>
      <!--      <v-empty-state headline="加载中" text="如长时间未加载，请联系管理员" image="https://vuetifyjs.b-cdn.net/docs/images/logos/v.png" v-else>-->
      <!--          <v-progress-circular color="primary" indeterminate></v-progress-circular>-->
      <!--      </v-empty-state>-->
      <!-- 主页面放这里面  -->
    </v-main>
    <v-footer app height="72">
      <v-divider>
      </v-divider>

    </v-footer>
  </v-app>

</template>

<script lang="ts" setup   >
import { ref, onMounted } from 'vue'
import router from "@/components/Router";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
import Axios from "axios";
import type {Project, User} from "@/ClassLibrary/Util";

const isLoadingComplete=ref(false)
const selectedIndex=ref(1)
const currentUser =ref()
const userName=ref("")
const page=ref([])
const handleSelf=(index:number)=>{
  if(index===1){
    Axios.post("http://localhost:8080/user/logout").then((res)=>{
      router.push("/start")
    })
  }
}
const myProject=ref([])
const selfMessageSelections=['个人中心','退出']
const jumpTo=(n,projectName,projectId)=>{
  selectedIndex.value=n
  if(n===1){
    router.push(
        {
          path:"/mainFrame/greeting"
        }
    )
  }
  else if(n===2){
    router.push({
      path:"/mainFrame/assessProjectManagement"
    })
  }
  else if(n===3){
    router.push({
      path:"/mainFrame/manageProjectFun",
      query: {
        projectName: projectName ,
        projectId:projectId
      }
    })
  }
  else if(n===5){
    router.push({
      path:"/mainFrame/projectManagement"
    })
  }
  else if(n===4){
    router.push({
      path:"/mainFrame/computeFP",
      query: {
        projectName: projectName ,
        projectId:projectId
      }
    })
  }
  else if(n===6){
    router.push("assessProjectManagement2")
  }
  isLoadingComplete.value=false
}

onMounted(() => {
  Axios.post("http://localhost:8080/user/load",{}).then((res)=>{
    currentUser.value=res.data.user
    userName.value=currentUser.value.userName
    if(currentUser.value.userType===1){
      page.value.push(1,5)
    }
    else{
      page.value.push(1,2,3,4,6)
    }
    Axios.post("http://localhost:8080/project/listByEvaluator",{
      "evaluatorName":currentUser.value.userName,
    }).then((res) => {
      myProject.value=res.data.projectList;
    })
  })
});
</script>
