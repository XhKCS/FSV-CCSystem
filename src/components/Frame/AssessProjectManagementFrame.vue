<style scoped>

</style>

<template>
  <div style="width: 85%; margin: 0 auto;"
    class="main-container">
    <h3 style="text-align: center;">AssessProjectManagement</h3>
    <v-btn prepend-icon="$vuetify" variant="outlined"
      style="margin-left: 10px;">
      新增项目
    </v-btn>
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
                    v-model="selected"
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
                @click="toFunctionManagement(item)">
            去评估
          </v-btn>
        </template>
      </v-data-table>
    </v-card>
  </div>

</template>

<script lang="ts">
import {defineComponent} from 'vue'
import axios from 'axios'
import {loadUser, type Project, type User} from "@/ClassLibrary/Util";
import router from "@/components/Router";

axios.default.withCredentials = true;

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
      tableSearch: "",
      selected: [],
    }
  },

  methods: {
    loadData() {
      console.log(this.currentUser);
      loadUser().then((user) => {
        console.log(user)
        if (user != null) {
          this.currentUser = user;
        }
        console.log(this.currentUser);
        axios.post("http://localhost:8080/project/listByEvaluator", {
          evaluatorName: this.currentUser.userName,
        }).then(res => {
          if (res.data.projectList != null) {
            this.projectList = res.data.projectList;
            console.log(this.projectList);
          }
          else {
            axios.post("http://localhost:8080/project/listAll").then((res2) => {
              this.projectList = res2.data.projectList;
              // console.log(this.projectList);
            })
          }
        })
      })
    },
    toFunctionManagement(project: Project) {
      axios.post("http://localhost:8080/project/saveSession", {
        projectId: project.projectId
      }).then((res) => {
        if (res.data.isOk) {
          alert("保存成功！")
          router.push({path:"/ManageProjectFun"})
        }
      })
    },

  }
}
</script>