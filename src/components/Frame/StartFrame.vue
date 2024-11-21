<script lang="ts" setup>

import {FrameWorkColor} from "@/ClassLibrary/Theme";
import {onMounted, ref} from "vue";
import type {User} from "@/ClassLibrary/Util";
import Axios from "axios";
import router from "@/components/Router";

Axios.defaults.withCredentials = true;

onMounted(() => {

})
const show = ref(false)
const status = ref(0)
const newUser = ref<User>({
  imgUrl: "https://github.com/MiyamizuSu/MyPicture/blob/main/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20241121215430.jpg?raw=true",
} as User)
const errorMessageVisible=ref(false)
const successMessageVisible=ref(false)
const errorMessage=ref('')
const successMessage=ref('')

const myUser=ref<User>({})

const handleLogin = () => {
  if (status.value == 1) {
    Axios.post("http://localhost:8080/user/login",myUser.value).then((res) => {
      if(res.data.msg==='登录成功'){
        const loginUser=res.data.user as User
        successMessage.value=res.data.msg
        successMessageVisible.value=true
        setTimeout(() => {
          if(loginUser.userType===1){
            router.push("/mainFrame/projectManagement")
          }
          else if(loginUser.userType===2){
            router.push("/mainFrame/greeting")
          }
        },1000)
      }else{
        errorMessage.value="用户名或密码错误"
        errorMessageVisible.value=true
      }
    })
  } else {
    status.value = 1
  }
}
const handleRegister = () => {
  if (status.value == 2) {
    console.log(newUser.value.userType)
    newUser.value['userType']=parseInt(newUser.value['userType'])
    Axios.post("http://localhost:8080/user/register",newUser.value).then((res) => {
      console.log(res)
      if(res.data.isOk){
        successMessage.value=res.data.msg
        successMessageVisible.value=true
      }else{
        errorMessage.value=res.data.msg
        errorMessageVisible.value=true
      }

    })
  } else {
    status.value = 2
  }
}
</script>

<template>
  <v-app id="inspire">
    <v-app-bar :color="FrameWorkColor.Elysia" class="px-3" flat height="43">
      <v-img src="https://github.com/MiyamizuSu/MyPicture/blob/main/%E9%80%A0%E4%BB%B7%E8%AF%84%E4%BC%B0%E7%B3%BB%E7%BB%9F_ba-style@nulla.top.png?raw=true" style="margin-left: -45%"></v-img>
    </v-app-bar>
    <v-main style="background-image: url('https://github.com/MiyamizuSu/MyPicture/blob/main/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20241121214846.jpg?raw=true')">
      <div class="main-container mt-4" style="display: flex; justify-content: center; align-items: center; ">
        <div class="main" >
          <v-card hover max-width="600" style="width: 600px;">
            <v-img cover height="200px" src="https://cdn.vuetifyjs.com/images/cards/sunshine.jpg"></v-img>
            <v-card-title>
              我给你、一朵黄玫瑰的记忆
            </v-card-title>
            <v-card-subtitle style="text-align: right">
              —博尔赫斯
            </v-card-subtitle>
            <v-card-actions style="display: grid">
              <div class="mt-4" style="width: 50%;margin-left: 25% ">
                <v-btn :color="FrameWorkColor.Furina" block elevation="1" rounded text="登录" variant="tonal"
                       @click="handleLogin"></v-btn>
                <v-btn :color="FrameWorkColor.Elysia" block class="mt-4" elevation="1" rounded text="注册" variant="tonal"
                       @click="handleRegister"></v-btn>
              </div>
              <v-spacer></v-spacer>
            </v-card-actions>
            <v-scroll-x-transition mode="out-in">
                <div v-if="status===1" key="login">
                  <div class="mx-auto px-10 mt-2">
                    <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="账号"
                                  variant="underlined"
                    v-model="myUser.userName"
                    ></v-text-field>
                    <v-text-field :color="FrameWorkColor.Furina" clearable label="密码" placeholder="输入您的密码"
                                  v-model="myUser.password" type="password"
                                  variant="underlined"></v-text-field>
                  </div>
                </div>
              <div v-else-if="status===2" key="register" class="mx-auto px-10 mt-2">
                <div>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="账号"
                                variant="underlined" v-model="newUser.userName"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="密码"
                                placeholder="输入您的密码" variant="underlined" v-model="newUser.password" type="password"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="手机号"
                                variant="underlined" v-model="newUser.phoneNumber"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="邮箱地址"
                                variant="underlined" v-model="newUser.email"></v-text-field>
                  <div style="display: inline-flex">
                    <v-text-field :color="FrameWorkColor.Furina" clearable label="所属公司"
                                  variant="underlined" width="400" v-model="newUser.belongCompany"></v-text-field>
                    <v-radio-group width="200" v-model="newUser.userType">
                      <v-radio label="企业管理员" value="1"></v-radio>
                      <v-radio label="评估师" value="2"></v-radio>
                    </v-radio-group>
                  </div>

                </div>
              </div>
            </v-scroll-x-transition>
          </v-card>
        </div>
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

    </v-main>
    <v-footer app height="30" style="display: grid;background: #8FCEE3">
      <v-divider style="margin-left: 42%" >
        <v-label style="color: #F5C386;font-weight: bolder">
          Copyright © 2024 BlackShored Inc. All rights reserved.
        </v-label>

      </v-divider>
    </v-footer>
  </v-app>
</template>

<style scoped>

</style>