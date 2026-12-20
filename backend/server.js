import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'

export function startApi() {
  const projects = readFileSync(new URL('./projects.json',import.meta.url))
  const server = createServer((req,res)=>{
    res.setHeader('Content-Type','application/json; charset=utf-8')
    if(req.method !== 'GET' && req.method !== 'HEAD'){
      res.writeHead(405,{Allow:'GET, HEAD'})
      return res.end('{"error":"Method not allowed"}')
    }
    switch(req.url.split('?')[0]){
      case '/api/projects': return res.end(projects)
      case '/api/health': return res.end('{"ok":true}')
      default:
        res.statusCode=404
        res.end('{"error":"Not found"}')
    }
  })
  return server.listen(3001,'127.0.0.1',()=>console.log('API http://127.0.0.1:3001'))
}
if(import.meta.main) startApi()
