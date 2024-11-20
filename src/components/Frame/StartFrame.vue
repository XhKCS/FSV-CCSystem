<script lang="ts" setup>

import {FrameWorkColor} from "@/ClassLibrary/Theme";
import {onMounted, ref} from "vue";
import type {User} from "@/ClassLibrary/Util";

onMounted(() => {

})
const show = ref(false)
const status = ref(0)
const newUser = ref<User>({
  imgUrl: "https://img.picui.cn/free/2024/11/15/6736f8d441fe2.jpg",

} as User)
const handleLogin = () => {
  if (status.value == 1) {

  } else {
    status.value = 1
  }
}
const handleRegister = () => {
  if (status.value == 2) {

  } else {
    status.value = 2
  }
}
</script>

<template>
  <v-app id="inspire">
    <v-app-bar :color="FrameWorkColor.Elysia" class="px-3" flat height="72">
      <v-spacer>

      </v-spacer>
      <v-avatar image="https://img.picui.cn/free/2024/11/15/6736f8d441fe2.jpg" size="50" v-bind="props"></v-avatar>
    </v-app-bar>
    <v-main>
      <div class="main" style="margin-top: 1%;margin-left: 35%">
        <v-card hover max-width="600">
          <v-img cover height="200px" src="https://cdn.vuetifyjs.com/images/cards/sunshine.jpg"></v-img>
          <v-card-title>
            Top western road trips
          </v-card-title>
          <v-card-subtitle style="text-align: right">
            1,000 miles of wonder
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
            <v-slide-y-transition mode="out-in">
                <div v-if="status===1" key="login">
                  <div class="mx-auto px-10 mt-2">
                    <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="账号"
                                  variant="underlined"></v-text-field>
                    <v-text-field :color="FrameWorkColor.Furina" clearable label="密码" placeholder="输入您的密码"
                                  variant="underlined"></v-text-field>
                  </div>
                </div>
              <div v-else-if="status===2" key="register" class="mx-auto px-10 mt-2">
                <div>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="账号"
                                variant="underlined"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="密码"
                                placeholder="输入您的密码" variant="underlined"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="手机号"
                                variant="underlined"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" class="mb-2" clearable label="邮箱地址"
                                variant="underlined"></v-text-field>
                  <v-text-field :color="FrameWorkColor.Furina" clearable label="所属公司"
                                variant="underlined"></v-text-field>
                </div>
              </div>
            </v-slide-y-transition>
        </v-card>
      </div>
    </v-main>
    <v-footer app height="72">
      <v-divider></v-divider>
    </v-footer>
  </v-app>
</template>

<style scoped>

</style>