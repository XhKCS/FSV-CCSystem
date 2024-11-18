<style scoped>

</style>

<template>
  <div style="width: 85%; margin: 0 auto;"
    class="main-container">
    <h3 style="text-align: center;">AssessProjectManagement</h3>
<!--    <v-btn prepend-icon="$vuetify" variant="outlined"-->
<!--      style="margin-left: 10px;">-->
<!--      新增项目-->
<!--    </v-btn>-->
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
              text="评估详情"
          >
          </v-btn>
        </template>
      </v-data-table>

      <v-dialog
          v-model="viewDetails_dialogVisible"
          width="auto"
      >
        <v-card
            max-width="500"
            prepend-icon="mdi-update"
            title="查看项目评估详情"
        >
          <p style="margin: 15px;">
            <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">项目名称：</v-label>
            <v-label style="font-size: 18px;">{{selectedProject.projectName}}</v-label>
          </p>
          <v-label style="font-size: 18px; font-weight: bolder; margin-left: 15px;">项目功能说明：</v-label>
          <div style="font-size: 17px; margin-left: 15px; margin-right: 30px;"
               v-html="selectedProject.functionDescription">
          </div>
          <p style="margin: 15px;">
            <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">未调整功能点数：</v-label>
            <v-label v-if="selectedProject.ufp==0">尚未评估</v-label>
            <v-label v-else>{{selectedProject.ufp}}</v-label>
          </p>
          <p style="margin: 15px;">
            <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">功能点数调整因子：</v-label>
            <v-label v-if="selectedProject.fpAf==0">尚未评估</v-label>
            <v-label v-else>{{selectedProject.fpAf}}</v-label>
          </p>
          <p style="margin: 15px;">
            <v-label style="font-size: 18px; font-weight: bolder; margin-right: 15px;">已调整功能点数：</v-label>
            <v-label v-if="selectedProject.dfp==0">尚未评估</v-label>
            <v-label v-else>{{selectedProject.dfp}}</v-label>
          </p>

          <template v-slot:actions>
            <div slot="footer" style="align-content: center; margin-top: 10px;">
              <v-btn
                  variant="outlined"
                  text="修改评估"
                  @click="toFunctionManagement"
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
    </v-card>
  </div>

</template>

<script lang="ts">
import {defineComponent} from 'vue'
import Axios from 'axios'
import {loadUser, type Project, type User} from "@/ClassLibrary/Util";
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
        {title: "项目功能描述", key: "description", value: "functionDescription"},
        {title: "项目状态", key: "state"},
        {title: "调整前功能点数", key: "ufp", value: "ufp"},
        {title: "调整因子", key: "fpAf", value: "fpAf"},
        {title: "调整后功能点数",key: "dfp", value: "dfp"},
        {title: "操作",key: "actions"},
      ],
      selectedProject: {} as Project,
      viewDetails_dialogVisible: false,

      tableSearch: "",
      multipleSelected: [],
    }
  },

  methods: {
    loadData() {
      loadUser().then((user) => {
        // console.log(user)
        if (user != null) {
          this.currentUser = user;
        }
        this.loadProjects();
      });
      // console.log(this.currentUser);
    },
    loadProjects() {
        Axios.post("http://127.0.0.1:8080/project/listByEvaluator", {
          evaluatorName: this.currentUser.userName,
        }).then(res => {
          if (res.data.projectList != null) {
            this.projectList = res.data.projectList;
          }
          else {
            Axios.post("http://127.0.0.1:8080/project/listAll").then((res2) => {
              this.projectList = res2.data.projectList;
            })
          }
        });
    },
    viewAssessDetails(project: Project) {
      this.selectedProject = project;
      this.viewDetails_dialogVisible = true;
    },
    toFunctionManagement() {
      // Axios.post("http://127.0.0.1:8080/project/saveSession", {
      //   projectId: this.selectedProject.projectId
      // }).then((res) => {
      //   if (res.data.isOk) {
      //     // alert("保存成功！")
      //     router.push({path:"/ManageProjectFun"});
      //   }
      // })
      router.push({path:"/ManageProjectFun", query:{projectId:this.selectedProject.projectId}});
    },
    commitFpEvaluation() {
      Axios.post("http://127.0.0.1:8080/project/commitFpEvaluation", {
        projectId: this.selectedProject.projectId
      }).then(res => {
        if (res.data.isOk) {
          alert("提交成功")
          this.loadProjects();
          this.viewDetails_dialogVisible = false
        } else {
          alert(res.data.msg)
        }
      })
    },
  }
}
</script>