<template>
  <div class="platform-page">
    <!-- 动态粒子背景 -->
    <div class="particles-bg">
      <div v-for="i in 50" :key="i" class="particle" :style="particleStyle(i)" />
    </div>
    <div class="grid-overlay" />

    <!-- 顶部导航 -->
    <nav class="top-nav">
      <div class="brand">
        <span class="brand-icon">G</span>
        <span class="brand-text">GamePortal</span>
      </div>
      <div class="nav-links">
        <a href="#games" class="nav-item">游戏中心</a>
        <a href="#news" class="nav-item">资讯动态</a>
        <a href="#stats" class="nav-item">数据统计</a>
      </div>
      <div class="nav-actions">
        <button class="search-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </button>
      </div>
    </nav>

    <!-- Hero 区域 -->
    <header class="hero">
      <div class="hero-content">
        <div class="hero-badge">
          <span class="pulse-dot" />
          <span>NEXT GEN GAMING PLATFORM</span>
        </div>
        <h1 class="hero-title">
          <span class="line">探索无限</span>
          <span class="line gradient">游戏世界</span>
        </h1>
        <p class="hero-desc">发现热门游戏、获取最新资讯、参与精彩活动<br>开启你的游戏冒险之旅</p>
        <div class="hero-actions">
          <a href="#games" class="btn-glow">
            <span>立即探索</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="floating-cards">
          <div class="float-card c1" />
          <div class="float-card c2" />
          <div class="float-card c3" />
        </div>
      </div>
    </header>

    <!-- 快速统计 -->
    <section id="stats" class="stats-bar">
      <div class="stat-item">
        <div class="stat-value">
          <span class="counter">{{ animatedStats.games }}</span>
          <span class="suffix">+</span>
        </div>
        <div class="stat-label">精品游戏</div>
      </div>
      <div class="stat-divider" />
      <div class="stat-item">
        <div class="stat-value">
          <span class="counter">{{ animatedStats.users }}</span>
          <span class="suffix">M</span>
        </div>
        <div class="stat-label">活跃玩家</div>
      </div>
      <div class="stat-divider" />
      <div class="stat-item">
        <div class="stat-value">
          <span class="counter">{{ animatedStats.articles }}</span>
          <span class="suffix">+</span>
        </div>
        <div class="stat-label">攻略资讯</div>
      </div>
      <div class="stat-divider" />
      <div class="stat-item">
        <div class="stat-value">
          <span class="counter">{{ animatedStats.events }}</span>
          <span class="suffix">+</span>
        </div>
        <div class="stat-label">精彩活动</div>
      </div>
    </section>

    <!-- 游戏展示 -->
    <section id="games" class="games-section">
      <div class="section-header">
        <div class="section-tag">GAMES</div>
        <h2 class="section-title">热门游戏</h2>
        <p class="section-desc">精选优质游戏，开启你的冒险</p>
      </div>

      <div class="games-showcase">
        <NuxtLink
          v-for="(game, index) in games"
          :key="game.id"
          class="game-card"
          :to="`/${game.id}`"
          :style="{ '--accent': game.color, '--delay': index * 0.1 + 's' }"
        >
          <div class="card-glow" />
          <div class="card-border" />
          <div class="card-cover" :style="{ backgroundImage: `url(${game.cover})` }" />
          <div class="card-overlay" />
          <div class="card-content">
            <div class="card-meta">
              <span class="card-tag">HOT</span>
              <span class="card-players">
                <span class="online-dot" />
                {{ game.players || '10M+' }} 在线
              </span>
            </div>
            <h3 class="card-title">{{ game.name }}</h3>
            <p class="card-slogan">{{ game.slogan }}</p>
            <p class="card-desc">{{ game.desc }}</p>
            <div class="card-footer">
              <span class="enter-btn">
                进入官网
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </div>
          </div>
          <div class="card-shine" />
        </NuxtLink>
      </div>
    </section>

    <!-- 新闻动态 -->
    <section id="news" class="news-section">
      <div class="section-header">
        <div class="section-tag">NEWS</div>
        <h2 class="section-title">最新动态</h2>
        <p class="section-desc">游戏资讯、版本更新、活动预告</p>
      </div>

      <div class="news-grid">
        <div
          v-for="(news, index) in latestNews"
          :key="news.id"
          class="news-card"
          :class="{ 'featured': index === 0 }"
          :style="{ '--delay': index * 0.1 + 's' }"
        >
          <div class="news-cover" :style="{ backgroundImage: `url(${news.cover})` }" />
          <div class="news-overlay" />
          <div class="news-content">
            <span class="news-tag" :style="{ color: news.tagColor }">{{ news.tag }}</span>
            <h4 class="news-title">{{ news.title }}</h4>
            <p class="news-summary">{{ news.summary }}</p>
            <div class="news-meta">
              <span class="news-game">{{ news.game }}</span>
              <span class="news-time">{{ news.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部 -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="brand-icon small">G</span>
          <span>GamePortal</span>
        </div>
        <div class="footer-links">
          <a href="#">关于我们</a>
          <a href="#">用户协议</a>
          <a href="#">隐私政策</a>
          <a href="#">联系我们</a>
        </div>
        <div class="footer-copyright">
          © 2026 GamePortal. All rights reserved.
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'PlatformIndex',
  head: {
    script: [
      // { src:  'http://localhost:3001/clhData.js'},
    ]
  },
  async asyncData ({ $axios }) {
    try {
      const data = await $axios.$get('/api/games')
      return {
        games: data.games || []
      }
    } catch (e) {
      return {
        games: []
      }
    }
  },
  data () {
    return {
      games: [],
      animatedStats: {
        games: 0,
        users: 0,
        articles: 0,
        events: 0
      },
      targetStats: {
        games: 50,
        users: 100,
        articles: 5000,
        events: 200
      },
      latestNews: [
        {
          id: 1,
          tag: '版本更新',
          tagColor: '#00ff88',
          title: '王者荣耀S35赛季震撼开启',
          summary: '新英雄「苍」登场，排位机制全面优化',
          cover: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80',
          game: '王者荣耀',
          time: '2小时前'
        },
        {
          id: 2,
          tag: '新角色',
          tagColor: '#00c2ff',
          title: '原神4.5版本「艾琳娜」卡池开放',
          summary: '全新水系弓箭手角色，探索蔚海群岛',
          cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          game: '原神',
          time: '5小时前'
        },
        {
          id: 3,
          tag: '活动',
          tagColor: '#ff6b6b',
          title: '五五开黑节限定皮肤免费领',
          summary: '组队参与即可获得限定奖励',
          cover: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=800&q=80',
          game: '王者荣耀',
          time: '1天前'
        },
        {
          id: 4,
          tag: '攻略',
          tagColor: '#ffd93d',
          title: '深海秘境通关攻略大全',
          summary: 'BOSS机制详解与高效刷取指南',
          cover: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=800&q=80',
          game: '原神',
          time: '2天前'
        }
      ],
      platList: process.client ? window.platList || [] : []
    }
  },
  mounted () {
    this.animateStats()
  },
  methods: {
    particleStyle (i) {
      const size = Math.random() * 4 + 2
      return {
        width: size + 'px',
        height: size + 'px',
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        animationDelay: Math.random() * 20 + 's',
        animationDuration: (Math.random() * 20 + 10) + 's'
      }
    },
    animateStats () {
      const duration = 2000
      const startTime = Date.now()
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)

        this.animatedStats.games = Math.floor(this.targetStats.games * easeOut)
        this.animatedStats.users = Math.floor(this.targetStats.users * easeOut)
        this.animatedStats.articles = Math.floor(this.targetStats.articles * easeOut)
        this.animatedStats.events = Math.floor(this.targetStats.events * easeOut)

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      animate()
    }
  }
}
</script>

<style scoped>
.platform-page {
  min-height: 100vh;
  background: #050508;
  color: #fff;
  overflow-x: hidden;
  position: relative;
}

/* 粒子背景 */
.particles-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.particle {
  position: absolute;
  background: #fff;
  border-radius: 50%;
  animation: float-particle linear infinite;
  opacity: 0.3;
}

@keyframes float-particle {
  0% { transform: translateY(100vh) translateX(0); opacity: 0; }
  10% { opacity: 0.3; }
  90% { opacity: 0.3; }
  100% { transform: translateY(-100px) translateX(50px); opacity: 0; }
}

.grid-overlay {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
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
  background: rgba(255,255,255,0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 100px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 18px;
}

.brand-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 800;
}

.nav-links {
  display: flex;
  gap: 8px;
}

.nav-item {
  padding: 8px 16px;
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  border-radius: 20px;
  transition: all 0.3s;
}

.nav-item:hover {
  color: #fff;
  background: rgba(255,255,255,0.1);
}

.search-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.search-btn:hover {
  background: rgba(255,255,255,0.2);
}

/* Hero */
.hero {
  max-width: 1200px;
  margin: 0 auto 80px;
  padding: 60px 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(99,102,241,0.15);
  border: 1px solid rgba(99,102,241,0.3);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #a5b4fc;
  margin-bottom: 24px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: #6366f1;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
}

.hero-title {
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 800;
  line-height: 1.1;
  margin: 0 0 24px;
}

.hero-title .line {
  display: block;
}

.hero-title .gradient {
  background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-desc {
  font-size: 18px;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
  margin-bottom: 32px;
}

.btn-glow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 32px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 12px;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
}

.btn-glow::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899);
  border-radius: 14px;
  z-index: -1;
  opacity: 0;
  filter: blur(15px);
  transition: opacity 0.3s;
}

.btn-glow:hover::before {
  opacity: 0.6;
}

.btn-glow:hover {
  transform: translateY(-2px);
}

/* Hero 视觉 */
.hero-visual {
  position: relative;
  height: 400px;
}

.floating-cards {
  position: relative;
  width: 100%;
  height: 100%;
}

.float-card {
  position: absolute;
  width: 200px;
  height: 260px;
  border-radius: 16px;
  background-size: cover;
  background-position: center;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  animation: float-card 6s ease-in-out infinite;
}

.c1 {
  top: 10%;
  left: 10%;
  background-image: url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80');
  z-index: 3;
  animation-delay: 0s;
}

.c2 {
  top: 20%;
  right: 15%;
  background-image: url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80');
  z-index: 2;
  animation-delay: -2s;
  transform: scale(0.9);
}

.c3 {
  bottom: 10%;
  left: 30%;
  background-image: url('https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=400&q=80');
  z-index: 1;
  animation-delay: -4s;
  transform: scale(0.8);
}

@keyframes float-card {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-20px) rotate(2deg); }
}

.c2 { animation-name: float-card-2; }
@keyframes float-card-2 {
  0%, 100% { transform: scale(0.9) translateY(0) rotate(2deg); }
  50% { transform: scale(0.9) translateY(-15px) rotate(-2deg); }
}

.c3 { animation-name: float-card-3; }
@keyframes float-card-3 {
  0%, 100% { transform: scale(0.8) translateY(0) rotate(0deg); }
  50% { transform: scale(0.8) translateY(-10px) rotate(3deg); }
}

/* 统计条 */
.stats-bar {
  max-width: 900px;
  margin: 0 auto 80px;
  padding: 32px 48px;
  background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.05));
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 20px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  position: relative;
  z-index: 1;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 36px;
  font-weight: 800;
  background: linear-gradient(135deg, #fff, #a5b4fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
}

.stat-value .suffix {
  font-size: 20px;
  color: #6366f1;
}

.stat-label {
  font-size: 14px;
  color: rgba(255,255,255,0.5);
  margin-top: 4px;
}

.stat-divider {
  width: 1px;
  height: 50px;
  background: rgba(255,255,255,0.1);
}

/* 通用 section 样式 */
.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-tag {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(99,102,241,0.15);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #a5b4fc;
  margin-bottom: 16px;
}

.section-title {
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  margin: 0 0 12px;
}

.section-desc {
  font-size: 16px;
  color: rgba(255,255,255,0.5);
  margin: 0;
}

/* 游戏展示 */
.games-section {
  max-width: 1200px;
  margin: 0 auto 100px;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.games-showcase {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.game-card {
  position: relative;
  height: 380px;
  border-radius: 24px;
  overflow: hidden;
  text-decoration: none;
  color: #fff;
  animation: card-enter 0.6s ease-out backwards;
  animation-delay: var(--delay);
}

@keyframes card-enter {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
}

.card-glow {
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, var(--accent), transparent, var(--accent));
  border-radius: 26px;
  opacity: 0;
  transition: opacity 0.4s;
  z-index: 0;
}

.game-card:hover .card-glow {
  opacity: 0.6;
  filter: blur(20px);
}

.card-border {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 24px;
  z-index: 1;
  transition: border-color 0.3s;
}

.game-card:hover .card-border {
  border-color: var(--accent);
}

.card-cover {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.6s ease;
  z-index: 0;
}

.game-card:hover .card-cover {
  transform: scale(1.1);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.95) 100%);
  z-index: 1;
}

.card-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 28px;
  z-index: 2;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.card-tag {
  padding: 4px 10px;
  background: var(--accent);
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

.card-players {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(255,255,255,0.7);
}

.online-dot {
  width: 6px;
  height: 6px;
  background: #00ff88;
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

.card-title {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 6px;
}

.card-slogan {
  font-size: 14px;
  color: var(--accent);
  font-weight: 500;
  margin: 0 0 8px;
}

.card-desc {
  font-size: 14px;
  color: rgba(255,255,255,0.6);
  margin: 0 0 16px;
  line-height: 1.5;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.enter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  background: var(--accent);
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.3s;
}

.game-card:hover .enter-btn {
  transform: translateX(4px);
}

.card-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  z-index: 3;
  transition: left 0.6s;
}

.game-card:hover .card-shine {
  left: 100%;
}

/* 新闻区域 */
.news-section {
  max-width: 1200px;
  margin: 0 auto 100px;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.news-card {
  position: relative;
  height: 280px;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: #fff;
  cursor: pointer;
  animation: card-enter 0.6s ease-out backwards;
  animation-delay: var(--delay);
}

.news-card.featured {
  grid-column: span 2;
  grid-row: span 2;
  height: auto;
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
  background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.9) 100%);
}

.news-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
}

.news-tag {
  display: inline-block;
  padding: 4px 10px;
  background: rgba(255,255,255,0.15);
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 10px;
}

.news-title {
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 8px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-card.featured .news-title {
  font-size: 24px;
  -webkit-line-clamp: 3;
}

.news-summary {
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  margin: 0 0 12px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-card.featured .news-summary {
  -webkit-line-clamp: 3;
}

.news-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: rgba(255,255,255,0.5);
}

/* Footer */
.footer {
  border-top: 1px solid rgba(255,255,255,0.08);
  padding: 40px 24px;
  position: relative;
  z-index: 1;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 16px;
}

.brand-icon.small {
  width: 24px;
  height: 24px;
  font-size: 12px;
}

.footer-links {
  display: flex;
  gap: 24px;
}

.footer-links a {
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #fff;
}

.footer-copyright {
  font-size: 13px;
  color: rgba(255,255,255,0.3);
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

  .games-showcase {
    grid-template-columns: 1fr;
  }

  .news-grid {
    grid-template-columns: 1fr 1fr;
  }

  .news-card.featured {
    grid-column: span 2;
    grid-row: span 1;
    height: 280px;
  }

  .stats-bar {
    flex-wrap: wrap;
    gap: 24px;
    padding: 24px;
  }

  .stat-divider {
    display: none;
  }
}

@media (max-width: 600px) {
  .nav-links {
    display: none;
  }

  .news-grid {
    grid-template-columns: 1fr;
  }

  .news-card.featured {
    grid-column: span 1;
  }
}
</style>
