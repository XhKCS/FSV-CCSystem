<style scoped>
.button-container {
  display: flex;           /* 使用 Flexbox 布局 */
  flex-direction: column;
  align-items: center;
  gap: 16px;               /* 设置按钮之间的距离 */
  margin-top: 16px;        /* 按钮容器与其他内容的间距 */
}
.custom-cancel-btn{
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.custom-submit-btn {
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.background-dialog {
  background-image: linear-gradient(-225deg, #FFFEFF 0%, #E1DBE9 100%);
  padding: 20px; /* 添加适当的内边距 */
}
</style>

<template>
  <div v-if="currentUser==null || currentUser==undefined">
    <v-card
      title="您还没有登录~  请先登录后再访问此页面"
      :color="FrameWorkColor.Furina"
      style="color: white; margin: 20px auto; width: 50%;"
    >
    </v-card>
  </div>
  <div  v-else  class="main-container"
    style="width: 85%; margin: 20px auto;"
    >
    <h3 style="text-align: center;">项目功能点数评估主页</h3>
    <v-card
        title="待评估项目列表"
        flat
        style="margin: 0 auto; align-items: center; justify-content: center;"
    >
      <template v-slot:text>
        <v-text-field
            v-model="tableSearch"
            label="Input to search"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            single-line
            style="height: 40px;"
        ></v-text-field>
      </template>

      <v-data-table style="margin-top: 15px; margin-left: 20px;"
                    :items="projectList"
                    :headers="projectTableHeaders"
                    :search="tableSearch"
                    max-height="500"
      >
        <template v-slot:item.state="{ item }">
          <div v-if="item.state==2">未提交功能点评估</div>
          <div v-if="item.state==3">已提交功能点评估</div>
          <div v-if="item.state==4">已提交综合成本评估</div>
        </template>

        <template v-slot:item.actions="{ item }" >
          <v-btn
              variant="plain"
              color="primary"
              prepend-icon="mdi-pencil"
              style="width: min-content; font-size: 14px;
              margin-left: -10px; color: blue"
              @click="viewAssessDetails(item)"
              text="查看评估详情"
          >
          </v-btn>
        </template>
      </v-data-table>
      <v-empty-state
          v-if="projectList==null ||  projectList.length==0"
      >
        <v-card
            title="您暂时没有待评估项目哦~"
            :color="FrameWorkColor.BlackShoreKeeper"
            style="color: white"
        >
        </v-card>
      </v-empty-state>
    </v-card>

    <v-dialog
        v-model="viewDetails_dialogVisible"
        width="auto"
    >
      <v-card
          width="600"
          max-height="720"
          prepend-icon="mdi-update"
          title="查看项目功能点评估详情"
          class="background-dialog"
      >
        <p style="margin: 15px;">
          <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">项目名称：</v-label>
          <v-label style="font-size: 18px;">{{selectedProject.projectName}}</v-label>
        </p>
        <v-label style="font-size: 18px; font-weight: bolder; margin-left: 15px;">项目功能说明：</v-label>
        <div style="font-size: 17px; margin-left: 15px; margin-right: 30px;"
             v-html="selectedProject.functionDescription">
        </div>
        <p style="margin: 10px;">
          <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">未调整功能点数：</v-label>
          <v-label v-if="selectedProject.ufp==0" style="color: orangered;">尚未评估</v-label>
          <v-label v-else>{{selectedProject.ufp}}</v-label>
        </p>
        <p style="margin: 10px;">
          <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">功能点数调整因子：</v-label>
          <v-label v-if="selectedProject.fpAf==0" style="color: red;">尚未评估</v-label>
          <v-label v-else>{{selectedProject.fpAf}}</v-label>
        </p>
        <p style="margin: 10px;">
          <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">已调整功能点数：</v-label>
          <v-label v-if="selectedProject.dfp==0" style="color: red;">尚未评估</v-label>
          <v-label v-else>{{selectedProject.dfp}}</v-label>
        </p>

        <!-- 功能点评估详情标签页 -->
        <v-card>
          <v-tabs
              v-if="selectedFunctionList!=null || selectedFpAf!=null"
              v-model="currentTab"
              align-tabs="center"
              color="deep-purple-accent-4"
          >
            <v-tab key="ufp">未调整功能点数评估详情</v-tab>
            <v-tab key="fpAf">调整因子评估详情</v-tab>
          </v-tabs>

          <v-tabs-window v-model="currentTab" v-if="selectedFunctionList!=null || selectedFpAf!=null">
            <v-tabs-window-item
                key="ufp"
                style="padding: 15px;"
            >
              <div v-if="selectedFunctionList==null">
                <v-label style="margin: 10px; font-size: 16px; color: orangered">尚未评估</v-label>
              </div>
              <div v-else>
                <v-label style="margin-top: 10px;">项目子功能列表如下：</v-label>
                <div style="height: 150px; overflow-y: auto; overflow-x: hidden;">
                  <v-data-table
                      :items="selectedFunctionList"
                      :headers="functionTableHeaders"
                      hide-default-footer
                  >
                  </v-data-table>
                </div>
              </div>
            </v-tabs-window-item>

            <v-tabs-window-item
                key="fpAf"
                style="padding: 15px;"
            >
              <div v-if="selectedFpAf==null">
                <v-label style="margin: 10px; font-size: 18px; color: red">尚未评估</v-label>
              </div>
              <div v-else>
                <p style="">
                  <v-label style="font-weight: bold;">调整因子计算方法：</v-label>
                  <v-label v-if="selectedFpAf.methodType==1">GSC综合权值法</v-label>
                  <v-label v-if="selectedFpAf.methodType==2">规模变更调整因子法</v-label>
                </p>
                <div v-if="selectedFpAf.methodType==1">
                  <p>
                    <v-label style="font-weight: bold;">VAF：</v-label>
                    <v-label>{{selectedFpAf.vaf}}</v-label>
                  </p>
                  <p>
                    <v-label style="margin-top: 5px; font-weight: bold;">14项GSC权值：</v-label>
                  </p>
                  <div style="height: 120px; overflow-y: auto; overflow-x: hidden">
                    <div v-for="(item, index) in gscItems" style="margin-left: 15px;">
                        <v-label>{{item}}</v-label>
                        <v-label> : </v-label>
                        <v-label style="margin-left: 10px;">{{selectedFpAf.gscValues.charAt(index)}}</v-label>
                    </div>
                  </div>
                </div>
                <div v-if="selectedFpAf.methodType==2">
                  <v-label>规模变更调整因子：</v-label>
                  <v-label>{{selectedFpAf.sf}}</v-label>
                </div>
              </div>
            </v-tabs-window-item>
          </v-tabs-window>
        </v-card>

        <template v-slot:actions>
          <div slot="footer" style="align-content: center; margin-top: 10px; margin-left: auto; margin-right: auto;">
            <v-btn
                variant="outlined"
                prepend-icon="mdi-pencil"
                text="修改功能结构"
                @click="toFunctionManagement"
                style="margin-right: 30px; "
                class="custom-submit-btn"
                color="primary"
            ></v-btn>
            <v-btn
                variant="outlined"
                prepend-icon="mdi-pencil"
                text="修改调整因子"
                @click="toFpAfCompute"
                style="margin-right: 30px; "
                class="custom-submit-btn"
                color="primary"
            ></v-btn>
            <v-btn
                variant="outlined"
                prepend-icon="mdi-upload"
                text="提交评估结果"
                @click="openCommitConfirm"
                class="custom-submit-btn"
                color="primary"
            ></v-btn>
          </div>
        </template>
      </v-card>
    </v-dialog>

    <!--  提交项目确认框-->
    <v-dialog v-model="confirmCommit" max-width="350px">
      <v-alert
          color="warning"
          icon="$warning"
          title="警告"
          text="确认要提交当前功能点评估结果吗？"
      >
        <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
          <v-btn variant="text" @click="commitFpEvaluation">
            是
          </v-btn>
          <v-btn variant="text" @click="confirmCommit = false">
            否
          </v-btn>
        </div>
      </v-alert>
    </v-dialog>

<!--    <v-alert type="success" v-model="successMessageVisible" prominent closable-->
<!--             position="relative" :text="successMessage" density="compact"-->
<!--             style="max-width: 400px;" variant="plain"-->
<!--    ></v-alert>-->
    <v-dialog v-model="errorMessageVisible" max-width="250px">
      <v-alert
          :text="errorMessage"
          title="错误"
          type="error"
      ></v-alert>
    </v-dialog>
    <v-dialog v-model="successMessageVisible" max-width="250px">
        <v-alert
            :text="successMessage"
            title="成功"
            type="success"
        ></v-alert>
    </v-dialog>

  </div>
</template>

<script lang="ts">
import {defineComponent} from 'vue'
import Axios from 'axios'
import {type FpAfDetail, loadUser, type Project, type User} from "@/ClassLibrary/Util";
import { useRouter, useRoute } from 'vue-router'
import router from "@/components/Router";
import {FrameWorkColor} from "@/ClassLibrary/Theme";

// 携带cookie信息,保持session的一致性
Axios.defaults.withCredentials = true;

export default {
  computed: {
    FrameWorkColor() {
      return FrameWorkColor
    }
  },
  setup() {

  },
  mounted() {
    this.loadData();
  },
  data() {
    return {
      // 默认用户是null
      currentUser : null as User,
      projectList: [] as Project[],
      projectTableHeaders: [
        {title: "项目名称", key: "name", value: "projectName"},
        {title: "所属公司", key: "company", value: "belongCompany"},
        {title: "项目状态", key: "state"},
        {title: "调整前功能点数", key: "ufp", value: "ufp"},
        {title: "调整因子", key: "fpAf", value: "fpAf"},
        {title: "调整后功能点数",key: "dfp", value: "dfp"},
        {title: "操作",key: "actions"},
      ],
      selectedProject: null as Project,
      viewDetails_dialogVisible: false,
      selectedFunctionList: [] as Function[],
      selectedFpAf: null as FpAfDetail,

      functionTableHeaders: [
        {title: "子功能名称", key: "name", value: "functionName"},
        {title: "子功能类型", key: "type", value: "functionType"},
        {title: "子功能复杂度", key: "complexity", value: "complexity"},
        {title: "功能点数", key: "fp", value: "fp"},
      ],
      gscItems: [
        "数据通信",
        "分布式数据处理",
        "性能",
        "重度配置",
        "处理速率",
        "在线数据输入",
        "最终用户使用效率",
        "在线升级",
        "复杂处理",
        "可重用性",
        "易安装性",
        "易操作性",
        "多场所",
        "支持变更",
      ],
      successMessageVisible: false,
      successMessage: "",
      errorMessageVisible: false,
      errorMessage: "",
      currentTab: "",
      confirmCommit: false,

      tableSearch: "",
    }
  },

  methods: {
    loadData() {
      loadUser().then((user) => {
        if (user != null) {
          this.currentUser = user;
          this.loadProjects();
        }
        console.log(this.currentUser)
      });
    },
    loadProjects() {
        Axios.post("http://localhost:8080/project/listByEvaluator", {
          evaluatorName: this.currentUser.userName,
        }).then(res => {
          if (res.data.projectList != null) {
            this.projectList = res.data.projectList;
            console.log(this.projectList)
          }
          // else {
          //   Axios.post("http://localhost:8080/project/listAll").then((res2) => {
          //     this.projectList = res2.data.projectList;
          //   })
          // }
        });
    },
    viewAssessDetails(project: Project) {
      this.selectedProject = project;
      Axios.post("http://localhost:8080/function/listByProjectId", {
        projectId: this.selectedProject.projectId
      }).then(res => {
        this.selectedFunctionList = res.data.functionList;
        Axios.post("http://localhost:8080/fpAf/getByProjectId", {
          projectId: this.selectedProject.projectId
        }).then(res2 => {
          this.selectedFpAf = res2.data.fpAf;
          this.viewDetails_dialogVisible = true;
        })

      })

    },
    toFunctionManagement() {
      // Axios.post("http://localhost:8080/project/saveSession", {
      //   projectId: this.selectedProject.projectId
      // }).then((res) => {
      //   if (res.data.isOk) {
      //     // alert("保存成功！")
      //     router.push({path:"/ManageProjectFun"});
      //   }
      // })
      router.push({path:"/mainFrame/manageProjectFun", query:{projectId:this.selectedProject.projectId, projectName: this.selectedProject.projectName}});
    },
    toFpAfCompute() {
      router.push({path:"/mainFrame/computeFP", query:{projectId:this.selectedProject.projectId, projectName: this.selectedProject.projectName}});
    },
    commitFpEvaluation() {
      Axios.post("http://localhost:8080/project/commitFpEvaluation", {
        projectId: this.selectedProject.projectId
      }).then(res => {
        if (res.data.isOk) {
          this.showSuccessAlert("保存成功！")
          this.loadProjects();
          this.viewDetails_dialogVisible = false
        } else {
          this.showErrorAlert(res.data.msg)
        }
        this.confirmCommit = false;
      })
    },
    openCommitConfirm() {
      if (this.selectedProject.state > 2) {
        this.showErrorAlert("该项目已提交功能点评估，不能再次提交！")
        return;
      }
      this.confirmCommit = true;
    },
    showSuccessAlert(message: string) {
      this.successMessage = message;
      this.successMessageVisible = true;
      setTimeout(() => {
        this.successMessageVisible = false
      },2400)
    },
    showErrorAlert(message: string) {
      this.errorMessage = message;
      this.errorMessageVisible = true;

    },
    onLoad() {
      console.log("已滚动到底部")
    }
  }
}
</script>