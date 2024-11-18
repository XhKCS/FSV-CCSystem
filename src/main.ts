import { createApp } from 'vue'
import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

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
    .use(router)
    .mount('#app')
