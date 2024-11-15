<script lang="ts" setup   >
import { ref, onMounted } from 'vue'

const Elysia =  ref("#E1DBE9")
const Morax =  ref("#F5C386")
const Furina=ref("#9CBCE3")
onMounted(() => {
});
</script>

<template>
  <v-app id="inspire">
    <v-app-bar class="px-3" :color="Elysia" flat height="72">
      <v-spacer></v-spacer>
      <v-avatar image="https://img.picui.cn/free/2024/11/15/6736f8d441fe2.jpg" size="50"></v-avatar>
    </v-app-bar>
    <v-navigation-drawer :color="Elysia" rail>
      <v-avatar class="d-block text-center mx-auto mt-4" :color="Morax" size="36"></v-avatar>
      <v-divider class="mx-3 my-5"></v-divider>
      <v-avatar v-for="n in 6" :key="n" class="d-block text-center mx-auto mb-9" :color="Furina" size="28"></v-avatar>
    </v-navigation-drawer>
    <v-main><!-- 主页面放这里面  --></v-main>
    <v-footer app height="72">
      <v-divider>

      </v-divider>
    </v-footer>
  </v-app>
</template>
