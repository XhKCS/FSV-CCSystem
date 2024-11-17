import { createMemoryHistory, createRouter } from 'vue-router'
import GreetingFrame from "@/components/Frame/GreetingFrame.vue";
import ManageProjectFunctionFrame from "@/components/Frame/ManageProjectFunctionFrame.vue";
import AssessProjectManagementFrame from "@/components/Frame/AssessProjectManagementFrame.vue";

const routes=[
    {path:"/greeting",component: GreetingFrame},
    {path:"/ManageProjectFun",component: ManageProjectFunctionFrame},
    {path: "/assessProjectManagementFrame", component: AssessProjectManagementFrame}
]
const router = createRouter({
    history: createMemoryHistory(),
    routes,
})
export default router