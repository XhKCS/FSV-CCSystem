import { createApp } from 'vue'
import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
// 引入 Element Plus 及其样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// Components
import App from './App.vue'
import router from "@/components/Router";
import Axios from "axios";
const vuetify = createVuetify({
    components,
    directives,
    icons: {
        defaultSet: 'mdi', // This is already the default value - only for display purposes
    },
})
Axios.defaults.withCredentials = true
createApp(App)
    .use(vuetify)
    .use(ElementPlus)
    .use(router)
    .mount('#app')
