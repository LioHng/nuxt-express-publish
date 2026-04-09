<template>
  <div class="wzry-home">
    <!-- 背景特效 -->
    <div class="bg-effects">
      <div class="energy-wave" />
      <div class="dragon-aura a1" />
      <div class="dragon-aura a2" />
      <div class="particle-field">
        <div v-for="i in 30" :key="i" class="spark" :style="sparkStyle(i)" />
      </div>
    </div>

    <!-- 导航栏 -->
    <nav class="top-nav">
      <div class="nav-left">
        <NuxtLink to="/" class="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          返回平台
        </NuxtLink>
      </div>
      <div class="brand">
        <span class="brand-icon">W</span>
        <span>{{ siteMeta.gameName }}</span>
      </div>
      <div class="nav-links">
        <NuxtLink to="/wzry/news/notice">公告</NuxtLink>
        <NuxtLink to="/wzry/news/guide">攻略</NuxtLink>
        <NuxtLink to="/wzry/news/activity">活动</NuxtLink>
      </div>
    </nav>

    <!-- Hero 区域 -->
    <header class="hero">
      <div class="hero-badge">
        <span class="badge-line" />
        <span>HONOR OF KINGS</span>
        <span class="badge-line" />
      </div>
      <h1 class="hero-title">{{ siteMeta.gameName }}</h1>
      <p class="hero-slogan">{{ siteMeta.slogan }}</p>

      <!-- 倒计时 -->
      <div class="countdown-box">
        <div class="countdown-label">{{ siteMeta.eventName }}</div>
        <div class="countdown-timer">
          <div class="time-block">
            <span class="time-value">{{ countdown.days }}</span>
            <span class="time-unit">天</span>
          </div>
          <span class="time-sep">:</span>
          <div class="time-block">
            <span class="time-value">{{ countdown.hours }}</span>
            <span class="time-unit">时</span>
          </div>
          <span class="time-sep">:</span>
          <div class="time-block">
            <span class="time-value">{{ countdown.mins }}</span>
            <span class="time-unit">分</span>
          </div>
          <span class="time-sep">:</span>
          <div class="time-block">
            <span class="time-value">{{ countdown.secs }}</span>
            <span class="time-unit">秒</span>
          </div>
        </div>
      </div>

      <div class="hero-actions">
        <NuxtLink class="btn-primary" to="/wzry/news/notice">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
          最新公告
        </NuxtLink>
        <NuxtLink class="btn-secondary" to="/wzry/news/guide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
          </svg>
          攻略中心
        </NuxtLink>
      </div>
    </header>

    <!-- 快捷入口 -->
    <section class="quick-entry">
      <NuxtLink
        v-for="item in channels"
        :key="item.key"
        class="entry-card"
        :to="`/wzry/news/${item.key}`"
      >
        <div class="entry-icon">{{ item.icon }}</div>
        <div class="entry-info">
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
        </div>
        <div class="entry-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
      </NuxtLink>
    </section>

    <!-- 英雄展示 -->
    <section class="heroes-section">
      <div class="section-header">
        <div class="section-tag">HEROES</div>
        <h2 class="section-title">热门英雄</h2>
        <p class="section-desc">本赛季胜率TOP英雄推荐</p>
      </div>
      <div class="heroes-showcase">
        <div
          v-for="(hero, index) in heroes"
          :key="hero.name"
          class="hero-card"
          :style="{ '--delay': index * 0.1 + 's' }"
        >
          <div class="hero-rank">{{ index + 1 }}</div>
          <div class="hero-avatar" :style="{ background: hero.color }">
            <span class="hero-icon">{{ hero.icon }}</span>
          </div>
          <div class="hero-info">
            <h4 class="hero-name">{{ hero.name }}</h4>
            <div class="hero-role">{{ hero.role }}</div>
            <div class="hero-stats">
              <div class="stat">
                <span class="stat-label">胜率</span>
                <span class="stat-value">{{ hero.winRate }}</span>
              </div>
              <div class="stat">
                <span class="stat-label">登场</span>
                <span class="stat-value">{{ hero.pickRate }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 最新资讯 -->
    <section class="news-section">
      <div class="section-header">
        <div class="section-tag">NEWS</div>
        <h2 class="section-title">最新资讯</h2>
        <p class="section-desc">版本更新、活动公告、攻略技巧</p>
      </div>
      <div class="news-grid">
        <NuxtLink
          v-for="(article, index) in latestArticles"
          :key="article.id"
          class="news-card"
          :to="`/wzry/article/${article.id}`"
          :style="{ '--delay': index * 0.08 + 's' }"
        >
          <div class="news-cover" :style="{ backgroundImage: `url(${article.cover})` }" />
          <div class="news-overlay" />
          <div class="news-content">
            <span class="news-category" :class="article.category">{{ getCategoryName(article.category) }}</span>
            <h4 class="news-title">{{ article.title }}</h4>
            <p class="news-summary">{{ article.summary }}</p>
            <div class="news-meta">
              <span>{{ article.author }}</span>
              <span>{{ article.publishTime }}</span>
            </div>
          </div>
        </NuxtLink>
      </div>
      <NuxtLink class="view-more" to="/wzry/news/notice">
        查看全部资讯
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </NuxtLink>
    </section>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="brand-icon small">W</span>
          <span>{{ siteMeta.gameName }}</span>
        </div>
        <p class="footer-text">腾讯游戏 · 天美工作室群</p>
        <p class="footer-copyright">© 2026 Tencent. All Rights Reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'WzryIndex',
  async asyncData ({ $axios }) {
    try {
      const data = await $axios.$get('/api/wzry/site')
      return {
        siteMeta: data.siteMeta || {},
        categories: data.categories || [],
        articles: data.articles || []
      }
    } catch (e) {
      return {
        siteMeta: { gameName: '王者荣耀', slogan: '腾讯第一5V5英雄公平对战手游', eventName: 'S35新赛季' },
        categories: [],
        articles: []
      }
    }
  },
  head () {
    return {
      title: (this.siteMeta.gameName || '游戏') + ' - 官方网站'
    }
  },
  data () {
    return {
      siteMeta: {},
      categories: [],
      articles: [],
      countdown: { days: '00', hours: '00', mins: '00', secs: '00' },
      timer: null,
      heroes: [
        { name: '不知火舞', icon: '🔥', role: '法师', color: 'linear-gradient(135deg, #ff6b6b, #ee5a5a)', winRate: '54.2%', pickRate: '18.5%' },
        { name: '吕布', icon: '⚔️', role: '战士', color: 'linear-gradient(135deg, #feca57, #ff9f43)', winRate: '53.8%', pickRate: '22.1%' },
        { name: '马可波罗', icon: '🏹', role: '射手', color: 'linear-gradient(135deg, #54a0ff, #2e86de)', winRate: '52.6%', pickRate: '25.3%' },
        { name: '澜', icon: '🌊', role: '刺客', color: 'linear-gradient(135deg, #00d2d3, #01a3a4)', winRate: '51.9%', pickRate: '15.8%' },
        { name: '张飞', icon: '🛡️', role: '辅助', color: 'linear-gradient(135deg, #5f27cd, #341f97)', winRate: '51.5%', pickRate: '12.4%' }
      ]
    }
  },
  computed: {
    channels () {
      const tips = {
        notice: { icon: '📜', desc: '版本更新、维护公告、功能调整' },
        guide: { icon: '⚔️', desc: '英雄攻略、上分技巧、阵容搭配' },
        activity: { icon: '🎁', desc: '限时活动、福利领取、赛事资讯' }
      }
      return this.categories.map(item => ({
        ...item,
        ...tips[item.key]
      }))
    },
    latestArticles () {
      return this.articles.slice(0, 4)
    }
  },
  mounted () {
    this.updateCountdown()
    this.timer = setInterval(this.updateCountdown, 1000)
  },
  beforeDestroy () {
    clearInterval(this.timer)
  },
  methods: {
    sparkStyle (i) {
      return {
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        animationDelay: Math.random() * 5 + 's',
        animationDuration: (Math.random() * 3 + 2) + 's'
      }
    },
    updateCountdown () {
      if (!this.siteMeta.eventDeadline) {
        this.countdown = { days: '--', hours: '--', mins: '--', secs: '--' }
        return
      }
      const target = new Date(this.siteMeta.eventDeadline).getTime()
      const diff = target - Date.now()
      if (diff <= 0) {
        this.countdown = { days: '00', hours: '00', mins: '00', secs: '00' }
        return
      }
      this.countdown = {
        days: String(Math.floor(diff / (24 * 3600 * 1000))).padStart(2, '0'),
        hours: String(Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000))).padStart(2, '0'),
        mins: String(Math.floor((diff % (3600 * 1000)) / (60 * 1000))).padStart(2, '0'),
        secs: String(Math.floor((diff % (60 * 1000)) / 1000)).padStart(2, '0')
      }
    },
    getCategoryName (key) {
      const map = { notice: '公告', guide: '攻略', activity: '活动' }
      return map[key] || key
    }
  }
}
</script>

<style scoped>
.wzry-home {
  min-height: 100vh;
  background: linear-gradient(160deg, #0d0806 0%, #1a0f0a 40%, #0a0605 100%);
  color: #f8f0e0;
  overflow-x: hidden;
  position: relative;
}

/* 背景特效 */
.bg-effects {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.energy-wave {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 150%;
  height: 600px;
  background: radial-gradient(ellipse at center, rgba(228, 181, 99, 0.1) 0%, transparent 60%);
  animation: wave 8s ease-in-out infinite;
}

@keyframes wave {
  0%, 100% { opacity: 0.5; transform: translateX(-50%) scale(1); }
  50% { opacity: 1; transform: translateX(-50%) scale(1.1); }
}

.dragon-aura {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.12;
  animation: aura 15s ease-in-out infinite;
}

.a1 {
  width: 600px;
  height: 600px;
  top: -200px;
  left: -200px;
  background: #e4b563;
}

.a2 {
  width: 500px;
  height: 500px;
  bottom: -100px;
  right: -100px;
  background: #c73e3e;
  animation-delay: -7s;
}

@keyframes aura {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.2) rotate(180deg); }
}

.particle-field {
  position: absolute;
  inset: 0;
}

.spark {
  position: absolute;
  width: 2px;
  height: 2px;
  background: #e4b563;
  border-radius: 50%;
  animation: spark 4s ease-in-out infinite;
}

@keyframes spark {
  0%, 100% { opacity: 0; transform: scale(0); }
  50% { opacity: 0.8; transform: scale(1); }
}

/* 导航 */
.top-nav {
  position: sticky;
  top: 16px;
  z-index: 100;
  max-width: 1200px;
  margin: 0 auto 40px;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(30, 20, 10, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(228, 181, 99, 0.2);
  border-radius: 16px;
}

.back-link {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(248, 240, 224, 0.6);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.back-link:hover {
  color: #e4b563;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  color: #e4b563;
}

.brand-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #e4b563, #c9a045);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  color: #1a0f00;
}

.nav-links {
  display: flex;
  gap: 8px;
}

.nav-links a {
  padding: 8px 16px;
  color: rgba(248, 240, 224, 0.7);
  text-decoration: none;
  font-size: 14px;
  border-radius: 8px;
  transition: all 0.3s;
}

.nav-links a:hover {
  color: #e4b563;
  background: rgba(228, 181, 99, 0.1);
}

/* Hero */
.hero {
  text-align: center;
  padding: 60px 24px 80px;
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.hero-badge span {
  font-size: 11px;
  letter-spacing: 4px;
  color: rgba(228, 181, 99, 0.8);
}

.badge-line {
  width: 40px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e4b563);
}

.badge-line:last-child {
  background: linear-gradient(90deg, #e4b563, transparent);
}

.hero-title {
  font-size: clamp(48px, 10vw, 80px);
  font-weight: 900;
  margin: 0 0 16px;
  background: linear-gradient(135deg, #e4b563 0%, #f5d89a 40%, #e4b563 60%, #c9a045 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s ease-in-out infinite;
  text-shadow: none;
}

@keyframes shimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.hero-slogan {
  font-size: 18px;
  color: rgba(248, 240, 224, 0.6);
  margin: 0 0 40px;
}

/* 倒计时 */
.countdown-box {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 40px;
  background: rgba(228, 181, 99, 0.08);
  border: 1px solid rgba(228, 181, 99, 0.25);
  border-radius: 20px;
  margin-bottom: 40px;
}

.countdown-label {
  font-size: 14px;
  color: rgba(248, 240, 224, 0.7);
  margin-bottom: 16px;
  letter-spacing: 1px;
}

.countdown-timer {
  display: flex;
  align-items: center;
  gap: 8px;
}

.time-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 60px;
}

.time-value {
  font-size: 36px;
  font-weight: 800;
  color: #e4b563;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.time-unit {
  font-size: 12px;
  color: rgba(248, 240, 224, 0.5);
  margin-top: 4px;
}

.time-sep {
  font-size: 28px;
  font-weight: 300;
  color: rgba(228, 181, 99, 0.5);
  margin-bottom: 16px;
}

/* 按钮 */
.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary, .btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #e4b563, #c9a045);
  color: #1a0f00;
  box-shadow: 0 4px 20px rgba(228, 181, 99, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(228, 181, 99, 0.4);
}

.btn-secondary {
  background: transparent;
  border: 1px solid rgba(228, 181, 99, 0.5);
  color: #e4b563;
}

.btn-secondary:hover {
  background: rgba(228, 181, 99, 0.1);
  border-color: #e4b563;
}

/* 快捷入口 */
.quick-entry {
  max-width: 900px;
  margin: 0 auto 80px;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  position: relative;
  z-index: 1;
}

.entry-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: rgba(228, 181, 99, 0.05);
  border: 1px solid rgba(228, 181, 99, 0.15);
  border-radius: 16px;
  text-decoration: none;
  color: #f8f0e0;
  transition: all 0.3s;
}

.entry-card:hover {
  background: rgba(228, 181, 99, 0.1);
  border-color: rgba(228, 181, 99, 0.4);
  transform: translateY(-4px);
}

.entry-icon {
  width: 48px;
  height: 48px;
  background: rgba(228, 181, 99, 0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.entry-info {
  flex: 1;
}

.entry-info h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 4px;
  color: #e4b563;
}

.entry-info p {
  font-size: 12px;
  color: rgba(248, 240, 224, 0.5);
  margin: 0;
}

.entry-arrow {
  color: rgba(228, 181, 99, 0.5);
  transition: transform 0.3s;
}

.entry-card:hover .entry-arrow {
  transform: translateX(4px);
  color: #e4b563;
}

/* Section 通用样式 */
.section-header {
  text-align: center;
  margin-bottom: 40px;
}

.section-tag {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(228, 181, 99, 0.15);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #e4b563;
  margin-bottom: 12px;
}

.section-title {
  font-size: clamp(28px, 4vw, 36px);
  font-weight: 800;
  margin: 0 0 8px;
}

.section-desc {
  font-size: 15px;
  color: rgba(248, 240, 224, 0.5);
  margin: 0;
}

/* 英雄展示 */
.heroes-section {
  max-width: 1000px;
  margin: 0 auto 80px;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.heroes-showcase {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 16px;
  scrollbar-width: none;
}

.heroes-showcase::-webkit-scrollbar {
  display: none;
}

.hero-card {
  flex: 0 0 auto;
  width: 180px;
  padding: 20px 16px;
  background: linear-gradient(145deg, rgba(228, 181, 99, 0.08), rgba(228, 181, 99, 0.02));
  border: 1px solid rgba(228, 181, 99, 0.2);
  border-radius: 20px;
  text-align: center;
  position: relative;
  animation: card-enter 0.5s ease-out backwards;
  animation-delay: var(--delay);
}

@keyframes card-enter {
  from { opacity: 0; transform: translateY(20px); }
}

.hero-rank {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #e4b563, #c9a045);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  color: #1a0f00;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-avatar {
  width: 72px;
  height: 72px;
  margin: 0 auto 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
}

.hero-icon {
  font-size: 32px;
}

.hero-info {
  color: #f8f0e0;
}

.hero-name {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 4px;
}

.hero-role {
  font-size: 12px;
  color: rgba(248, 240, 224, 0.5);
  margin-bottom: 12px;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.hero-stats .stat {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 10px;
  color: rgba(248, 240, 224, 0.4);
  margin-bottom: 2px;
}

.stat-value {
  font-size: 14px;
  font-weight: 600;
  color: #e4b563;
}

/* 新闻区域 */
.news-section {
  max-width: 1000px;
  margin: 0 auto 80px;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.news-card {
  position: relative;
  height: 240px;
  border-radius: 20px;
  overflow: hidden;
  text-decoration: none;
  color: #fff;
  animation: card-enter 0.5s ease-out backwards;
  animation-delay: var(--delay);
}

.news-cover {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.5s;
}

.news-card:hover .news-cover {
  transform: scale(1.05);
}

.news-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 20%, rgba(0,0,0,0.9) 100%);
}

.news-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
}

.news-category {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 10px;
}

.news-category.notice { background: rgba(228, 181, 99, 0.3); color: #e4b563; }
.news-category.guide { background: rgba(46, 204, 113, 0.3); color: #2ecc71; }
.news-category.activity { background: rgba(231, 76, 60, 0.3); color: #e74c3c; }

.news-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-summary {
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  margin: 0 0 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: rgba(255,255,255,0.4);
}

.view-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  background: rgba(228, 181, 99, 0.1);
  border: 1px solid rgba(228, 181, 99, 0.3);
  border-radius: 12px;
  color: #e4b563;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.view-more:hover {
  background: rgba(228, 181, 99, 0.2);
  border-color: #e4b563;
}

/* Footer */
.footer {
  border-top: 1px solid rgba(228, 181, 99, 0.1);
  padding: 40px 24px;
  position: relative;
  z-index: 1;
}

.footer-content {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #e4b563;
  margin-bottom: 12px;
}

.brand-icon.small {
  width: 24px;
  height: 24px;
  font-size: 11px;
}

.footer-text {
  font-size: 14px;
  color: rgba(248, 240, 224, 0.5);
  margin: 0 0 8px;
}

.footer-copyright {
  font-size: 12px;
  color: rgba(248, 240, 224, 0.3);
  margin: 0;
}

/* 响应式 */
@media (max-width: 768px) {
  .quick-entry {
    grid-template-columns: 1fr;
  }

  .news-grid {
    grid-template-columns: 1fr;
  }

  .hero-card {
    width: 160px;
  }

  .top-nav {
    flex-wrap: wrap;
    gap: 12px;
  }

  .nav-links {
    order: 3;
    width: 100%;
    justify-content: center;
  }
}
</style>
