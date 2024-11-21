import { createMemoryHistory, createRouter, createWebHashHistory } from 'vue-router'
import GreetingFrame from "@/components/Frame/GreetingFrame.vue";
import ManageProjectFunctionFrame from "@/components/Frame/ManageProjectFunctionFrame.vue";
import ComputeFrame from "@/components/Frame/ComputeFrame.vue";
import AssessProjectManagementFrame from "@/components/Frame/AssessProjectManagementFrame.vue";
import Budget from "@/components/Frame/Budget.vue";

const routes=[
    {path:"/greeting",component: GreetingFrame},
    {path:"/manageProjectFun",component: ManageProjectFunctionFrame},
    {path:"/computeProject",component: ComputeFrame},
    {path: "/assessProjectManagement", component: AssessProjectManagementFrame},
    {path:"/computeFP",component: ComputeFrame},
    {path:"/budget",component: Budget},

]
const router = createRouter({
    history: createWebHashHistory(),
    routes,
})
export default router