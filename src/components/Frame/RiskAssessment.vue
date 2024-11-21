<script lang=ts>
import router from "@/components/Router";
import Axios from 'axios'
import {loadUser, type Project, type User} from "@/ClassLibrary/Util";
import {onMounted, ref} from 'vue'

const dialog = ref(true)
  export default {
    setup() {

    },
    mounted() {
      this.loadData();
    },
    data: vm => ({
        showCard: false, // 控制卡片显示的状态
        currentUser : {
        userName: "李四",
        userType: 2,
        belongCompany: "腾讯",
      } as User,
      main_rules: [
      value => !!value || 'Required.',
      value => (value && value.length >= 3) || 'Min 3 characters',
      ],
      loading: false,
      rules: [value => vm.checkApi(value)],
      timeout: null,
      userName: '',
    //   newRisk
      newRiskName: '',
      existingRiskName: '',
      newRiskId: '',
      newRiskProjectId: '',
      newRiskNameRules: [
        v => !!v || 'Name is required',
        v => (v && v.length <= 10) || 'Name must be 10 characters or less',
      ],
      newRiskCheckbox: false,
      newRiskNum: '1',

      riskHeaders: [
        { title: '项目序号', value: 'projectId' },
        { title: '风险序号', value: 'riskId' },
        { title: '风险名称', value: 'riskName' },
        { title: '风险描述', value: 'riskDescription' },
        { title: '风险等级（1~5）', value: 'riskNum' },
      ],
      items: [],   // 保存查询结果的数组
    //  certain risk
      message: '',
      message1: '',
    }),

    methods: {
    loadData() {
      console.log("进入loadData：");
      console.log(this.currentUser);
      loadUser().then((user) => {
        console.log("进入loadUser：");
        console.log(user)
        if (user != null) {
          this.currentUser = user;
        }
        console.log(this.currentUser);
        console.log("axios: ");
        Axios.post("http://localhost:8080/project/allRisk").then(res => {
          console.log("res");
          console.log(res);
          if (res.data.riskList != null) {
            this.riskList = res.data.riskList;
            this.item = res.data.riskList;
            console.log("this.riskList: ");
            console.log(this.riskList);
            console.log(this.item);
          }
        //   else {
        //     Axios.post("http://localhost:8080/project/allRisk").then((res2) => {
        //       this.riskList = res2.data.riskList;
        //       console.log(this.riskList);
        //     })
        //   }
        })
      })
    },
    clickMe() {
      this.loading = true
      this.message1 = this.message
      this.message = 'Wait for it...'
      setTimeout(() => {
        try {
        Axios.post("http://localhost:8080/project/getRiskByProjectId", {projectId: this.message1}).then(res => {
          console.log("res");
          console.log(res.data);
          if (res.data.msg == '查询成功') {
            alert(res.data.msg)
            this.riskList = res.data.riskList
          } else if(res.data.msg == '查询失败'){
            alert(res.data.msg)
            this.riskList = res.data.riskList
          }
        })      
    } catch (error) {
      console.error('检查项目序号失败:', error);
      alert('出现错误，请稍后再试。');
    }
        this.loading = false
        this.message = this.message1
      }, 2000)
    },
      async submit (event) {
        this.loading = true

        const results = await event

        this.loading = false

        alert(JSON.stringify(results, null, 2))
      },
      async checkApi (userName) {
        return new Promise(resolve => {
          clearTimeout(this.timeout)

          this.timeout = setTimeout(() => {
            if (!userName) return resolve('Please enter a user name.')
            if (userName === 'johnleider') return resolve('User name already taken. Please try another one.')

            return resolve(true)
          }, 1000)
        })
      },

    toCalculate(){
      router.push('/mainFrame/riskCalculation');
    },

async sumbitNewRisk() {
  // 异步验证
  const { valid } = await this.$refs.form.validate();
  if (valid) {
    // 获取需要检查的风险名称
    const riskName = this.newRiskName; // 假设你有一个数据属性 newRiskName 存储风险名称
    try {
      // 调用 API 检查风险名称是否存在
      Axios.post("http://localhost:8080/project/getRiskByName", {riskName: riskName}).then(res => {
          console.log("res");
          console.log("risk name: ", res.data)
          if (res.data.risk != null) {
            // 风险名称已存在的处理逻辑
            alert('风险名称已经存在，请使用其他名称。');
        } else {
        // 提交表单数据
        const submitData = {
          projectId: this.newRiskProjectId, // 其他表单字段
          riskId: this.newRiskId,
          riskName: this.newRiskName,
          riskDescription: this.newRiskDescription,
          riskNum: this.newRiskNum,
        };
        console.log("submitData:", submitData)
        Axios.post("http://localhost:8080/project/newRisk", submitData).then(res => {
          console.log("res");
          console.log(res);
          console.log(res.data);
          console.log(res.data.isOk);
          if (res.data.isOk == true) {
            alert(res.data.msg)
          }
        })
        // if (submitResponse.ok) {
        //   alert('风险信息已成功提交！');
        //   // 可以在这里重置表单或进行其他操作
        //   // this.$refs.form.reset(); // 如果需要重置表单
        // } else {
        //   alert('提交失败，请稍后再试。');
        // }
      }
      })
      
    } catch (error) {
      console.error('检查风险名称失败:', error);
      alert('出现错误，请稍后再试。');
    }
  } else {
    alert('表单验证失败，请检查输入内容。');
  }
},
      resetNewRisk () {
        this.$refs.form.reset()
      },
      quitDialog () {
        this.showCard = false;
      },

    },

    computed: {
    // sliderStyle() {
    //   let backgroundColor;
    //   switch (this.newRiskNum) {
    //     case 1:
    //       return '#4caf50'; // 绿色
    //       break;
    //     case 2:
    //       backgroundColor = '#8bc34a'; // 浅绿色
    //       break;
    //     case 3:
    //       backgroundColor = '#ffeb3b'; // 黄色
    //       break;
    //     case 4:
    //       backgroundColor = '#ff9800'; // 橙色
    //       break;
    //     case 5:
    //       backgroundColor = '#f44336'; // 红色
    //       break;
    //     default:
    //       backgroundColor = '#4caf50'; // 默认颜色
    //       break;
    //   }
    //   return {
    //     backgroundColor: backgroundColor,
    //   };
    // },
    }
    
  }
</script>

<template>
    <div>
     <v-alert
    title="风险管理模块"
    type="info"
    variant="tonal"
    ></v-alert>
     <v-divider></v-divider>

     <!-- 顶部按钮 -->
    <v-row>
    <v-col cols="4" class="d-flex align-center">
    <v-btn prepend-icon="$vuetify" variant="outlined"
      style="margin-left: 10px;"
      @click="showCard = !showCard"
      >
      新增项目风险
    </v-btn>

    <v-btn prepend-icon="$vuetify" variant="outlined"
      style="margin-left: 10px;"
      @click="toCalculate"
      >
      去计算
    </v-btn>

    </v-col>

    <!-- 搜索框 -->
    <!-- <v-col cols="4">
          <v-text-field
            v-model="message"
            label="项目编号"
            type="text"
            variant="outlined"
            clearable
          >
            <template v-slot:append-inner>
              <v-fade-transition leave-absolute>
                <v-progress-circular
                  v-if="loading"
                  color="info"
                  size="24"
                  indeterminate
                ></v-progress-circular>
                <img
                  v-else
                  alt=""
                  height="24"
                  src="https://cdn.vuetifyjs.com/images/logos/v-alt.svg"
                  width="24"
                />
              </v-fade-transition>
            </template>

            <template v-slot:append>
              <v-card>
                <v-card-text class="pa-6">
                  <v-btn
                    color="primary"
                    size="medium"
                    variant="text"
                    @click="clickMe"
                  >
                    <v-icon icon="mdi-target" start></v-icon>

                    查找
                  </v-btn>
                </v-card-text>
              </v-card>
            </template>
          </v-text-field>
    </v-col> -->
    </v-row>

    <!-- 新建风险 -->
    <div>
    <v-dialog v-model="showCard">
    <v-card
      class="mx-auto"
      max-width="450"
      title="新增风险"
    >
    <v-sheet class="mx-auto" width="450">

      <v-form ref="form">
  <v-text-field
    v-model="newRiskName"
    :counter="10"
    :rules="newRiskNameRules"
    label="风险名称"
    required
  ></v-text-field>

  <v-text-field
    v-model="newRiskId"
    :counter="4"
    :rules="newRiskIdRules"
    label="风险序号"
    required
  ></v-text-field>

  <v-text-field
    v-model="newRiskProjectId"
    :counter="4"
    label="所属项目序号"
    required
  ></v-text-field>

  <v-text-field
    v-model="newRiskDescription"
    :counter="50"
    :rules="newRiskDescriptionRules"
    label="风险描述"
    required
  ></v-text-field>

  <v-card
    class="px-2 mx-auto"
    max-width="300"
    rounded="lg"
    theme="white"
    title="风险等级"
    variant="flat"
  >
    <v-item-group
      v-model="newRiskNum"
      class="d-flex justify-sm-space-between px-6 pt-2 pb-6"
    >
      <v-item v-for="n in 5" :key="n">
        <template v-slot:default="{ toggle }">
          <v-btn
            :active="newRiskNum != null && newRiskNum + 1 >= n"
            :icon="`mdi-numeric-${n}`"
            height="40"
            variant="text"
            width="40"
            border
            @click="() => { toggle(); newRiskNum = n; console.log('Current newRiskNum:', newRiskNum); }"
          ></v-btn>
        </template>
      </v-item>
    </v-item-group>
  </v-card>

  <!-- <div class="text-caption">风险等级</div>
  <v-slider
    v-model="newRiskNum"
    :max="5"
    :min="1"
    :step="1"
    thumb-label
      
  ></v-slider> -->
    <!-- :style="sliderStyle" -->

  <v-checkbox
    v-model="newRiskCheckbox"
    :rules="[v => !!v || 'You must agree to continue!']"
    label="Do you agree?"
    required
  ></v-checkbox>

    <!-- 底部按钮 -->
  <div class="d-flex justify-space-around mt-4">
    <v-btn
      color="success"
      @click="sumbitNewRisk"
    >
      提交
    </v-btn>

    <v-btn
      color="error"
      @click="resetNewRisk"
    >
      清空
    </v-btn>

    <v-btn
      color="warning"
      @click="quitDialog"
    >
      退出
    </v-btn>
  </div>
      </v-form>
    </v-sheet>
    </v-card>
    </v-dialog>
    </div>

     <v-divider></v-divider>

  <!-- 展示风险的表格 -->
  <v-data-table
    :headers="riskHeaders"
    :items="riskList"
    item-key="riskId"
    items-per-page="5"
    >
    <template v-slot:item="{ item }">
        <tr>
          <td>{{ item.projectId }}</td> <!-- 解析 projectId -->
          <td>{{ item.riskId }}</td>    <!-- 解析 riskId -->
          <td>{{ item.riskName }}</td>    <!-- 解析 riskName -->
          <td>{{ item.riskDescription }}</td> <!-- 解析 riskDescription -->
          <td>{{ item.riskNum }}</td>      <!-- 解析 riskNum -->
        </tr>
    </template>
  </v-data-table>

  </div>
</template>


<style scoped>

</style>