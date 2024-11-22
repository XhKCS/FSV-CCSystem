<script lang="ts">
import {defineComponent} from 'vue'
import axios from 'axios'
import { onMounted } from 'vue';
import { reactive } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { email, required } from '@vuelidate/validators'
import mitt from "mitt";
import router from "@/components/Router";
import Axios from "axios";
import {FrameWorkColor} from "@/ClassLibrary/Theme";
import {loadUser, type Project, type User} from "@/ClassLibrary/Util";
Axios.defaults.withCredentials = true

const emitter = mitt()
export default defineComponent({
  name: "ProjectManagement",
  computed: {
    FrameWorkColor() {
      return FrameWorkColor
    }
  },
  data () {
    return {
      AddFormVisible: false,    //添加表单可见性
      confirmClose: false,  //关闭表单提示框可见性
      confirmCommit: false,
      confirmUpdate: false,
      updateConfirmCloseVisible: false,
      errorAddMessageVisible: false,
      successMessageVisible: false,
      warningMessageVisible: false,
      updateAndCommitProjectVisible: false,
      editFormVisible: false,
      deleteProjectConfirmVisible: false,
      errorAddMessage: '',
      successMessage: '',
      warningMessage: '',
      selectedProject: null,
      editForm: {} as Project,
      evaluatorList:[],

      // testUser:{
      //   belongCompany: "腾讯",
      // },
      currentUser: null as User,

      headers: [
        {
          align: 'start',
          key: 'projectId',
          sortable: false,
          title: '项目ID',
        },
        { key: 'projectName', title: '项目名称' },
        { key: 'belongCompany', title: '所属公司' },
        { key: 'evaluatorName', title: '评估师' },
        { key: 'functionDescription', title: '项目描述' },
        { key: 'createTime', title: '创建日期' },
        { key: 'state', title: '状态'},
        { key: 'actions', title: '操作', sortable: false},
      ],
      projects: [] as Project[],
      newProject: {
        projectName: '',
        evaluatorName: '',
        functionDescription: '',
      },
      validations() {
        return {
          newProject: {
            projectName: { required },
            evaluatorName: { required },
            functionDescription: { required },
          },
        };
      },
      computed: {
        v$() {
          return useVuelidate(this.validations, this.newProject);
        },
      },

    }
  },
  methods: {
    showProjectData(){
      loadUser().then(user => {
        if (user != null) {
          this.currentUser = user;
          axios.post("http://localhost:8080/project/listByCompany", {
            belongCompany: this.currentUser.belongCompany
          }).then(res=>{
            if(res.data.msg === "查询成功"){
              this.projects = res.data.projectList;
              console.log(this.projects);
            }else{
              console.log("查询失败");
            }
          });
          axios.post("http://localhost:8080/user/listEvaluatorsByCompany", {
            belongCompany: this.currentUser.belongCompany
          }).then(res=>{
            this.evaluatorList = res.data.userList;
            console.log(this.evaluatorList);
            console.log(res.data.msg);
          })
        }
      });
    },
    getStatusText(statusCode: number) {
      const statusMap = {
        1: "基本信息待提交",
        2: "功能点待评估",
        3: "综合造价待评估",
        4: "综合造价评估完成"
      };
      return statusMap[statusCode] || "未知状态";
    },
    saveProject(){
      if(this.newProject.projectName === '' || this.newProject.evaluatorName === '' || this.newProject.functionDescription === ''){
        this.errorAddMessage = "不能有信息为空";
        this.errorAddMessageVisible = true;
      }else{
        axios.post("http://localhost:8080/project/create", this.newProject).then(res=>{
          if(res.data.isOk === true){
            this.successMessage = res.data.msg;
            this.successMessageVisible = true;
            this.AddFormVisible = false;
            this.newProject = {
              projectName: '',
              evaluatorName: '',
              functionDescription: '',
            };
            this.showProjectData();
          }else{
            this.errorAddMessage = res.data.msg;
            this.errorAddMessageVisible = true;
          }
        })
      }
    },
    openCommitConfirm(item){
      this.selectedProject = item;
      this.confirmCommit = true;
    },
    commitProject(){
      axios.post("http://localhost:8080/project/commitBasicInfo", this.selectedProject).then(res=>{
        if(res.data.isOk === true){
          this.successMessage = res.data.msg;
          this.successMessageVisible = true;
          this.showProjectData();
        }else{
          this.errorAddMessage = res.data.msg;
          this.errorAddMessageVisible = true;
        }
        this.confirmCommit = false;
      })
    },
    updateProject(){
      axios.post("http://localhost:8080/project/updateBasicInfo", this.editForm).then(res=>{
        if(res.data.isOk === true){
          this.successMessage = res.data.msg;
          this.successMessageVisible = true;
          this.confirmUpdate = false;
          this.editFormVisible = false;
          this.showProjectData();
        }else{
          this.errorAddMessage = res.data.msg;
          this.errorAddMessageVisible = true;
        }
      })
    },
    updateAndCommitProject(){
      axios.post("http://localhost:8080/project/updateBasicInfo", this.editForm).then(res=>{
        if(res.data.isOk === true){
          axios.post("http://localhost:8080/project/commitBasicInfo", this.editForm).then(res=>{
            if(res.data.isOk === true){
              this.successMessage = res.data.msg;
              this.successMessageVisible = true;
              this.editFormVisible = false;
              this.updateAndCommitProjectVisible = false;
              this.showProjectData();
            }else{
              this.errorAddMessage = res.data.msg;
              this.errorAddMessageVisible = true;
            }
          })
          this.showProjectData();
        }else{
          this.errorAddMessage = res.data.msg;
          this.errorAddMessageVisible = true;
        }
      })
    },
    showProjectEdit(item){
      this.editForm = {...item};
      if(this.editForm.state === 1){
        this.editFormVisible = true;
      }else{
        this.errorAddMessage = "项目已提交，无法进行修改！"
        this.errorAddMessageVisible = true;
      }
    },
    closeAddForm(){
      this.confirmClose = true;
    },
    confirmCloseAddForm(){
      this.confirmClose = false;
      this.AddFormVisible = false;
      this.newProject = {
        projectName: '',
        evaluatorName: '',
        functionDescription: '',
      };
    },
    confirmCloseUpdateForm(){
      this.updateConfirmCloseVisible = false;
      this.editFormVisible = false;
    },
    cancelCloseAddForm(){
      this.confirmClose = false;
    },
    confirmDeleteProject(item){
      this.selectedProject = item;
      if(this.selectedProject.state === 1){
        this.deleteProjectConfirmVisible = true;
      }else{
        this.errorAddMessage = "项目已提交，无法进行删除！"
        this.errorAddMessageVisible = true;
      }
    },
    deleteProject(){
      axios.post("http://localhost:8080/project/deleteById", this.selectedProject).then(res=>{
        if(res.data.isOk === true){
          this.successMessage = res.data.msg;
          this.deleteProjectConfirmVisible = false;
          this.successMessageVisible = true;
          this.showProjectData();
        }else{
          this.errorAddMessage = res.data.msg;
          this.errorAddMessageVisible = true;
        }
      })
    }

  },
  mounted(){
    this.showProjectData();
  }

})

</script>

<template>
  <div class="project-management-container">
    <h1 class="page-title">项目管理</h1>
    <div class="add-button-container">
      <!-- 添加按钮 -->
      <v-btn prepend-icon="mdi-plus" class="mb-4" color="#cadefc" style="color: white" @click="AddFormVisible = true">
        添加项目
      </v-btn>
    </div>
    <!-- 项目信息表格 -->
    <v-card title="项目列表" class="project-table" flat>
      <v-data-table
          :headers="headers"
          :items="projects"
          item-value="projectId"
      >
        <!-- 自定义状态列 -->
        <template v-slot:item.state="{ item }">
          {{ getStatusText(item.state) }}
        </template>
        <!-- 防止内容过长，用卡片展示 -->
        <template v-slot:item.functionDescription="{ item }">
          <v-card style="max-width: 450px; margin: 0;" :text="item.functionDescription" variant="flat">
          </v-card>
        </template>
        <!-- 自定义操作列 -->
        <template v-slot:item.actions="{ item }">
          <td class="actions">
            <!-- 编辑按钮 -->
            <v-btn
                variant="plain"
                color="primary"
                prepend-icon="mdi-pencil"
                @click="showProjectEdit(item)"
            >
              修改
            </v-btn>
            <!-- 提交按钮 -->
            <v-btn
                variant="plain"
                color="secondary"
                prepend-icon="mdi-upload"
                @click="openCommitConfirm(item)"
            >
              提交
            </v-btn>
            <!-- 删除按钮 -->
            <v-btn
                variant="plain"
                color="error"
                prepend-icon="mdi-trash-can"
                @click="confirmDeleteProject(item)"
            >
              删除
            </v-btn>
          </td>
        </template>
      </v-data-table>
    </v-card>

  </div>

<!--  添加项目表单-->
  <v-dialog v-model="AddFormVisible" max-width="500px">
    <v-card class="background-addForm">
      <v-card-title>添加项目</v-card-title>
      <v-card-text>
        <v-form>
          <v-text-field
              v-model="newProject.projectName"
              label="项目名称"
              required
          ></v-text-field>
          <v-select
              label="评估师"
              :items="evaluatorList.map(evaluator => evaluator.userName)"
              v-model="newProject.evaluatorName"
          ></v-select>
          <v-textarea
              v-model="newProject.functionDescription"
              label="项目描述"
              required
          ></v-textarea>
        </v-form>
      </v-card-text>
      <div class="button-container">
        <v-btn :color="FrameWorkColor.BlackShoreKeeper" class="custom-submit-btn" style="width: 300px; color: white" @click="saveProject">保存</v-btn>
        <v-btn :color="FrameWorkColor.Waring" class="custom-cancel-btn" style="width: 300px; color: white" @click="closeAddForm">取消</v-btn>
      </div>
    </v-card>
  </v-dialog>

  <!--  修改项目表单-->
  <v-dialog v-model="editFormVisible" max-width="500px">
    <v-card class="background-addForm">
      <v-card-title>修改项目</v-card-title>
      <v-card-text>
        <v-form>
          <v-text-field
              v-model="editForm.projectName"
              label="项目名称"
              required
          ></v-text-field>
          <v-select
              label="评估师"
              :items="evaluatorList.map(evaluator => evaluator.userName)"
              v-model="editForm.evaluatorName"
          ></v-select>
          <v-textarea
              v-model="editForm.functionDescription"
              label="项目描述"
              required
          ></v-textarea>
        </v-form>
      </v-card-text>
      <div class="button-container">
        <v-btn :color="FrameWorkColor.BlackShoreKeeper" class="custom-submit-btn" style="width: 300px; color: white" @click="confirmUpdate = true">修改并保存</v-btn>
        <v-btn :color="FrameWorkColor.Dangerous" class="custom-reset-btn" style="width: 300px; color: white" @click="updateAndCommitProjectVisible = true">修改并提交</v-btn>
        <v-btn :color="FrameWorkColor.Waring" class="custom-cancel-btn" style="width: 300px; color: white" @click="updateConfirmCloseVisible = true">取消</v-btn>
      </div>
    </v-card>
  </v-dialog>

  <v-dialog v-model="confirmClose" max-width="250px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="警告"
        text="确认关闭吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="confirmCloseAddForm">
          是
        </v-btn>
        <v-btn variant="text" @click="cancelCloseAddForm">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

  <v-dialog v-model="updateConfirmCloseVisible" max-width="250px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="警告"
        text="确认关闭吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="confirmCloseUpdateForm">
          是
        </v-btn>
        <v-btn variant="text" @click="updateConfirmCloseVisible = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

<!--  提交项目确认框-->
  <v-dialog v-model="confirmCommit" max-width="350px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="警告"
        text="提交后将无法修改项目信息，确认要提交吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="commitProject">
          是
        </v-btn>
        <v-btn variant="text" @click="confirmCommit = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

<!--  修改项目提示框-->
  <v-dialog v-model="confirmUpdate" max-width="350px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="提示"
        text="确认要修改吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="updateProject">
          是
        </v-btn>
        <v-btn variant="text" @click="confirmUpdate = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

  <!--  修改并提交项目确认框-->
  <v-dialog v-model="updateAndCommitProjectVisible" max-width="350px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="警告"
        text="提交后将无法修改项目信息，确认要提交吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="updateAndCommitProject">
          是
        </v-btn>
        <v-btn variant="text" @click="updateAndCommitProjectVisible = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

<!--  删除项目确认框-->
  <v-dialog v-model="deleteProjectConfirmVisible" max-width="350px">
    <v-alert
        :color="FrameWorkColor.Dangerous"
        icon="$warning"
        title="警告"
        text="确认删除此项目吗？"
        style="color:white"
    >
      <div class="custom-close-btn" style="display: flex; justify-content: space-between;">
        <v-btn variant="text" @click="deleteProject">
          是
        </v-btn>
        <v-btn variant="text" @click="deleteProjectConfirmVisible = false">
          否
        </v-btn>
      </div>
    </v-alert>
  </v-dialog>

  <v-dialog v-model="errorAddMessageVisible" max-width="250px">
    <v-alert
        :text="errorAddMessage"
        title="错误"
        type="error"
        :color="FrameWorkColor.Waring"
        style="color:white"
    ></v-alert>
  </v-dialog>
  <v-dialog v-model="successMessageVisible" max-width="250px">
    <v-alert
        :text="successMessage"
        title="成功"
        type="success"
        :color="FrameWorkColor.Success"
        style="color:white"
    ></v-alert>
  </v-dialog>



</template>

<style scoped>
.custom-background {
  background-color: #e3fdfd;
  border-radius: 8px;       /* 可选，调整圆角 */
}
.button-container {
  display: flex;           /* 使用 Flexbox 布局 */
  flex-direction: column;
  align-items: center;
  gap: 16px;               /* 设置按钮之间的距离 */
  margin-top: 16px;        /* 按钮容器与其他内容的间距 */
}
.custom-submit-btn {
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.custom-reset-btn{
  background-color: #fce38a; /* 背景颜色 */
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.custom-cancel-btn{
  color: white;             /* 字体颜色 */
  border-radius: 4px;       /* 圆角样式 */
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.2); /* 可选的阴影效果 */
}
.background-addForm{
  background-image: linear-gradient(-225deg, #FFFEFF 0%, #E1DBE9 100%);
  padding: 20px; /* 添加适当的内边距 */
}
.project-management-container {
  padding: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  text-align: center;
}

.add-button-container {
  margin-bottom: 20px;
  display: flex;
  justify-content: flex-end;
}

.project-table {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

</style>