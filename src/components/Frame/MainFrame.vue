<template>
  <v-app  id="inspire" >
    <v-app-bar class="px-3" :color="FrameWorkColor.Elysia" flat height="72">
      <v-spacer></v-spacer>
      <v-avatar image="https://img.picui.cn/free/2024/11/15/6736f8d441fe2.jpg" size="50"></v-avatar>
    </v-app-bar>
    <v-navigation-drawer :color="FrameWorkColor.Elysia" rail>
      <v-avatar class="d-block text-center mx-auto mt-4" :color="FrameWorkColor.Morax" size="36"></v-avatar>
      <v-divider class="mx-3 my-5"></v-divider>
      <div v-for="n in 4">
        <div v-if="n===3||n===4">
          <v-menu location="end center" >
            <template v-slot:activator="{ props }">
              <v-avatar v-if="selectedIndex===n"  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.BlackShoreKeeper" size="28" ></v-avatar>
              <v-avatar v-else  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.Furina" size="28" ></v-avatar>
            </template>
            <v-list>
              <v-list-item v-for="i in 3" @click="handleClick(n)">
                <v-list-item-title>
                  第{{i}}个项目
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </div>
        <div v-else @click="handleClick(n)">
          <v-avatar v-if="selectedIndex===n"  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.BlackShoreKeeper" size="28" ></v-avatar>
          <v-avatar v-else  v-bind="props" class="d-block text-center mx-auto mb-9" :color="FrameWorkColor.Furina" size="28" ></v-avatar>
        </div>
      </div>
    </v-navigation-drawer>
    <v-main>
      <router-view >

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
const isLoadingComplete=ref(false)
const selectedIndex=ref(1)

const handleClick=(n)=>{
  selectedIndex.value=n
  if(n===1){
    router.push(
        {
          path:"/greeting"
        }
    )
  }
  else if(n===2){
    router.push({
      path:"/assessProjectManagement"
    })
  }
  else{
    router.push({
      path:"/ManageProjectFun"
    })
  }
  isLoadingComplete.value=false
  setTimeout(()=>{
    isLoadingComplete.value=true
  },2000)
}
onMounted(() => {
  setTimeout(() => {
    isLoadingComplete.value = true
  },2000)
  // router.push(
  //     {
  //       path:"/greeting"
  //     }
  // )
  router.push({
    path:"/assessProjectManagement"
  })
});
</script>
