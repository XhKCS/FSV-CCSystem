import { createMemoryHistory, createRouter, createWebHashHistory } from 'vue-router'
import GreetingFrame from "@/components/Frame/GreetingFrame.vue";
import ManageProjectFunctionFrame from "@/components/Frame/ManageProjectFunctionFrame.vue";
import ComputeFrame from "@/components/Frame/ComputeFrame.vue";
import AssessProjectManagementFrame from "@/components/Frame/AssessProjectManagementFrame.vue";
import ProjectManagement from "@/components/Frame/ProjectManagement.vue";

const routes=[
    {path:"/greeting",component: GreetingFrame},
    {path:"/manageProjectFun",component: ManageProjectFunctionFrame},
    {path:"/computeProject",component: ComputeFrame},
    {path: "/assessProjectManagement", component: AssessProjectManagementFrame},
    {path:"/computeFP",component: ComputeFrame},
    {path: "/projectManagement", component: ProjectManagement}

]
const router = createRouter({
    history: createWebHashHistory(),
    routes,
})
export default router