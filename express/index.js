const express = require('express')
const cors = require('cors')
const apiRoutes = require('./routes/api')

const app = express()
const PORT = process.env.PORT || 3001

// 中间件
app.use(cors())
app.use(express.json())

// API 路由
app.use('/api', apiRoutes)

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 404 处理
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' })
})

// 启动服务器
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`)
  console.log(`API endpoints:`)
  console.log(`  GET http://localhost:${PORT}/api/site`)
  console.log(`  GET http://localhost:${PORT}/api/news/:category`)
  console.log(`  GET http://localhost:${PORT}/api/article/:id`)
})
