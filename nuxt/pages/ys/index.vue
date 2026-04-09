<template>
  <div class="ys-home">
    <!-- 背景特效 -->
    <div class="bg-effects">
      <div class="stars-layer">
        <div v-for="i in 60" :key="i" class="star" :style="starStyle(i)" />
      </div>
      <div class="aurora" />
      <div class="element-particles">
        <div v-for="i in 20" :key="i" class="element-orb" :style="orbStyle(i)" />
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
        <span class="brand-icon">G</span>
        <span>{{ siteMeta.gameName }}</span>
      </div>
      <div class="nav-links">
        <NuxtLink to="/ys/news/notice">公告</NuxtLink>
        <NuxtLink to="/ys/news/guide">攻略</NuxtLink>
        <NuxtLink to="/ys/news/activity">活动</NuxtLink>
      </div>
    </nav>

    <!-- Hero 区域 -->
    <header class="hero">
      <div class="hero-visual">
        <div class="element-ring">
          <div class="ring r1" />
          <div class="ring r2" />
          <div class="ring r3" />
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">GENSHIN IMPACT</div>
        <h1 class="hero-title">{{ siteMeta.gameName }}</h1>
        <p class="hero-slogan">{{ siteMeta.slogan }}</p>

        <!-- 版本倒计时 -->
        <div class="version-box">
          <div class="version-info">
            <span class="version-label">当前版本</span>
            <span class="version-name">{{ siteMeta.eventName }}</span>
          </div>
          <div class="countdown">
            <div class="countdown-item">
              <span class="value">{{ countdown.days }}</span>
              <span class="unit">天</span>
            </div>
            <span class="sep">:</span>
            <div class="countdown-item">
              <span class="value">{{ countdown.hours }}</span>
              <span class="unit">时</span>
            </div>
            <span class="sep">:</span>
            <div class="countdown-item">
              <span class="value">{{ countdown.mins }}</span>
              <span class="unit">分</span>
            </div>
            <span class="sep">:</span>
            <div class="countdown-item">
              <span class="value">{{ countdown.secs }}</span>
              <span class="unit">秒</span>
            </div>
          </div>
        </div>

        <div class="hero-actions">
          <NuxtLink class="btn-primary" to="/ys/news/notice">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            版本资讯
          </NuxtLink>
          <NuxtLink class="btn-secondary" to="/ys/news/guide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
            </svg>
            冒险攻略
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- 快捷入口 -->
    <section class="quick-entry">
      <NuxtLink
        v-for="item in channels"
        :key="item.key"
        class="entry-card"
        :to="`/ys/news/${item.key}`"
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

    <!-- 角色卡池 -->
    <section class="banners-section">
      <div class="section-header">
        <div class="section-tag">WISH</div>
        <h2 class="section-title">祈愿卡池</h2>
        <p class="section-desc">限时角色与武器祈愿</p>
      </div>
      <div class="banners-showcase">
        <div
          v-for="(banner, index) in banners"
          :key="banner.name"
          class="banner-card"
          :style="{ '--accent': banner.color, '--delay': index * 0.15 + 's' }"
        >
          <div class="banner-glow" />
          <div class="banner-image" :style="{ backgroundImage: `url(${banner.cover})` }" />
          <div class="banner-overlay" />
          <div class="banner-content">
            <div class="banner-type">{{ banner.type }}</div>
            <h3 class="banner-name">{{ banner.name }}</h3>
            <p class="banner-desc">{{ banner.desc }}</p>
            <div class="banner-timer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>{{ banner.remaining }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 角色展示 -->
    <section class="characters-section">
      <div class="section-header">
        <div class="section-tag">CHARACTERS</div>
        <h2 class="section-title">热门角色</h2>
        <p class="section-desc">本期卡池UP角色与强力推荐</p>
      </div>
      <div class="characters-grid">
        <div
          v-for="(char, index) in characters"
          :key="char.name"
          class="char-card"
          :class="char.rarity"
          :style="{ '--delay': index * 0.1 + 's' }"
        >
          <div class="char-element" :class="char.element">{{ char.elementIcon }}</div>
          <div class="char-avatar" :style="{ background: char.bgColor }">
            <span class="char-icon">{{ char.icon }}</span>
          </div>
          <div class="char-info">
            <div class="char-stars">
              <span v-for="s in (char.rarity === 'five' ? 5 : 4)" :key="s">★</span>
            </div>
            <h4 class="char-name">{{ char.name }}</h4>
            <div class="char-role">{{ char.role }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 最新资讯 -->
    <section class="news-section">
      <div class="section-header">
        <div class="section-tag">NEWS</div>
        <h2 class="section-title">最新动态</h2>
        <p class="section-desc">版本更新、活动预告、攻略心得</p>
      </div>
      <div class="news-grid">
        <NuxtLink
          v-for="(article, index) in latestArticles"
          :key="article.id"
          class="news-card"
          :to="`/ys/article/${article.id}`"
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
      <NuxtLink class="view-more" to="/ys/news/notice">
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
          <span class="brand-icon small">G</span>
          <span>{{ siteMeta.gameName }}</span>
        </div>
        <p class="footer-text">miHoYo · COGNOSPHERE</p>
        <p class="footer-copyright">© 2026 COGNOSPHERE PTE. LTD. All Rights Reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'YsIndex',
  async asyncData ({ $axios }) {
    try {
      const data = await $axios.$get('/api/ys/site')
      return {
        siteMeta: data.siteMeta || {},
        categories: data.categories || [],
        articles: data.articles || []
      }
    } catch (e) {
      return {
        siteMeta: { gameName: '原神', slogan: '开放世界冒险游戏', eventName: '4.5版本「蔚海未离」' },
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
      banners: [
        {
          name: '潮汐之咏',
          type: '角色祈愿',
          desc: '五星角色「艾琳娜」概率UP',
          cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          color: '#00c2ff',
          remaining: '剩余 18 天'
        },
        {
          name: '深海之刻',
          type: '角色祈愿',
          desc: '五星角色「芙宁娜」返场',
          cover: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80',
          color: '#b57edc',
          remaining: '剩余 18 天'
        },
        {
          name: '神铸赋形',
          type: '武器祈愿',
          desc: '五星弓「潮汐之咏」UP',
          cover: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=800&q=80',
          color: '#ffd700',
          remaining: '剩余 18 天'
        }
      ],
      characters: [
        { name: '艾琳娜', icon: '🌊', element: 'hydro', elementIcon: '💧', role: '水元素·弓箭', rarity: 'five', bgColor: 'linear-gradient(135deg, #00b4d8, #0077b6)' },
        { name: '芙宁娜', icon: '👑', element: 'hydro', elementIcon: '💧', role: '水元素·单手剑', rarity: 'five', bgColor: 'linear-gradient(135deg, #7209b7, #560bad)' },
        { name: '万叶', icon: '🍂', element: 'anemo', elementIcon: '🍃', role: '风元素·单手剑', rarity: 'five', bgColor: 'linear-gradient(135deg, #48cae4, #90e0ef)' },
        { name: '班尼特', icon: '🔥', element: 'pyro', elementIcon: '🔥', role: '火元素·单手剑', rarity: 'four', bgColor: 'linear-gradient(135deg, #f72585, #b5179e)' },
        { name: '行秋', icon: '⚔️', element: 'hydro', elementIcon: '💧', role: '水元素·单手剑', rarity: 'four', bgColor: 'linear-gradient(135deg, #4361ee, #3a0ca3)' },
        { name: '香菱', icon: '🌶️', element: 'pyro', elementIcon: '🔥', role: '火元素·长柄', rarity: 'four', bgColor: 'linear-gradient(135deg, #ff6b35, #f7931e)' }
      ]
    }
  },
  computed: {
    channels () {
      const tips = {
        notice: { icon: '📖', desc: '版本更新、角色卡池、系统公告' },
        guide: { icon: '🗺️', desc: '探索攻略、角色培养、副本指南' },
        activity: { icon: '✨', desc: '限时活动、版本福利、联动内容' }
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
    starStyle (i) {
      return {
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        animationDelay: Math.random() * 3 + 's',
        animationDuration: (Math.random() * 2 + 2) + 's'
      }
    },
    orbStyle (i) {
      const colors = ['#00c2ff', '#b57edc', '#ff6b6b', '#ffd700', '#00ff88']
      return {
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        background: colors[i % colors.length],
        animationDelay: Math.random() * 10 + 's',
        animationDuration: (Math.random() * 10 + 10) + 's'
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
.ys-home {
  min-height: 100vh;
  background: linear-gradient(160deg, #020810 0%, #0a1628 40%, #051020 100%);
  color: #e8f4ff;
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

.stars-layer {
  position: absolute;
  inset: 0;
}

.star {
  position: absolute;
  width: 2px;
  height: 2px;
  background: #fff;
  border-radius: 50%;
  animation: twinkle ease-in-out infinite;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.2; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.5); }
}

.aurora {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 500px;
  background: linear-gradient(180deg,
    rgba(0, 194, 255, 0.1) 0%,
    rgba(181, 126, 220, 0.08) 40%,
    transparent 100%);
  animation: aurora-shift 20s ease-in-out infinite;
}

@keyframes aurora-shift {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.element-particles {
  position: absolute;
  inset: 0;
}

.element-orb {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  opacity: 0.3;
  animation: float-orb linear infinite;
}

@keyframes float-orb {
  0% { transform: translateY(100vh) translateX(0); opacity: 0; }
  10% { opacity: 0.3; }
  90% { opacity: 0.3; }
  100% { transform: translateY(-100px) translateX(100px); opacity: 0; }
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
  background: rgba(10, 22, 40, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 194, 255, 0.2);
  border-radius: 16px;
}

.back-link {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(232, 244, 255, 0.6);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.back-link:hover {
  color: #00c2ff;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  color: #00c2ff;
}

.brand-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #00c2ff, #b57edc);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  color: #030612;
}

.nav-links {
  display: flex;
  gap: 8px;
}

.nav-links a {
  padding: 8px 16px;
  color: rgba(232, 244, 255, 0.7);
  text-decoration: none;
  font-size: 14px;
  border-radius: 8px;
  transition: all 0.3s;
}

.nav-links a:hover {
  color: #00c2ff;
  background: rgba(0, 194, 255, 0.1);
}

/* Hero */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  max-width: 1100px;
  margin: 0 auto 80px;
  padding: 40px 24px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-visual {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.element-ring {
  position: relative;
  width: 300px;
  height: 300px;
}

.ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid;
  animation: ring-rotate 20s linear infinite;
}

.r1 {
  inset: 0;
  border-color: rgba(0, 194, 255, 0.3);
}

.r2 {
  inset: 30px;
  border-color: rgba(181, 126, 220, 0.3);
  animation-direction: reverse;
  animation-duration: 15s;
}

.r3 {
  inset: 60px;
  border-color: rgba(255, 215, 0, 0.3);
  animation-duration: 10s;
}

@keyframes ring-rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.hero-content {
  text-align: left;
}

.hero-badge {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(0, 194, 255, 0.15);
  border: 1px solid rgba(0, 194, 255, 0.4);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  color: #00c2ff;
  margin-bottom: 20px;
}

.hero-title {
  font-size: clamp(40px, 8vw, 64px);
  font-weight: 900;
  margin: 0 0 12px;
  background: linear-gradient(135deg, #00c2ff 0%, #b57edc 50%, #00c2ff 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 4s ease-in-out infinite;
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.hero-slogan {
  font-size: 18px;
  color: rgba(232, 244, 255, 0.6);
  margin: 0 0 32px;
}

/* 版本框 */
.version-box {
  background: linear-gradient(135deg, rgba(0, 194, 255, 0.1), rgba(181, 126, 220, 0.05));
  border: 1px solid rgba(0, 194, 255, 0.25);
  border-radius: 16px;
  padding: 20px 28px;
  margin-bottom: 32px;
}

.version-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.version-label {
  font-size: 12px;
  color: rgba(232, 244, 255, 0.5);
  padding: 4px 10px;
  background: rgba(255,255,255,0.1);
  border-radius: 6px;
}

.version-name {
  font-size: 16px;
  font-weight: 600;
  color: #00c2ff;
}

.countdown {
  display: flex;
  align-items: center;
  gap: 8px;
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 50px;
}

.countdown-item .value {
  font-size: 28px;
  font-weight: 700;
  color: #00c2ff;
  font-variant-numeric: tabular-nums;
}

.countdown-item .unit {
  font-size: 11px;
  color: rgba(232, 244, 255, 0.4);
}

.countdown .sep {
  font-size: 24px;
  font-weight: 300;
  color: rgba(0, 194, 255, 0.4);
  margin-bottom: 14px;
}

/* 按钮 */
.hero-actions {
  display: flex;
  gap: 16px;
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
  background: linear-gradient(135deg, #00c2ff, #0090cc);
  color: #030612;
  box-shadow: 0 4px 20px rgba(0, 194, 255, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 194, 255, 0.4);
}

.btn-secondary {
  background: transparent;
  border: 1px solid rgba(0, 194, 255, 0.5);
  color: #00c2ff;
}

.btn-secondary:hover {
  background: rgba(0, 194, 255, 0.1);
  border-color: #00c2ff;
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
  background: rgba(0, 194, 255, 0.05);
  border: 1px solid rgba(0, 194, 255, 0.15);
  border-radius: 16px;
  text-decoration: none;
  color: #e8f4ff;
  transition: all 0.3s;
}

.entry-card:hover {
  background: rgba(0, 194, 255, 0.1);
  border-color: rgba(0, 194, 255, 0.4);
  transform: translateY(-4px);
}

.entry-icon {
  width: 48px;
  height: 48px;
  background: rgba(0, 194, 255, 0.15);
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
  color: #00c2ff;
}

.entry-info p {
  font-size: 12px;
  color: rgba(232, 244, 255, 0.5);
  margin: 0;
}

.entry-arrow {
  color: rgba(0, 194, 255, 0.5);
  transition: transform 0.3s;
}

.entry-card:hover .entry-arrow {
  transform: translateX(4px);
  color: #00c2ff;
}

/* Section 通用样式 */
.section-header {
  text-align: center;
  margin-bottom: 40px;
}

.section-tag {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(0, 194, 255, 0.15);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #00c2ff;
  margin-bottom: 12px;
}

.section-title {
  font-size: clamp(28px, 4vw, 36px);
  font-weight: 800;
  margin: 0 0 8px;
}

.section-desc {
  font-size: 15px;
  color: rgba(232, 244, 255, 0.5);
  margin: 0;
}

/* 卡池展示 */
.banners-section {
  max-width: 1000px;
  margin: 0 auto 80px;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.banners-showcase {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 16px;
  scrollbar-width: none;
}

.banners-showcase::-webkit-scrollbar {
  display: none;
}

.banner-card {
  flex: 0 0 280px;
  height: 360px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  animation: card-enter 0.5s ease-out backwards;
  animation-delay: var(--delay);
}

@keyframes card-enter {
  from { opacity: 0; transform: translateY(20px); }
}

.banner-glow {
  position: absolute;
  inset: -2px;
  background: var(--accent);
  border-radius: 22px;
  opacity: 0;
  filter: blur(20px);
  transition: opacity 0.3s;
}

.banner-card:hover .banner-glow {
  opacity: 0.4;
}

.banner-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.5s;
}

.banner-card:hover .banner-image {
  transform: scale(1.05);
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.9) 100%);
}

.banner-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px;
}

.banner-type {
  display: inline-block;
  padding: 4px 12px;
  background: var(--accent);
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #030612;
  margin-bottom: 12px;
}

.banner-name {
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 8px;
}

.banner-desc {
  font-size: 14px;
  color: rgba(255,255,255,0.7);
  margin: 0 0 12px;
}

.banner-timer {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--accent);
}

/* 角色展示 */
.characters-section {
  max-width: 1000px;
  margin: 0 auto 80px;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.characters-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.char-card {
  padding: 16px 12px;
  background: rgba(0, 194, 255, 0.05);
  border: 1px solid rgba(0, 194, 255, 0.15);
  border-radius: 16px;
  text-align: center;
  position: relative;
  animation: card-enter 0.5s ease-out backwards;
  animation-delay: var(--delay);
}

.char-card.five {
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(181, 126, 220, 0.05));
  border-color: rgba(255, 215, 0, 0.3);
}

.char-element {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
}

.char-element.hydro { background: rgba(0, 194, 255, 0.3); }
.char-element.pyro { background: rgba(255, 107, 107, 0.3); }
.char-element.anemo { background: rgba(144, 224, 239, 0.3); }

.char-avatar {
  width: 56px;
  height: 56px;
  margin: 0 auto 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
}

.char-icon {
  font-size: 24px;
}

.char-stars {
  font-size: 10px;
  color: #ffd700;
  margin-bottom: 4px;
  letter-spacing: 1px;
}

.char-card.four .char-stars {
  color: #b57edc;
}

.char-name {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 4px;
}

.char-role {
  font-size: 10px;
  color: rgba(232, 244, 255, 0.5);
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

.news-category.notice { background: rgba(0, 194, 255, 0.3); color: #00c2ff; }
.news-category.guide { background: rgba(46, 204, 113, 0.3); color: #2ecc71; }
.news-category.activity { background: rgba(181, 126, 220, 0.3); color: #b57edc; }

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
  background: rgba(0, 194, 255, 0.1);
  border: 1px solid rgba(0, 194, 255, 0.3);
  border-radius: 12px;
  color: #00c2ff;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.view-more:hover {
  background: rgba(0, 194, 255, 0.2);
  border-color: #00c2ff;
}

/* Footer */
.footer {
  border-top: 1px solid rgba(0, 194, 255, 0.1);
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
  color: #00c2ff;
  margin-bottom: 12px;
}

.brand-icon.small {
  width: 24px;
  height: 24px;
  font-size: 11px;
}

.footer-text {
  font-size: 14px;
  color: rgba(232, 244, 255, 0.5);
  margin: 0 0 8px;
}

.footer-copyright {
  font-size: 12px;
  color: rgba(232, 244, 255, 0.3);
  margin: 0;
}

/* 响应式 */
@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-visual {
    display: none;
  }

  .hero-content {
    text-align: center;
  }

  .quick-entry {
    grid-template-columns: 1fr;
  }

  .characters-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 600px) {
  .news-grid {
    grid-template-columns: 1fr;
  }

  .characters-grid {
    grid-template-columns: repeat(2, 1fr);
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
