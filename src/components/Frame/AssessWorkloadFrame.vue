<template>
    <v-container>
      <v-stepper v-model="step" :items="['Step 1', 'Step 2']">
        <template v-slot:item.1>
          <v-card title="软件因素调整因子计算" flat>
            <span>请选择当前项目规模</span>
            <v-select
              v-model="selectedPeriod"
              label="Select"
              :items="['项目立项', '项目招标', '项目早期', '项目中期', '项目完成']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择项目领域</span>
            <v-select
              v-model="selectedWorkArea"
              label="Select"
              :items="['企业级', '消费者级', '政府级', '特定行业级']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择项目应用类型</span>
            <v-select
              v-model="selectedWorkType"
              label="Select"
              :items="['业务处理', '应用集成', '科技', '多媒体', '智能信息', '系统', '通信控制', '流程控制']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择项目分布式处理（应用能够在各组成要素间传输数据）的需求</span>
            <v-select
              v-model="selectedCriteria1"
              label="Select"
              :items="['未明示对分布式处理的需求事项', '通过网络进行客户端/服务器及网络基础应用分布处理和传播', '在多个服务器及处理器上同时相互执行应用中的处理功能']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择项目性能（应答时间或处理率）的需求</span>
            <v-select
              v-model="selectedCriteria2"
              label="Select"
              :items="['没有明示对性能的特别需求事项及活动', '应答时间或处理率对高峰时间或所有业务时间都很重要，对连动系统结束处理时间有限制', '为满足性能需求事项，要求设计阶段进行性能分析，或在设计、开发阶段使用分析工具']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择项目可靠性（发生故障时的影响程度）的需求</span>
            <v-select
              v-model="selectedCriteria3"
              label="Select"
              :items="['没有明示对可靠性的特别需求事项或活动', '发生故障时可轻易修复，仅带来一定不便或经济损失', '发生故障时很难修复，造成重大经济损失或有生命危害']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择项目多重站点（支持不同硬件或软件环境）的需求</span>
            <v-select
              v-model="selectedCriteria4"
              label="Select"
              :items="['在相同用途的硬件或软件环境下运行', '在用途类似的硬件或软件环境下运行', '在不同用途的硬件或软件环境下运行']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
          </v-card>
        </template>
  
        <template v-slot:item.2>
          <v-card title="开发因素调整因子计算" flat>
            <span>请选择开发语言</span>
            <v-select
              v-model="selectedLanguage"
              label="Select"
              :items="['C语言及其它同级别语言', 'Java、C++、C#及其它同级别语言', 'PowerBuilder、ASP及其它同级别语言']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <span>请选择团队的相应开发经验</span>
            <v-select
              v-model="selectedExperience"
              label="Select"
              :items="['为本行业开发过类似项目', '为其他行业开发过类似项目，或为本行业开发过不同但相关的项目', '没有同类项目的背景']"
              :rules="[v => !!v || '选择内容不能为空']"
            ></v-select>
  
            <!-- 提交按钮 -->
            <v-btn 
              
              @click="handleSubmit" 
              color="primary" 
              :disabled="!isFormValid"
            >
              提交
            </v-btn>
          </v-card>
        </template>
      </v-stepper>
  
      <!-- 确认对话框 -->
      <v-dialog v-model="confirmDialog" max-width="500px">
        <v-card>
          <v-card-title class="headline">确认信息</v-card-title>
          <v-card-text>
            <div>
              <strong>项目规模:</strong> {{ selectedPeriod }}<br>
              <strong>项目领域:</strong> {{ selectedWorkArea }}<br>
              <strong>项目应用类型:</strong> {{ selectedWorkType }}<br>
              <strong>项目分布式处理需求:</strong> {{ selectedCriteria1 }}<br>
              <strong>项目性能需求:</strong> {{ selectedCriteria2 }}<br>
              <strong>项目可靠性需求:</strong> {{ selectedCriteria3 }}<br>
              <strong>项目多重站点需求:</strong> {{ selectedCriteria4 }}<br>
              <strong>开发语言:</strong> {{ selectedLanguage }}<br>
              <strong>开发经验:</strong> {{ selectedExperience }}<br>
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn @click="submitAndUpdateFactor" color="green">确认</v-btn>
            <v-btn @click="confirmDialog = false" color="orange">取消</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </template>
  
  <script lang="ts">
  import { SlowBuffer } from 'buffer';
  import Axios from 'axios'
  import { defineComponent } from 'vue';
   import router from "@/components/Router";
  
  export default defineComponent({
    data() {
      return {
        step: 1,
        selectedPeriod: null,
        selectedWorkArea: null,
        selectedWorkType: null,
        selectedCriteria1: null,
        selectedCriteria2: null,
        selectedCriteria3: null,
        selectedCriteria4: null,
        selectedLanguage: null,
        selectedExperience: null,
        confirmDialog: false, // 控制对话框的显示
        sf: null,
        bd: null,
        at: null,
        qr1: null,
        qr2: null,
        qr3: null,
        qr4: null,
        sl: null,
        dt: null,
        belongProject: null,
      
        save:{
          belongProjectId: 2,
          swf: 0.0,
          rdf: 0.0,
        }
      };
    },
     mounted() {
         this.save.belongProjectId = parseInt(router.currentRoute.value.query.belongProjectId);
         console.log(this.save.belongProjectId);
         Axios.post("http://localhost:8080/project/getById", {
          projectId: this.save.belongProjectId
         }).then(res => {
              if(res.data.project != null){
                this.belongProject = res.data.project;
              }
         })
     },
    computed: {
      // 检查步骤1和步骤2中是否所有选择框都有效
      isFormValid() {
        return (
          this.selectedPeriod &&
          this.selectedWorkArea &&
          this.selectedWorkType &&
          this.selectedCriteria1 &&
          this.selectedCriteria2 &&
          this.selectedCriteria3 &&
          this.selectedCriteria4 &&
          this.selectedLanguage &&
          this.selectedExperience
        );
      },
      qr(){
        return ((this.qr1 + this.qr2 + this.qr3 + this.qr4) * 0.025) + 1;
      },
      swf(){
        return this.sf * this.bd * this.at * this.qr;
      },
      rdf(){
        return this.sl * this.dt;
      }
    },
    methods: {
      handleSubmit() {
        if (this.isFormValid) {
          this.confirmDialog = true; // 打开确认对话框
        } else {
          alert('请确保所有字段都已填写。');
        }
      },
      submit() {
        this.save.swf = this.swf;
        this.save.rdf = this.rdf;
        Axios.post("http://localhost:8080/ae/create", this.save).then(res => {
            if (res.data.isOk == true) {
                alert(res.data.msg)
            }
        })
  
        // 处理提交逻辑，比如发送请求等
        alert('提交成功！');
        this.confirmDialog = false; // 关闭对话框
  
        // 跳转页面
        this.$router.push({ 
            path: '/mainFrame/aeCalculate', 
            query: {
                sf: this.sf,
                bd: this.bd,
                at: this.at,
                qr: this.qr,
                sl: this.sl,
                dt: this.dt,
                swf: this.swf,
                rdf: this.rdf,
                s: this.belongProject.dfp,
                projectId: this.save.belongProjectId
            }
        });
      },
      submitAndUpdateFactor() {
        this.updateFactor();
        this.submit();
        
      },
      updateFactor() {
        console.log(1111)
        // 根据所选项更新因子值
        // 项目规模
        switch (this.selectedPeriod) {
          case '项目立项':
            this.sf = 2.00;
            break;
          case '项目招标':
            this.sf = 1.50;
            break;
          case '项目早期':
            this.sf = 1.26;
            break;
          case '项目中期':
            this.sf = 1.26;
            break;
          case '项目完成':
            this.sf = 1.00;
            break;
          default:
            this.sf = null;
        }
        //项目领域
        switch (this.selectedWorkArea) {
          case '企业级':
            this.bd = 1.5;
            break;
          case '消费者级':
            this.bd = 1.3;
            break;
          case '政府级':
            this.bd = 1.1;
            break;
          case '特定行业级':
            this.bd = 1;
            break;
          default:
            this.bd = null;
        }
  
        //
        switch (this.selectedWorkType) {
          case '业务处理':
            this.at = 1;
            break;
          case '应用集成':
            this.at = 1.2;
            break;
          case '科技':
            this.at = 1.2;
            break;
          case '多媒体':
            this.at = 1.3;
            break;
          case '智能信息':
            this.at = 1.7;
            break;
          case '系统':
            this.at = 1.7;
            break;
          case '通信控制':
            this.at = 1.9;
            break;
          case '流程控制':
            this.at = 2;
            break;
          default:
            this.at = null;
        }
  
        //
        switch (this.selectedCriteria1) {
          case '未明示对分布式处理的需求事项':
            this.qr1 = -1;
            break;
          case '通过网络进行客户端/服务器及网络基础应用分布处理和传播':
            this.qr1 = 0;
            break;
          case '在多个服务器及处理器上同时相互执行应用中的处理功能':
            this.qr1 = 1;
            break;
          default:
            this.qr1 = null;
        }
  
        //
        switch (this.selectedCriteria2) {
          case '没有明示对性能的特别需求事项及活动':
            this.qr2 = -1;
            break;
          case '应答时间或处理率对高峰时间或所有业务时间都很重要，对连动系统结束处理时间有限制':
            this.qr2 = 0;
            break;
          case '为满足性能需求事项，要求设计阶段进行性能分析，或在设计、开发阶段使用分析工具':
            this.qr2 = 1;
            break;
          default:
            this.qr2 = null;
        }
  
        //
        switch (this.selectedCriteria3) {
          case '没有明示对可靠性的特别需求事项或活动':
            this.qr3 = -1;
            break;
          case '发生故障时可轻易修复，仅带来一定不便或经济损失':
            this.qr3 = 0;
            break;
          case '发生故障时很难修复，造成重大经济损失或有生命危害':
            this.qr3 = 1;
            break;
          default:
            this.qr3 = null;
        }
  
        //
        switch (this.selectedCriteria4) {
          case '在相同用途的硬件或软件环境下运行':
            this.qr4 = -1;
            break;
          case '在用途类似的硬件或软件环境下运行':
            this.qr4 = 0;
            break;
          case '在不同用途的硬件或软件环境下运行':
            this.qr4 = 1;
            break;
          default:
            this.qr4 = null;
        }
  
        //
        switch (this.selectedLanguage) {
          case 'C语言及其它同级别语言':
            this.sl = 1.5;
            break;
          case 'Java、C++、C#及其它同级别语言':
            this.sl = 1;
            break;
          case 'PowerBuilder、ASP及其它同级别语言':
            this.sl = 0.6;
            break;
          default:
            this.sl = null;
        }
  
        //
        switch (this.selectedExperience) {
          case '为本行业开发过类似项目':
            this.dt = 0.8;
            break;
          case '为其他行业开发过类似项目，或为本行业开发过不同但相关的项目':
            this.dt = 1;
            break;
          case '没有同类项目的背景':
            this.dt = 1.2;
            break;
          default:
            this.dt = null;
        }
  
        console.log("sf: ", this.sf);
        console.log("bd: ", this.bd);
        console.log("at: ", this.at);
        console.log("qr1: ", this.qr1);
        console.log("qr2: ", this.qr2);
        console.log("qr3: ", this.qr3);
        console.log("qr4: ", this.qr4);
        console.log("sl: ", this.sl);
        console.log("dt: ", this.dt);
        console.log("qr: ", this.qr);
        console.log("swf: ", this.swf);
        console.log("rdf: ", this.rdf);
  
      }
    }
  });
  </script>
  
  <style>
  /* 在此添加样式 */
  </style>