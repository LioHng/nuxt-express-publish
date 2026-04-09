const express = require('express')
const router = express.Router()
const { exec } = require('child_process')
const path = require('path')
const fs = require('fs')

// 打包状态
let isBuilding = false
let buildLog = []

// GET /prod/build - 触发 Nuxt 打包
router.get('/build', (req, res) => {
  if (isBuilding) {
    return res.json({
      status: 'building',
      message: '正在打包中，请稍后再试'
    })
  }

  isBuilding = true
  buildLog = []
  const startTime = Date.now()

  // 记录开始
  const startMsg = `[${new Date().toLocaleString('zh-CN')}] 开始执行 nuxt generate...`
  buildLog.push(startMsg)
  console.log(startMsg)

  // nuxt 项目路径
  const nuxtDir = path.resolve(__dirname, '../../nuxt')

  // 执行 nuxt generate
  const child = exec('npm run generate', { cwd: nuxtDir }, (error, stdout, stderr) => {
    isBuilding = false
    const duration = ((Date.now() - startTime) / 1000).toFixed(2)

    if (error) {
      const errorMsg = `[${new Date().toLocaleString('zh-CN')}] 打包失败: ${error.message}`
      buildLog.push(errorMsg, stderr)
      console.error(errorMsg)
      return
    }

    const successMsg = `[${new Date().toLocaleString('zh-CN')}] 打包完成，耗时 ${duration}s`
    buildLog.push(stdout, successMsg)
    console.log(successMsg)
  })

  // 收集输出
  child.stdout && child.stdout.on('data', (data) => {
    buildLog.push(data)
  })
  child.stderr && child.stderr.on('data', (data) => {
    buildLog.push(data)
  })

  res.json({
    status: 'started',
    message: '打包任务已开始',
    startTime: new Date().toISOString()
  })
})

// GET /prod/status - 查看打包状态
router.get('/status', (req, res) => {
  res.json({
    isBuilding,
    log: buildLog.slice(-50) // 返回最近 50 条日志
  })
})

// GET /prod/build_page - 打包操作页面
router.get('/build_page', (req, res) => {
  const html = fs.readFileSync(path.resolve(__dirname, '../views/build_page.html'), 'utf-8')
  res.send(html)
})

module.exports = router
