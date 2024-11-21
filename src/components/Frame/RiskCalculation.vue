<template>
    <v-alert
    title="选择要评估风险的项目："
    type="info"
    variant="tonal"
    ></v-alert>

    <!-- 查询框 -->
  <v-sheet class="mx-auto" width="300">
    <v-form>
      <v-text-field
        v-model="projectId"
        :rules="projectIdRules"
        label="项目序号"
        class="my-4"
      ></v-text-field>
      <v-btn class="mt-2" type="button" color="success" block @click="searchRiskByProjectId">Submit</v-btn>
      <v-btn class="mt-2" type="button" color="grey-lighten-3" block @click="goBack">Cancle</v-btn>
    </v-form>
  </v-sheet>
  
  <!-- 警告卡片 -->
  <div class="alert-container">
  <v-alert
      v-if="showAlert"
      :title="`项目风险${riskLevel}, RSK风险因子=${rskValue}`"
      type="warning"
      class="custom-alert"
    ></v-alert>  
  </div>

  <!-- 保存与返回按钮 -->
  <div class="d-flex flex-column">
  <v-sheet
    v-if="showAlert"
    class="position-relative"
    min-height="70"
  >
    <div class="position-absolute d-flex align-center justify-center w-100 h-100">
      <v-btn
        class="mx-2"
        color="deep-purple-darken-2"
        size="x-large"
        @click="saveRSK"
      >
        保存
      </v-btn>
      <v-btn
        class="mx-2"
        color="grey-lighten-3"
        size="x-large"
        @click="goBack"
      >
        返回
      </v-btn>
    </div>

    <!-- 保存成功页面 -->
    <v-fade-transition hide-on-leave>
      <v-card
        v-if="dialog"
        append-icon="$close"
        class="mx-auto"
        elevation="16"
        max-width="500"
        title="保存"
      >
        <template v-slot:append>
          <v-btn icon="$close" variant="text" @click="dialog = !dialog"></v-btn>
        </template>

        <v-divider></v-divider>

        <div class="py-12 text-center">
          <v-icon
            class="mb-6"
            color="success"
            icon="mdi-check-circle-outline"
            size="128"
          ></v-icon>

          <div class="text-h4 font-weight-bold">RSK保存成功！</div>
        </div>

        <v-divider></v-divider>

        <div class="pa-4 text-end">
          <v-btn
            class="text-none"
            color="medium-emphasis"
            min-width="92"
            variant="outlined"
            rounded
            @click="dialog = false"
          >
            Close
          </v-btn>
        </div>
      </v-card>
    </v-fade-transition>
  </v-sheet>
  </div>
</template>

<script lang="ts">
import Axios from 'axios'
import { ref } from 'vue'

export default {
    setup() {

    },
    data: () => ({
      projectId: '',
      projectIdRules: [
        value => {
          if (value) return true
          return 'You must enter a number.'
        },
      ],
      riskList:'',
      riskListNum:'',
      showAlert: false, // 控制警告显示的布尔值
      // 初始化风险级别和 rsk 值
      riskLevel: "低",
      rskValue: 1.0,
      dialog: false,
    }),

    methods: {
    searchRiskByProjectId() {
      console.log('111');
      try {
        Axios.post("http://localhost:8080/project/getRiskByProjectId", {projectId: this.projectId}).then(res => {
          console.log("res");
          console.log(res.data);
          if (res.data.msg == '查询成功') {
            alert(res.data.msg)
            this.riskList = res.data.riskList
            // 使用 map 方法提取 riskNum
            this.riskListNum = res.data.riskList.map(risk => risk.riskNum);
            console.log("riskListNum: ", this.riskListNum);
            // 将对象转换为数组以便处理
            const values = Object.values(this.riskListNum);
            // 创建一个对象来存储每个数字的计数
            const count = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            // 遍历数组并统计每个数字的出现次数
values.forEach(num => {
  if (count.hasOwnProperty(num)) {
    count[num]++;
  }
});
// 输出结果
console.log(count);

// 计算总的出现次数
const totalCount = Object.values(count).reduce((sum, value) => sum + value, 0);
// 创建一个新对象来存储比例
const proportions = {};
// 计算每个数字的比例
for (const num in count) {
  if (count[num] > 0) {
    proportions[num] = (count[num] / totalCount).toFixed(2); // 保留两位小数
  } else {
    proportions[num] = 0; // 如果没有出现，则比例为 0
  }
}
// 输出结果
console.log("Proportions:", proportions);

// 判断风险级别并设置 rsk 值
if (proportions[5] > 0.10 || proportions[4] > 0.30) {
  this.riskLevel = "高";
  this.rskValue = (Math.random() * (0.1) + 1.3).toFixed(2); // 在 1.3 ~ 1.4 之间随机
} else if (proportions[3] > 0.30) {
  this.riskLevel = "中";
  this.rskValue = (Math.random() * (0.1) + 1.1).toFixed(2); // 在 1.1 ~ 1.2 之间随机
}
console.log("Risk Level:", this.riskLevel);
console.log("RSK Value:", this.rskValue);
this.showAlert = true;
        
          } else if(res.data.msg == '查询失败'){
            alert(res.data.msg)
            this.riskList = res.data.riskList
          }
        })      
      } catch (error) {
          console.error('检查项目序号失败:', error);
          alert('出现错误，请稍后再试。');
      }
    },
    saveRSK() {
        this.dialog = !this.dialog
        Axios.post("http://localhost:8080/project/inputRSK", {projectId: this.projectId, rsk: this.rskValue}).then(res => {
          console.log("res");
          console.log(res.data);
          if(res.data.isOk){
            this.dialog = false;
            alert(res.data.msg);
          } else {
            alert(res.data.msg);          
          }
        })
        
    },
    goBack() {
      this.$router.go(-1);  // 返回上一页面
    },
    }
}
</script>

<style scoped>
.alert-container {
  display: flex;                /* 使用 flexbox 进行布局 */
  justify-content: center;      /* 水平居中对齐 */
  align-items: center;          /* 垂直居中对齐 */
  height: 100;
}
.custom-alert {
  max-width: 400px;            /* 设置最大宽度 */
  width: 100%;                  /* 让警告框占满父容器宽度 */
  margin: 20px;                 /* 上下留一些空隙 */
}
</style>