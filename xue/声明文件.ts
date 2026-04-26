// declare module '@vue/runtime-core'  引入第三方库
import express from 'express'

const app = express()
const router = express.Router()
app.use('/api', router)


router.get('/', (req:any, res:any) => {
  res.json({
    code: 200,
  })
})
app.listen(3000, () => {
  console.log('server is running at http://localhost:3000')
})