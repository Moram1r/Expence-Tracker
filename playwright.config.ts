import {defineConfig} from '@playwright/test'
export default defineConfig({
  workers: 1, timeout: 15000,
  use: {baseURL:'http://localhost:5173',launchOptions:{executablePath:process.env.CHROMIUM_PATH}},
  webServer:{command:'npm run client',url:'http://localhost:5173',reuseExistingServer:true}
})
