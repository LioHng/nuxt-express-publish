const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const path = require('path')
const apiRoutes = require('./routes/api')
const prodRoutes = require('./routes/prod')

const app = express()
const PORT = process.env.PORT || 3001

// 自定义日志格式：时间戳 + 请求方法 + 路径 + 状态码 + 响应时间
morgan.token('timestamp', () => new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }))
const logFormat = ':timestamp | :method :url | Status: :status | :response-time ms'

// 中间件
app.use(cors())
app.use(express.json())
app.use(morgan(logFormat))

// API 路由
app.use('/api', apiRoutes)
app.use('/prod', prodRoutes)

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 托管 Nuxt generate 产物
const staticDir = path.resolve(__dirname, 'public')
app.use(express.static(staticDir))

// 前端 history 路由回退（排除 API 和 prod）
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/prod')) return next()
  res.sendFile(path.join(staticDir, 'index.html'))
})

// 404 处理（仅保留给未命中的 API 等请求）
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
  console.log(`  GET http://localhost:${PORT}/prod/build_page`)
})
