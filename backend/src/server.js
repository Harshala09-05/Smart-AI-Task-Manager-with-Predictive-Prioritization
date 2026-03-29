import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import { createApp } from './app.js'
import { connectDb } from './config/db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// Always load backend/.env (next to package.json), not only when cwd is correct
dotenv.config({ path: path.resolve(__dirname, '..', '.env') })

const PORT = Number(process.env.PORT) || 5000

async function main() {
  await connectDb()
  const app = createApp()
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`)
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
