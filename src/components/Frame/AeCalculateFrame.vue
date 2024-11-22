<template>
    <v-container>
      <v-row>
        <v-col class="text-center mt-4">
          <h1><strong>调整因子明细及工作量估算</strong></h1>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>规模调整因子:</strong> {{ sf }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>业务领域调整因子:</strong> {{ bd }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>应用类型调整因子:</strong> {{ at }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>质量特性因子:</strong> {{ qr }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>开发语言调整因子:</strong> {{ sl }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>开发团队背景因子:</strong> {{ dt }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>软件因素调整因子:</strong> {{ swf }}
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="6" class="d-flex justify-center">
          <v-card class="ma-2" elevation="4" width="100%">
            <v-card-text class="text-center">
              <strong>开发因素调整因子:</strong> {{ rdf }}
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
      <v-row>
        <v-col class="text-center mt-4">
          取PDR值为6.96，得到工作量估算结果为：{{ ae }}
        </v-col>
      </v-row>

      <v-btn 
              
              @click="back" 
              color="primary" 
            >
              提交
            </v-btn>

    </v-container>
  </template>
  
  <script lang="ts">
  import { defineComponent } from 'vue'
  import Axios from 'axios'
  
  export default defineComponent({
    computed: {
      sf() {
        return this.$route.query.sf;
      },
      bd() {
        return this.$route.query.bd;
      },
      at() {
        return this.$route.query.at;
      },
      qr() {
        return this.$route.query.qr;
      },
      sl() {
        return this.$route.query.sl;
      },
      dt() {
        return this.$route.query.dt;
      },
      swf() {
        return this.$route.query.swf;
      },
      rdf() {
        return this.$route.query.rdf;
      },
      s() {
        return this.$route.query.s;
      },
      ae() {
        return this.s * this.swf * this.rdf * 6.96 * 0.125;
      },
      projectId(){
        return this.$route.query.projectId;
      }
    },
    methods: {
        back(){
            console.log("ae:", this.s * this.swf * this.rdf * 6.96 * 0.125);
            const ae = this.s * this.swf * this.rdf * 6.96 * 0.125;
            console.log("ae:", ae);
            Axios.post("http://localhost:8080/ae/inputAE",  {
                ae: ae,
                projectId: this.projectId
            }).then(res => {
            if (res.data.isOk == true) {
                console.log(res.data)
                alert(res.data.msg)
            }
        })
            this.$router.go(-1);
            this.$router.go(-1);
        }
    },
    data() {
        return {
            project: null,
        }
    }
  });
  </script>
  
  <style>
  /* 在此添加样式 */
  </style>
  