<template>
  <div class="wzry-detail">
    <div class="container" v-if="article">
      <div class="crumbs">
        <NuxtLink to="/wzry">官网首页</NuxtLink>
        <span>/</span>
        <NuxtLink :to="`/wzry/news/${article.category}`">{{ categoryName }}</NuxtLink>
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
          <p v-for="(line, idx) in article.content" :key="idx" class="paragraph">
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
            :to="`/wzry/article/${item.id}`"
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
  name: 'WzryArticle',
  async asyncData ({ params, $axios, error }) {
    try {
      const data = await $axios.$get(`/api/wzry/article/${params.id}`)
      return {
        article: data.article,
        categoryName: data.categoryName || '未知栏目',
        related: data.related || []
      }
    } catch (e) {
      const status = e.response && e.response.status ? e.response.status : 500
      const message = e.response && e.response.data && e.response.data.message
        ? e.response.data.message
        : '文章加载失败'
      error({ statusCode: status, message })
      return { article: null, categoryName: '未知栏目', related: [] }
    }
  }
}
</script>

<style scoped>
.wzry-detail {
  min-height: 100vh;
  background: linear-gradient(165deg, #0d0805 0%, #1a0f00 50%, #0d0805 100%);
  color: #f8f0e0;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 20px 70px;
}

.crumbs {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: rgba(248, 240, 224, 0.6);
}

.crumbs a {
  color: #c9a045;
  text-decoration: none;
}

.article-box {
  margin-top: 20px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(228, 181, 99, 0.2);
  background: rgba(228, 181, 99, 0.03);
}

.hero-cover {
  height: 300px;
  background-size: cover;
  background-position: center;
}

.body {
  padding: 28px;
}

.body h1 {
  margin: 0;
  font-size: 26px;
  line-height: 1.4;
  color: #f8f0e0;
}

.meta {
  margin-top: 14px;
  color: #c9a045;
  display: flex;
  gap: 16px;
  font-size: 13px;
}

.paragraph {
  margin: 22px 0 0;
  line-height: 1.9;
  color: rgba(248, 240, 224, 0.9);
  font-size: 16px;
}

.related {
  margin-top: 28px;
}

.related h2 {
  margin-bottom: 16px;
  color: #e4b563;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
}

.related-item {
  text-decoration: none;
  color: #f8f0e0;
  padding: 18px;
  border-radius: 10px;
  border: 1px solid rgba(228, 181, 99, 0.15);
  background: rgba(228, 181, 99, 0.05);
  transition: border-color 0.2s;
}

.related-item:hover {
  border-color: #e4b563;
}

.r-title {
  margin: 0;
  font-weight: 600;
  color: #f8f0e0;
}

.r-summary {
  margin: 10px 0 0;
  font-size: 14px;
  color: rgba(248, 240, 224, 0.7);
  line-height: 1.6;
}
</style>
