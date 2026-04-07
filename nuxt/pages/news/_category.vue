<template>
  <div class="list-page">
    <div class="decor-line" />
    <div class="container">
      <NuxtLink class="back-link" to="/"><- 返回官网首页</NuxtLink>
      <h1>{{ categoryName }}资讯</h1>
      <p class="subtitle">共 {{ list.length }} 篇内容，支持关键词检索与分页。</p>
      <div class="toolbar">
        <input
          v-model.trim="keyword"
          type="text"
          class="search"
          placeholder="输入关键词搜索标题或摘要"
        >
        <span class="result">{{ filtered.length }} 条结果</span>
      </div>

      <div v-if="paginated.length" class="list-wrap">
        <NuxtLink
          v-for="item in paginated"
          :key="item.id"
          :to="`/article/${item.id}`"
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
        <button :disabled="page===1" @click="page--">上一页</button>
        <span>第 {{ page }} / {{ totalPage }} 页</span>
        <button :disabled="page===totalPage" @click="page++">下一页</button>
      </div>

      <p v-else class="empty">没有匹配的文章，请更换关键词。</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CategoryListPage',
  data () {
    return {
      keyword: '',
      page: 1,
      pageSize: 3
    }
  },
  async asyncData ({ params, $axios, error }) {
    console.log('开始请求');
    try {
      const data = await $axios.$get(`/api/news/${params.category}`)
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
      return {
        list: [],
        categoryName: '未知栏目'
      }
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
  },
  mounted() {
    console.log('=============',);
  }
}
</script>

<style scoped>
.list-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #090e20 0%, #0b132b 100%);
  color: #eef4ff;
  position: relative;
}

.decor-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #7f5af0, #2cb67d, #7f5af0);
  background-size: 200% 100%;
  animation: scan 3.2s linear infinite;
}

.container {
  max-width: 1040px;
  margin: 0 auto;
  padding: 42px 18px 70px;
}

.back-link {
  color: #9eb7ff;
  text-decoration: none;
}

h1 {
  margin: 16px 0 8px;
  font-size: 42px;
}

.subtitle {
  margin: 0 0 26px;
  color: rgba(234, 241, 255, 0.82);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.search {
  width: 320px;
  max-width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(14, 20, 42, 0.8);
  color: #fff;
}

.result {
  color: #8ab5ff;
}

.list-wrap {
  display: grid;
  gap: 16px;
}

.article-card {
  display: grid;
  grid-template-columns: 240px 1fr;
  text-decoration: none;
  color: #fff;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.article-card:hover {
  transform: translateY(-4px);
  border-color: rgba(147, 214, 255, 0.88);
}

.card-cover {
  min-height: 160px;
  background-size: cover;
  background-position: center;
}

.card-content {
  padding: 18px;
}

h2 {
  margin: 0 0 10px;
}

.card-content p {
  margin: 0;
  color: rgba(236, 240, 255, 0.86);
  line-height: 1.7;
}

.meta {
  margin-top: 16px;
  display: flex;
  gap: 14px;
  color: #88e1b4;
  font-size: 13px;
}

.empty {
  margin-top: 24px;
  color: #d5defa;
}

.pager {
  margin-top: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.pager button {
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
}

.pager button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@keyframes scan {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 200% 0;
  }
}

@media (max-width: 760px) {
  .article-card {
    grid-template-columns: 1fr;
  }
}
</style>
