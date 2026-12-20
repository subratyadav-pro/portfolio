import {startApi} from './backend/server.js'
import {createServer} from 'vite'

const api = startApi()
try {
  const frontend = await createServer({root:'frontend'})
  process.once('SIGINT',()=>{api.close();frontend.close()})
  await frontend.listen()
  frontend.printUrls()
} catch(error) {
  api.close()
  throw error
}

