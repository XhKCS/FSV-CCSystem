<style scoped>

</style>

<template>
  <div style="width: 85%; margin: 0 auto;"
    class="main-container">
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
                    v-model="multipleSelected"
                    height="500"
      >
        <template v-slot:item.state="{ item }">
          <div v-if="item.state==2">待评估</div>
          <div v-if="item.state==3">已评估</div>
        </template>

        <template v-slot:item.actions="{ item }" >
          <v-btn  variant="text"
              style="width: min-content; font-size: 14px;
              margin-left: -10px; color: blue"
              @click="viewAssessDetails(item)"
              text="查看评估详情"
          >
          </v-btn>
        </template>
      </v-data-table>
    </v-card>

    <v-dialog
        v-model="viewDetails_dialogVisible"
        width="auto"
    >
      <v-card
          max-width="700"
          max-height="700"
          prepend-icon="mdi-update"
          title="查看项目功能点评估详情"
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
          <v-label v-if="selectedProject.ufp==0" style="color: red;">尚未评估</v-label>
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

        <!-- 详情标签页 -->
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
                <v-label style="margin: 10px; font-size: 18px; color: red">尚未评估</v-label>
              </div>
              <div v-else>
                <v-label style="margin-top: 10px;">项目子功能列表如下：</v-label>
                <v-data-table
                    :items="selectedFunctionList"
                    :headers="functionTableHeaders"
                    hide-default-footer
                >
                </v-data-table>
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
                  <v-infinite-scroll max-height="200">
                    <div v-for="(item, index) in gscItems" style="margin-left: 15px;">
                        <v-label>{{item}}</v-label>
                        <v-label> : </v-label>
                        <v-label style="margin-left: 10px;">{{selectedFpAf.gscValues.charAt(index)}}</v-label>
                    </div>
                  </v-infinite-scroll>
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
          <div slot="footer" style="align-content: center; margin-top: 10px;">
            <v-btn
                variant="outlined"
                text="修改功能结构评估"
                @click="toFunctionManagement"
                style="margin-right: 30px;"
            ></v-btn>
            <v-btn
                variant="outlined"
                text="修改调整因子评估"
                @click="toFpAfCompute"
                style="margin-right: 30px;"
            ></v-btn>
            <v-btn
                variant="outlined"
                text="提交评估结果"
                @click="commitFpEvaluation"
                style="margin-right: 170px;"
            ></v-btn>
          </div>
        </template>
      </v-card>
    </v-dialog>

    <v-alert type="success" v-model="isShowSuccessAlert" prominent closable
             position="relative"  :text="alertSuccessMessage" density="compact"
             style="max-width: 400px;" variant="plain"
    >
    </v-alert>
    <v-alert type="error" v-model="isShowErrorAlert" prominent closable
             position="relative" :text="alertErrorMessage" density="compact"
             style="max-width: 400px;" variant="text"
    >
    </v-alert>


  </div>
</template>

<script lang="ts">
import {defineComponent} from 'vue'
import Axios from 'axios'
import {type FpAfDetail, loadUser, type Project, type User} from "@/ClassLibrary/Util";
import { useRouter, useRoute } from 'vue-router'
import router from "@/components/Router";
// const router = useRouter()
const route = useRoute()

// 携带cookie信息,保持session的一致性
Axios.defaults.withCredentials = true;

export default {
  setup() {

  },
  mounted() {
    this.loadData();
  },
  data() {
    return {
      currentUser : {
        userName: "李四",
        userType: 2,
        belongCompany: "腾讯",

      } as User,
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
      selectedProject: {} as Project,
      viewDetails_dialogVisible: false,
      selectedFunctionList: [] as Function[],
      selectedFpAf: {} as FpAfDetail,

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
      isShowSuccessAlert: false,
      alertSuccessMessage: "",
      isShowErrorAlert: false,
      alertErrorMessage: "",
      currentTab: "",
      tableSearch: "",
      multipleSelected: [],
    }
  },

  methods: {
    loadData() {
      loadUser().then((user) => {
        if (user != null) {
          this.currentUser = user;
        }
        this.loadProjects();
      });
    },
    loadProjects() {
        Axios.post("http://localhost:8080/project/listByEvaluator", {
          evaluatorName: this.currentUser.userName,
        }).then(res => {
          if (res.data.projectList != null) {
            this.projectList = res.data.projectList;
          }
          else {
            Axios.post("http://localhost:8080/project/listAll").then((res2) => {
              this.projectList = res2.data.projectList;
            })
          }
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
      router.push({path:"/manageProjectFun", query:{projectId:this.selectedProject.projectId, projectName: this.selectedProject.projectName}});
    },
    toFpAfCompute() {
      router.push({path:"/computeFP", query:{projectId:this.selectedProject.projectId, projectName: this.selectedProject.projectName}});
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
      })
    },
    showSuccessAlert(message: string) {
      this.alertSuccessMessage = message;
      this.isShowSuccessAlert = true;
      setTimeout(() => {
        this.isShowSuccessAlert = false
      },1500)
    },
    showErrorAlert(message: string) {
      this.alertErrorMessage = message;
      this.isShowErrorAlert = true;

    },
  }
}
</script>