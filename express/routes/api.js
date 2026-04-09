const express = require('express')
const router = express.Router()
const db = require('../data/db')

// 辅助函数：根据 key 获取栏目名称
function getCategoryName(gameData, key) {
  const found = gameData.categories.find(item => item.key === key)
  return found ? found.name : '未知栏目'
}

// GET /api/games - 获取游戏列表
router.get('/games', (req, res) => {
  res.json({ games: db.games })
})

// GET /api/:game/site - 获取某游戏的站点信息
router.get('/:game/site', (req, res) => {
  const { game } = req.params
  const gameData = db[game]

  if (!gameData) {
    return res.status(404).json({ message: '游戏不存在' })
  }

  res.json({
    siteMeta: gameData.siteMeta,
    categories: gameData.categories
  })
})

// GET /api/:game/news/:category - 获取某游戏的栏目文章列表
router.get('/:game/news/:category', (req, res) => {
  const { game, category } = req.params
  const gameData = db[game]

  if (!gameData) {
    return res.status(404).json({ message: '游戏不存在' })
  }

  const list = gameData.articles.filter(item => item.category === category)

  if (!list.length) {
    return res.status(404).json({ message: '栏目不存在或暂无内容' })
  }

  res.json({
    categoryName: getCategoryName(gameData, category),
    list
  })
})

// GET /api/:game/article/:id - 获取某游戏的文章详情
router.get('/:game/article/:id', (req, res) => {
  const { game, id } = req.params
  const gameData = db[game]

  if (!gameData) {
    return res.status(404).json({ message: '游戏不存在' })
  }

  const article = gameData.articles.find(item => item.id === id)

  if (!article) {
    return res.status(404).json({ message: '文章不存在' })
  }

  const limit = Number(req.query.limit) || 3
  const related = gameData.articles
    .filter(item => item.category === article.category && item.id !== article.id)
    .slice(0, limit)

  res.json({
    article,
    categoryName: getCategoryName(gameData, article.category),
    related
  })
})

module.exports = router
