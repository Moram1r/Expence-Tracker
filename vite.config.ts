import {defineConfig} from 'vite'
import {fileURLToPath} from 'node:url'
export default defineConfig({
  build:{rollupOptions:{onwarn(w, warn){if(w.code!=='MODULE_LEVEL_DIRECTIVE') warn(w)}}},
  resolve:{alias:{'@':fileURLToPath(new URL('.',import.meta.url))}},
  server:{proxy:{'/expenses':'http://127.0.0.1:3001'}}
})
