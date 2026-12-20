import {defineConfig} from 'vite'
import tailwindcss from '@tailwindcss/vite'
import {readFileSync} from 'node:fs'

export default defineConfig({
  base:'./',
  server:{proxy:{'/api':'http://127.0.0.1:3001'}},
  plugins:[tailwindcss(),{
    name:'static-projects',
    apply:'build',
    generateBundle(){
      const source = readFileSync(new URL('../backend/projects.json',import.meta.url))
      this.emitFile({type:'asset',fileName:'projects.json',source})
    }
  }]
})
