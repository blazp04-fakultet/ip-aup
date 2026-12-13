import { createApp } from 'vue'
import { init } from '@starko-one/sdk/browser'
import './style.css'
import App from './App.vue'

init({
  workspaceKey: 'e28e3826-67e3-44dd-b171-9d64e8924e19',
  environment: import.meta.env.MODE,
})

createApp(App).mount('#app')
