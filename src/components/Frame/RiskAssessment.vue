<script lang=ts>
import router from "@/components/Router";
import Axios from 'axios'
import {FrameWorkColor} from "@/ClassLibrary/Theme";
import {loadUser, type Project, type User} from "@/ClassLibrary/Util";
import { ref, onMounted ,reactive} from 'vue'
Axios.defaults.withCredentials = true

  export default {
    setup() {

    },
    mounted() {
      this.loadData();
      console.log(router.currentRoute.value)
      this.projectName = router.currentRoute.value.query.projectName
      this.projectId = parseInt(router.currentRoute.value.query.projectId)
      console.log(this.projectId)
      console.log(this.projectName)
    },
    data: vm => ({
        showCard: false, // 控制卡片显示的状态
        currentUser : {
        userName: "李四",
        userType: 2,
        belongCompany: "腾讯",
      } as User,
      projectName: "",
      projectId: 0,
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
      newRiskDescription: '',

      newRiskNameRules: [
        v => !!v || 'Name is required',
        v => (v && v.length <= 10) || 'Name must be 10 characters or less',
      ],
      newRiskIdRules: [
        v => !!v || 'RiskId is required',
        v => (v && v.length <= 4) || 'RiskId must be 4 characters or less',
      ],
      newRiskDescriptionRules: [
        v1 => !!v1 || 'Description is required',
        v1 => (v1 && v1.length <= 20) || 'Description must be 20 characters or less',
      ],
      newRiskCheckbox: false,
      newRiskNum: '0',

      riskList: [],

      showAlert: false, // 控制警告显示的布尔值
      saveDialog: false,
      dialog: false,
      riskEditVisible: false,
      riskEditConfirmVisible: false,
      confirmCloseEditRiskVisible: false,
      editRiskForm: {
        riskId:"",
        riskName:"",
        riskDescription:"",
        riskNum:"",
      },
      riskHeaders: [
        { title: '风险序号', key: 'riskId' , value: 'riskId' },
        { title: '风险名称', key: 'riskName', value: 'riskName' },
        { title: '风险描述', key: 'riskDescription', value: 'riskDescription' },
        { title: '风险等级（1~5）', key: 'riskNum', value: 'riskNum' },
        { title: '操作'},
      ],
      items: [],   // 保存查询结果的数组
    //  certain risk
      message: '',
      message1: '',

      riskLevel: '低',
      rskValue: '1.0',
    }),

    methods: {
      async loadData() {
      // console.log("进入loadData：");
      console.log(this.currentUser);
      loadUser().then((user) => {
        // console.log("进入loadUser：");
        // console.log(user)
        if (user != null) {
          this.currentUser = user;
        }
        console.log(this.currentUser);
        console.log("axios: ");
        Axios.post("http://localhost:8080/project/allRisk").then(res => {
          console.log("res", res);
          if (res.data.riskList != null) {
            console.log("found!!!");
            this.riskList = res.data.riskList;
            console.log("this.riskList: ", this.riskList);
          }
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
          projectId: this.projectId, // 其他表单字段
          riskId: this.newRiskId,
          riskName: this.newRiskName,
          riskDescription: this.newRiskDescription,
          riskNum: this.newRiskNum,
        };
        console.log("submitData:", submitData)
        Axios.post("http://localhost:8080/project/newRisk", submitData).then(res => {
          console.log("res");
          console.log(res.data);
          console.log(res.data.isOk);
          if (res.data.isOk == true) {
            alert(res.data.msg)
          }else{
            alert(res.data.msg)
          }
        })
        this.loadData();
        this.showCard = false;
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

      showRiskEdit(item) {
        // 处理编辑逻辑
        console.log('编辑项目:', item);
        // 打开一个模态框
        this.riskEditVisible = true;
        this.editRiskForm.riskId = item.riskId;
        this.editRiskForm.riskName = item.riskName;
        this.editRiskForm.riskDescription = item.riskDescription;
        this.editRiskForm.riskNum = item.riskNum;
        console.log('编辑项目:', this.editRiskForm);
      },
      submitRiskEdit() {
         // 弹出确认框并执行提交操作
        const confirmation = confirm("您确定要修改这个风险吗？");
        console.log(this.editRiskForm);
        const submitData2 = {
          riskId: this.editRiskForm.riskId,
          riskName: this.editRiskForm.riskName,
          riskDescription: this.editRiskForm.riskDescription,
          riskNum: this.editRiskForm.riskNum,
        };
        console.log(submitData2);
        if (confirmation) {
          Axios.post("http://localhost:8080/project/updateRisk", submitData2).then(res => {
          console.log(res.data);
          if (res.data.isOk == true) {
            alert(res.data.msg);
            this.riskEditVisible = false;
            this.loadData();  //更新表格中的数据
            console.log("loaded!!!!");
          }else{
            alert(res.data.msg)
          }
        })
        }
      },
      confirmDelete(item) {
        // 弹出确认框并执行删除操作
        const confirmation = confirm("您确定要删除这个风险吗？");
        if (confirmation) {
          this.showRiskDelete(item);
        }
      },
      showRiskDelete(item) {
        // 处理删除逻辑
        console.log('删除项目:', item);
        console.log('删除项目:', item.riskId);
        Axios.post("http://localhost:8080/project/deleteRisk", {riskId: item.riskId}).then((res)=>{
      if(res.data.isOk === true){
        console.log('res.data:', res.data.msg);
        alert(res.data.msg)
        this.loadData();  //更新表格中的数据
      }else{
        alert(res.data.msg)
        this.loadData();  //更新表格中的数据
      }
      })
      },

      searchRiskByProjectId() {
      console.log('111');
      try {
        Axios.post("http://localhost:8080/project/getRiskByProjectId", {projectId: this.projectId}).then(res => {
          console.log("res", res.data);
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
  console.log(123)
  this.riskLevel = "高";
  this.rskValue = (Math.random() * (0.1) + 1.3).toFixed(2); // 在 1.3 ~ 1.4 之间随机
} else if (proportions[3] > 0.30) {
  console.log(333)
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
    },
    
  }
</script>

<template>
    <div>
     <v-alert
    title="风险管理模块"
    type="info"
    variant="tonal"
    ></v-alert>

     <v-label>当前项目：{{ projectName }}</v-label>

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
      @click="loadData"
      >
      刷新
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
    v-model="newRiskDescription"
    :counter="20"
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
            :active="newRiskNum != null && newRiskNum >= n"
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

     <v-divider class="border-opacity-75 mx-0 my-4"></v-divider>

  <!-- 展示风险的表格 -->
  <v-data-table
    :headers="riskHeaders"
    :items="riskList"
    item-key="riskId"
    items-per-page="5"
    >
    <template v-slot:item="{ item }">
        <tr>
          <td>{{ item.riskId }}</td>    <!-- 解析 riskId -->
          <td>{{ item.riskName }}</td>    <!-- 解析 riskName -->
          <td>{{ item.riskDescription }}</td> <!-- 解析 riskDescription -->
          <td>{{ item.riskNum }}</td>      <!-- 解析 riskNum -->
          <td>
            <!-- 编辑按钮 -->
          <v-btn
              variant="plain"
              color="primary"
              prepend-icon="mdi-pencil"
              @click="showRiskEdit(item)"
          >
            修改
          </v-btn>
          <!-- 删除按钮 -->
          <v-btn
              variant="plain"
              color="error"
              prepend-icon="mdi-trash-can"
              @click="confirmDelete(item)"
          >
            删除
          </v-btn>
          </td>
        </tr>
    </template>  
  </v-data-table>

  <v-label>已经完成对项目 {{ projectName }} 的风险识别？</v-label>
  <v-sheet class="mx-auto" width="300">
    <v-btn class="mt-2" type="button" color="success" block @click="searchRiskByProjectId">点我计算风险因子！</v-btn>
  </v-sheet>

  <v-divider class="border-opacity-75 mx-0 my-4"></v-divider>

  <!-- 警告卡片 -->
  <v-sheet class="mx-auto" width="400">
  <div class="alert-container">
  <v-alert
      v-if="showAlert"
      :title="`项目风险${riskLevel}, RSK风险因子=${rskValue}`"
      type="warning"
      class="custom-alert"
    ></v-alert>  
  </div>
  <v-sheet
    v-if="showAlert"
    class="position-relative"
    min-height="50"
  >
    <div class="position-absolute d-flex align-center justify-center w-100 h-100">
      <v-btn
        class="mx-2"
        color="deep-purple-darken-2"
        @click="saveRSK"
      >
        保存
      </v-btn>
      <v-btn
        class="mx-2"
        color="grey-lighten-3"
        @click="goBack"
      >
        返回
      </v-btn>
    </div>

  </v-sheet>
  </v-sheet>

  <!--  修改风险表单 -->
  <v-dialog  max-width="700" v-model="riskEditVisible">
        <template v-slot:default="">
          <v-card class="background-addForm">
            <v-card-title class="d-flex justify-center align-center">
              <h3 style="margin: 0;">编辑功能</h3>
            </v-card-title>
            <div class="mb-2" style="font-weight: bold;">风险编号: {{ editRiskForm.riskId }}</div>
            <div class="mb-2" style="font-weight: bold;">风险名称</div>
            <v-text-field v-model="editRiskForm.riskName" label="风险名称" class="mb-4">
            </v-text-field>
            <div class="mb-2" style="font-weight: bold;">风险描述</div>
            <v-text-field v-model="editRiskForm.riskDescription" label="风险描述" class="mb-4">
            </v-text-field>
            <v-card
    class="px-2 mx-auto"
    max-width="300"
    rounded="lg"
    theme="white"
    title="风险等级"
    variant="flat"
  >
    <v-item-group
      v-model="editRiskForm.riskNum"
      class="d-flex justify-sm-space-between px-6 pt-2 pb-6"
    >
      <v-item v-for="n in 5" :key="n">
        <template v-slot:default="{ toggle }">
          <v-btn
            :active="editRiskForm.riskNum != null && editRiskForm.riskNum >= n"
            :icon="`mdi-numeric-${n}`"
            height="40"
            variant="text"
            width="40"
            border
            @click="() => { toggle(); editRiskForm.riskNum = n; console.log('Current editRiskForm.riskNum:', editRiskForm.riskNum); }"
          ></v-btn>
        </template>
      </v-item>
    </v-item-group>
            </v-card>
            <div class="button-container">
              <v-btn color="indigo-darken-3" class="custom-submit-btn" style="width: 300px; color:white"  @click="submitRiskEdit">修改</v-btn>
              <v-btn color="grey-lighten-3" class="custom-cancel-btn" style="width: 300px; color:white"  @click="riskEditVisible = false">取消</v-btn>
            </div>
          </v-card>
        </template>
  </v-dialog>
  </div>
</template>


<style scoped>
.alert-container {
  display: flex;                /* 使用 flexbox 进行布局 */
  justify-content: center;      /* 水平居中对齐 */
  align-items: center;          /* 垂直居中对齐 */
  height: 100;
}
</style>