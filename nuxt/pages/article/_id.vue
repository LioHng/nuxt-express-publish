<template>
  <div class="detail-page">
    <div class="container" v-if="article">
      <div class="crumbs">
        <NuxtLink to="/">首页</NuxtLink>
        <span>/</span>
        <NuxtLink :to="`/news/${article.category}`">{{ categoryName }}</NuxtLink>
        <span>/</span>
        <strong>正文</strong>
      </div>

      <article class="article-box">
        <div class="hero-cover" :style="{ backgroundImage: `url(${article.cover})` }" />
        <div class="body">
          <h1>{{ article.title }}</h1>
          <div class="meta">
            <span>{{ article.author }}</span>
            <span>{{ article.publishTime }}</span>
          </div>

          <p
            v-for="(line, idx) in article.content"
            :key="idx"
            class="paragraph"
          >
            {{ line }}
          </p>
        </div>
      </article>

      <section class="related" v-if="related.length">
        <h2>相关推荐</h2>
        <div class="related-grid">
          <NuxtLink
            v-for="item in related"
            :key="item.id"
            :to="`/article/${item.id}`"
            class="related-item"
          >
            <p class="r-title">{{ item.title }}</p>
            <p class="r-summary">{{ item.summary }}</p>
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ArticleDetailPage',
  async asyncData ({ params, $axios, error }) {
    try {
      const data = await $axios.$get(`/api/article/${params.id}`)
      return {
        article: data.article,
        categoryName: data.categoryName || '未知栏目',
        related: data.related || []
      }
    } catch (e) {
      const status = e.response && e.response.status ? e.response.status : 500
      const message = e.response && e.response.data && e.response.data.message
        ? e.response.data.message
        : '文章详情加载失败'
      error({ statusCode: status, message })
      return {
        article: null,
        categoryName: '未知栏目',
        related: []
      }
    }
  }
}
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: linear-gradient(165deg, #080b16 0%, #101936 60%, #0b1023 100%);
  color: #edf3ff;
}

.container {
  max-width: 980px;
  margin: 0 auto;
  padding: 32px 18px 66px;
}

.crumbs {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #a9b9e9;
}

.crumbs a {
  color: #95c8ff;
  text-decoration: none;
}

.article-box {
  margin-top: 18px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.24);
}

.hero-cover {
  height: 320px;
  background-size: cover;
  background-position: center;
}

.body {
  padding: 26px;
}

h1 {
  margin: 0;
  line-height: 1.35;
}

.meta {
  margin-top: 12px;
  color: #84e1b1;
  display: flex;
  gap: 14px;
  font-size: 13px;
}

.paragraph {
  margin: 20px 0 0;
  line-height: 1.9;
  color: rgba(237, 242, 255, 0.9);
  font-size: 17px;
}

.related {
  margin-top: 24px;
}

.related h2 {
  margin-bottom: 12px;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.related-item {
  text-decoration: none;
  color: #e9f0ff;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  padding: 14px;
}

.r-title {
  margin: 0;
  font-weight: 700;
}

.r-summary {
  margin: 8px 0 0;
  color: rgba(236, 242, 255, 0.82);
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .hero-cover {
    height: 220px;
  }
}
</style>
