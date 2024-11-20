import { createMemoryHistory, createRouter, createWebHashHistory } from 'vue-router'
import GreetingFrame from "@/components/Frame/GreetingFrame.vue";
import ManageProjectFunctionFrame from "@/components/Frame/ManageProjectFunctionFrame.vue";
import ComputeFrame from "@/components/Frame/ComputeFrame.vue";
import AssessProjectManagementFrame from "@/components/Frame/AssessProjectManagementFrame.vue";
import RiskAssessment from "@/components/Frame/RiskAssessment.vue";
import RiskCalculation from "@/components/Frame/RiskCalculation.vue";

const routes=[
    {path:"/greeting",component: GreetingFrame},
    {path:"/manageProjectFun",component: ManageProjectFunctionFrame},
    {path:"/computeProject",component: ComputeFrame},
    {path: "/assessProjectManagement", component: AssessProjectManagementFrame},
    {path:"/computeFP",component: ComputeFrame},
    {path:"/riskAssessment",component: RiskAssessment},
    {path:"/riskCalculation",component: RiskCalculation},
]
const router = createRouter({
    history: createWebHashHistory(),
    routes,
})
export default router