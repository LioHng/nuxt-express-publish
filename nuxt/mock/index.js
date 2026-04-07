const { parse } = require('url')
const db = require('./db')

function json(res, statusCode, data) {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(data))
}

function getCategoryName(key) {
  const found = db.categories.find((item) => item.key === key)
  return found ? found.name : '未知栏目'
}

module.exports = (req, res) => {
  const { pathname, query } = parse(req.url, true)
  const routePath = pathname.replace(/^\/api/, '') || '/'

  if (req.method !== 'GET') {
    return json(res, 405, { message: 'Method Not Allowed' })
  }

  if (routePath === '/site') {
    return json(res, 200, { siteMeta: db.siteMeta, categories: db.categories })
  }

  if (routePath.startsWith('/news/')) {
    const category = routePath.replace('/news/', '')
    const list = db.articles.filter((item) => item.category === category)
    if (!list.length) {
      return json(res, 404, { message: '栏目不存在或暂无内容' })
    }
    return json(res, 200, {
      categoryName: getCategoryName(category),
      list
    })
  }

  if (routePath.startsWith('/article/')) {
    const id = routePath.replace('/article/', '')
    const article = db.articles.find((item) => item.id === id)
    if (!article) {
      return json(res, 404, { message: '文章不存在' })
    }
    const limit = Number(query.limit || 3)
    const related = db.articles
      .filter((item) => item.category === article.category && item.id !== article.id)
      .slice(0, limit)

    return json(res, 200, {
      article,
      categoryName: getCategoryName(article.category),
      related
    })
  }

  return json(res, 404, { message: 'Not Found' })
}
