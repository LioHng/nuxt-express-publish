const express = require('express')
const router = express.Router()
const db = require('../data/db')

// 辅助函数：根据 key 获取栏目名称
function getCategoryName(key) {
  const found = db.categories.find(item => item.key === key)
  return found ? found.name : '未知栏目'
}

// GET /api/site - 获取站点信息
router.get('/site', (req, res) => {
  res.json({
    siteMeta: db.siteMeta,
    categories: db.categories
  })
})

// GET /api/news/:category - 获取栏目文章列表
router.get('/news/:category', (req, res) => {
  const { category } = req.params
  const list = db.articles.filter(item => item.category === category)

  if (!list.length) {
    return res.status(404).json({ message: '栏目不存在或暂无内容' })
  }

  res.json({
    categoryName: getCategoryName(category),
    list
  })
})

// GET /api/article/:id - 获取文章详情
router.get('/article/:id', (req, res) => {
  const { id } = req.params
  const article = db.articles.find(item => item.id === id)

  if (!article) {
    return res.status(404).json({ message: '文章不存在' })
  }

  const limit = Number(req.query.limit) || 3
  const related = db.articles
    .filter(item => item.category === article.category && item.id !== article.id)
    .slice(0, limit)

  res.json({
    article,
    categoryName: getCategoryName(article.category),
    related
  })
})

module.exports = router
