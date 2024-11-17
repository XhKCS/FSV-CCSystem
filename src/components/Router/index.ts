import { createMemoryHistory, createRouter } from 'vue-router'
import GreetingFrame from "@/components/Frame/GreetingFrame.vue";
import ManageProjectFunctionFrame from "@/components/Frame/ManageProjectFunctionFrame.vue";

const routes=[
    {path:"/greeting",component: GreetingFrame},
    {path:"/ManageProjectFun",component: ManageProjectFunctionFrame}

]
const router = createRouter({
    history: createMemoryHistory(),
    routes,
})
export default router