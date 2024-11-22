import { createMemoryHistory, createRouter, createWebHashHistory } from 'vue-router'
import GreetingFrame from "@/components/Frame/GreetingFrame.vue";
import ManageProjectFunctionFrame from "@/components/Frame/ManageProjectFunctionFrame.vue";
import ComputeFrame from "@/components/Frame/ComputeFrame.vue";
import AssessProjectManagementFrame from "@/components/Frame/AssessProjectManagementFrame.vue";
import AssessProjectManagement2 from "@/components/Frame/AssessProjectManagement2.vue";
import ProjectManagement from "@/components/Frame/ProjectManagement.vue";
import StartFrame from "@/components/Frame/StartFrame.vue";
import MainFrame from "@/components/Frame/MainFrame.vue";
import RiskAssessment from "@/components/Frame/RiskAssessment.vue";
import RiskCalculation from "@/components/Frame/RiskCalculation.vue";
import QualityAssessmentFrame from "@/components/Frame/QualityAssessmentFrame.vue";
import Budget from "@/components/Frame/Budget.vue";
import AssessWorkloadFrame from "@/components/Frame/AssessWorkloadFrame.vue";
import AeCalculateFrame from "@/components/Frame/AeCalculateFrame.vue";

const routes=[
    {
        path:"/mainFrame",
        component:MainFrame,
        children:[
            {path:"greeting",component: GreetingFrame},
            {path:"manageProjectFun",component: ManageProjectFunctionFrame},
            {path:"computeProject",component: ComputeFrame},
            {path: "assessProjectManagement", component: AssessProjectManagementFrame},
            {path:"computeFP",component: ComputeFrame},
            {path: "projectManagement", component: ProjectManagement},
            {path: "riskAssessment", component: RiskAssessment},
            {path: "riskCalculation", component: RiskCalculation},
            {path: "/qualityAssessment", component: QualityAssessmentFrame},
            {path: "assessProjectManagement2", component: AssessProjectManagement2},
            {path:"/budget",component: Budget},
            {path: "assessWorkload", component: AssessWorkloadFrame},
            {path: "aeCalculate", component: AeCalculateFrame}
        ]
    },
    {
        path:"/start",
        component: StartFrame,
    }
]
const router = createRouter({
    history: createWebHashHistory(),
    routes,
})
export default router