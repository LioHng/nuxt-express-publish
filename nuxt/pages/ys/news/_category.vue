<template>
  <div class="ys-list">
    <div class="decor-line" />
    <div class="container">
      <NuxtLink class="back-link" to="/ys">← 返回官网</NuxtLink>
      <h1>{{ categoryName }}资讯</h1>
      <p class="subtitle">共 {{ list.length }} 篇内容</p>
      <div class="toolbar">
        <input
          v-model.trim="keyword"
          type="text"
          class="search"
          placeholder="搜索标题或摘要"
        >
        <span class="result">{{ filtered.length }} 条结果</span>
      </div>

      <div v-if="paginated.length" class="list-wrap">
        <NuxtLink
          v-for="item in paginated"
          :key="item.id"
          :to="`/ys/article/${item.id}`"
          class="article-card"
        >
          <div class="card-cover" :style="{ backgroundImage: `url(${item.cover})` }" />
          <div class="card-content">
            <h2>{{ item.title }}</h2>
            <p>{{ item.summary }}</p>
            <div class="meta">
              <span>{{ item.author }}</span>
              <span>{{ item.publishTime }}</span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <div class="pager" v-if="totalPage > 1">
        <button :disabled="page === 1" @click="page--">上一页</button>
        <span>第 {{ page }} / {{ totalPage }} 页</span>
        <button :disabled="page === totalPage" @click="page++">下一页</button>
      </div>

      <p v-else class="empty">没有匹配的文章</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'YsCategory',
  data () {
    return {
      keyword: '',
      page: 1,
      pageSize: 5,
      list: [],
      categoryName: '未知栏目'
    }
  },
  async asyncData ({ params, $axios, error }) {
    try {
      const data = await $axios.$get(`/api/ys/news/${params.category}`)
      return {
        list: data.list || [],
        categoryName: data.categoryName || '未知栏目'
      }
    } catch (e) {
      const status = e.response && e.response.status ? e.response.status : 500
      const message = e.response && e.response.data && e.response.data.message
        ? e.response.data.message
        : '栏目数据加载失败'
      error({ statusCode: status, message })
      return { list: [], categoryName: '未知栏目' }
    }
  },
  computed: {
    filtered () {
      if (!this.keyword) return this.list
      const key = this.keyword.toLowerCase()
      return this.list.filter((item) => {
        return item.title.toLowerCase().includes(key) || item.summary.toLowerCase().includes(key)
      })
    },
    totalPage () {
      return Math.max(1, Math.ceil(this.filtered.length / this.pageSize))
    },
    paginated () {
      const start = (this.page - 1) * this.pageSize
      return this.filtered.slice(start, start + this.pageSize)
    }
  },
  watch: {
    keyword () {
      this.page = 1
    }
  }
}
</script>

<style scoped>
.ys-list {
  min-height: 100vh;
  background: linear-gradient(180deg, #030612 0%, #0a1628 50%, #051020 100%);
  color: #e8f4ff;
  position: relative;
}

.decor-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00c2ff, #b57edc, #00c2ff, transparent);
  background-size: 200% 100%;
  animation: scan 3s linear infinite;
}

@keyframes scan {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px 70px;
}

.back-link {
  color: #00a0e0;
  text-decoration: none;
}

h1 {
  margin: 16px 0 8px;
  font-size: 38px;
  color: #00c2ff;
}

.subtitle {
  margin: 0 0 24px;
  color: rgba(232, 244, 255, 0.7);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.search {
  width: 300px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid rgba(0, 194, 255, 0.3);
  background: rgba(10, 22, 40, 0.8);
  color: #e8f4ff;
}

.search::placeholder {
  color: rgba(232, 244, 255, 0.4);
}

.result {
  color: #00a0e0;
}

.list-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.article-card {
  display: grid;
  grid-template-columns: 220px 1fr;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(0, 194, 255, 0.2);
  background: rgba(0, 194, 255, 0.04);
  text-decoration: none;
  color: #e8f4ff;
  transition: all 0.2s;
}

.article-card:hover {
  transform: translateY(-4px);
  border-color: #00c2ff;
}

.card-cover {
  min-height: 150px;
  background-size: cover;
  background-position: center;
}

.card-content {
  padding: 18px;
}

.card-content h2 {
  margin: 0 0 10px;
  font-size: 18px;
  color: #e8f4ff;
}

.card-content p {
  margin: 0;
  font-size: 14px;
  color: rgba(232, 244, 255, 0.75);
  line-height: 1.6;
}

.meta {
  margin-top: 14px;
  display: flex;
  gap: 16px;
  color: #00a0e0;
  font-size: 13px;
}

.empty {
  margin-top: 40px;
  text-align: center;
  color: rgba(232, 244, 255, 0.6);
}

.pager {
  margin-top: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
}

.pager button {
  padding: 8px 16px;
  border: 1px solid rgba(0, 194, 255, 0.3);
  background: rgba(0, 194, 255, 0.1);
  color: #e8f4ff;
  border-radius: 6px;
  cursor: pointer;
}

.pager button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 700px) {
  .article-card {
    grid-template-columns: 1fr;
  }
}
</style>
