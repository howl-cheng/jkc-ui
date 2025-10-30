import { createApp } from 'vue'
import App from './App.vue'
import './styles/index.scss'
import JkcUI from 'jkc-ui'
import 'jkc-ui-styles'
const app = createApp(App)
app.use(JkcUI)
app.mount('#app')
