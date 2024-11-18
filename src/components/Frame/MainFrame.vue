<template>


  <v-app  id="inspire" >
    <v-app-bar class="px-3" :color="Elysia" flat height="72">
      <v-spacer></v-spacer>
      <v-avatar image="https://img.picui.cn/free/2024/11/15/6736f8d441fe2.jpg" size="50"></v-avatar>
    </v-app-bar>
    <v-navigation-drawer :color="Elysia" rail>
      <v-avatar class="d-block text-center mx-auto mt-4" :color="Morax" size="36"></v-avatar>
      <v-divider class="mx-3 my-5"></v-divider>
      <v-menu v-for="n in 6" location="end center" >
        <template v-slot:activator="{ props }">
          <v-avatar v-if="selectedIndex===n"  v-bind="props" class="d-block text-center mx-auto mb-9" :color="BlackShoreKeeper" size="28" ></v-avatar>
          <v-avatar v-else  v-bind="props" class="d-block text-center mx-auto mb-9" :color="Furina" size="28" ></v-avatar>
        </template>
        <v-list>
          <template  v-for="i in 3" >
            <v-list-item v-if="n!==1">
              <v-menu submenu activator="parent" open-on-hover>
                <v-list>
                  <template v-for="k in 3">
                    <v-list-item @click="handleClick(n)">
                      <v-list-item-title >{{ `第${k}子项` }}</v-list-item-title>
                    </v-list-item>
                  </template>
                </v-list>
              </v-menu>
              <v-list-item-title >{{ `第${i}项` }}</v-list-item-title>
            </v-list-item>
          </template>
        </v-list>
      </v-menu>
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

const Elysia =  ref(FrameWorkColor.Elysia)
const Morax =  ref(FrameWorkColor.Morax)
const Furina=ref(FrameWorkColor.Furina)
const BlackShoreKeeper=ref(FrameWorkColor.BlackShoreKeeper)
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
  // router.push({
  //   path:"/ManageProjectFun"
  // })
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
