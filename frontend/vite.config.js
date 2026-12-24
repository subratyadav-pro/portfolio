import {defineConfig} from 'vite'
import tailwindcss from '@tailwindcss/vite'
import {readFileSync} from 'node:fs'

const projectsFile = new URL('../backend/projects.json', import.meta.url)

export default defineConfig({
  base:'./',
  server:{proxy:{'/api':'http://127.0.0.1:3001'}},
  build:{
    chunkSizeWarningLimit:600,
    rolldownOptions:{
      output:{
        manualChunks(id){
          if(id.includes('node_modules/three'))return 'three'
        }
      }
    }
  },
  plugins:[tailwindcss(),{
    name:'static-projects',
    configureServer(server){
      server.middlewares.use('/projects.json',(_req,res)=>{
        res.setHeader('Content-Type','application/json; charset=utf-8')
        res.end(readFileSync(projectsFile))
      })
    },
    generateBundle(){
      this.emitFile({type:'asset',fileName:'projects.json',source:readFileSync(projectsFile)})
    }
  }]
})
