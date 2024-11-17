<style scoped>

</style>

<template>
  <p>AssessProjectManagement</p>
  <p>{{projectList[0].projectName }}</p>
  <p>{{projectList[0].functionDescription }}</p>
</template>

<script lang="ts">
import {defineComponent} from 'vue'
import axios from 'axios'
import {loadUser, type Project, type User} from "@/ClassLibrary/Util";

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
        "userName": "Test"
      } as User,
      projectList: [] as Project[],

    }
  },

  methods: {
    loadData() {
      console.log(this.currentUser);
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
            // console.log(this.projectList);
          }
          else {
            axios.post("http://localhost:8080/project/listAll").then((res2) => {
              this.projectList = res2.data.projectList;
              console.log(this.projectList);
            })
          }
        })
      })
    },

  }
}
</script>