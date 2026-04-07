<template>
  <div class="home-page">
    <nav class="top-nav">
      <div class="brand">{{ siteMeta.gameName }}</div>
      <div class="nav-links">
        <a href="#channels">栏目</a>
        <a href="#timeline">赛季动态</a>
        <NuxtLink to="/news/activity">活动中心</NuxtLink>
      </div>
    </nav>

    <div class="bg-orb orb-1" />
    <div class="bg-orb orb-2" />
    <div class="bg-grid" />

    <header class="hero">
      <p class="tag">NEXT GEN GAME PORTAL</p>
      <h1>{{ siteMeta.gameName }} · 官方网站</h1>
      <p class="desc">
        赛博美学与战场叙事交织，获取第一手公告、活动与高胜率攻略。
      </p>
      <div class="hero-actions">
        <NuxtLink class="action-btn primary" to="/news/notice">查看最新公告</NuxtLink>
        <NuxtLink class="action-btn" to="/news/guide">新手攻略入口</NuxtLink>
      </div>
      <div class="countdown-box">
        <p>{{ siteMeta.eventName }} 限时活动倒计时</p>
        <strong>{{ countdown }}</strong>
      </div>
    </header>

    <section id="channels" class="channel-grid reveal">
      <NuxtLink
        v-for="item in channels"
        :key="item.key"
        class="channel-card"
        :to="`/news/${item.key}`"
      >
        <p class="card-sub">{{ item.en }}</p>
        <h2>{{ item.name }}</h2>
        <p class="card-desc">{{ item.desc }}</p>
        <span class="card-action">进入栏目 -></span>
      </NuxtLink>
    </section>

    <section id="timeline" class="timeline reveal">
      <h3>赛季动态</h3>
      <div class="timeline-row" v-for="(step, idx) in timeline" :key="idx">
        <span class="dot" />
        <div class="timeline-content">
          <p class="time">{{ step.time }}</p>
          <p class="title">{{ step.title }}</p>
          <p class="text">{{ step.text }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  async asyncData ({ $axios, error }) {
    try {
      const data = await $axios.$get('/api/site')
      return {
        rawCategories: data.categories || [],
        siteMeta: data.siteMeta || {}
      }
    } catch (e) {
      return {
        rawCategories: [],
        siteMeta: {
          gameName: '星穹裂隙',
          eventName: '星火远征'
        }
      }
    }
  },
  data () {
    return {
      rawCategories: this.rawCategories || [],
      siteMeta: this.siteMeta || {},
      countdown: '--',
      timer: null,
      timeline: [
        { time: '04/08', title: 'S3赛季开启', text: '新段位、新通行证与平衡性更新同步上线。' },
        { time: '04/15', title: '跨服锦标赛', text: '32支战队角逐总冠军，冠军可获限定称号。' },
        { time: '04/20', title: '联动剧情章节', text: '新增联动副本与角色剧情挑战任务。' }
      ]
    }
  },
  computed: {
    channels () {
      const tips = {
        notice: { en: 'NOTICE', desc: '版本公告、维护计划、功能更新。' },
        guide: { en: 'GUIDE', desc: '角色培养、阵容搭配、进阶技巧。' },
        activity: { en: 'EVENT', desc: '限时玩法、福利活动、赛事资讯。' }
      }
      return (this.rawCategories || []).map((item) => ({
        ...item,
        ...tips[item.key]
      }))
    }
  },
  mounted () {
    this.updateCountdown()
    this.timer = setInterval(this.updateCountdown, 1000)
    this.bindReveal()
  },
  beforeDestroy () {
    clearInterval(this.timer)
  },
  methods: {
    updateCountdown () {
      if (!this.siteMeta.eventDeadline) {
        this.countdown = '--'
        return
      }
      const target = new Date(this.siteMeta.eventDeadline).getTime()
      const diff = target - Date.now()
      if (diff <= 0) {
        this.countdown = '活动进行中'
        return
      }
      const day = Math.floor(diff / (24 * 3600 * 1000))
      const hour = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000))
      const min = Math.floor((diff % (3600 * 1000)) / (60 * 1000))
      const sec = Math.floor((diff % (60 * 1000)) / 1000)
      this.countdown = `${day}天 ${hour}时 ${min}分 ${sec}秒`
    },
    bindReveal () {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('show')
        })
      }, { threshold: 0.15 })
      this.$el.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    }
  }
}
</script>

<style scoped>
.home-page {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  padding: 72px 8vw;
  background: radial-gradient(circle at 20% 20%, #2a2a72 0%, #10142b 40%, #070914 100%);
  color: #f4f8ff;
}

.top-nav {
  position: sticky;
  top: 12px;
  z-index: 10;
  margin: 0 auto 28px;
  max-width: 1100px;
  padding: 12px 18px;
  border-radius: 14px;
  backdrop-filter: blur(10px);
  background: rgba(10, 16, 34, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-weight: 700;
}

.nav-links {
  display: flex;
  gap: 18px;
}

.nav-links a {
  color: #dce6ff;
  text-decoration: none;
}

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(12px);
  opacity: 0.35;
  animation: float 9s ease-in-out infinite;
}

.orb-1 {
  width: 280px;
  height: 280px;
  top: -40px;
  left: -60px;
  background: #7f5af0;
}

.orb-2 {
  width: 240px;
  height: 240px;
  right: -40px;
  bottom: 80px;
  background: #2cb67d;
  animation-delay: 1.2s;
}

.bg-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 30px 30px;
  mask-image: radial-gradient(circle at center, #000 35%, transparent 88%);
}

.hero {
  position: relative;
  z-index: 1;
  max-width: 780px;
}

.tag {
  display: inline-block;
  margin-bottom: 16px;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  font-size: 12px;
  letter-spacing: 1.8px;
}

h1 {
  margin: 0;
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.05;
  text-shadow: 0 0 24px rgba(123, 97, 255, 0.45);
}

.desc {
  margin-top: 18px;
  color: rgba(241, 246, 255, 0.88);
  font-size: 18px;
  line-height: 1.7;
  max-width: 620px;
}

.hero-actions {
  margin-top: 20px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.action-btn {
  display: inline-block;
  text-decoration: none;
  color: #eff4ff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  padding: 10px 14px;
}

.action-btn.primary {
  background: linear-gradient(90deg, #7f5af0, #4cc9f0);
  border: none;
}

.countdown-box {
  margin-top: 18px;
  max-width: 420px;
  border-left: 3px solid #6be6a9;
  padding-left: 14px;
}

.countdown-box p {
  margin: 0;
  color: #aec3ff;
}

.countdown-box strong {
  font-size: 24px;
}

.channel-grid {
  position: relative;
  z-index: 1;
  margin-top: 54px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.channel-card {
  display: block;
  text-decoration: none;
  color: #fff;
  padding: 22px 20px;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(10px);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.22);
  transition: transform 0.28s ease, border-color 0.28s ease;
}

.channel-card:hover {
  transform: translateY(-6px);
  border-color: rgba(142, 201, 255, 0.9);
}

.card-sub {
  margin: 0;
  font-size: 12px;
  opacity: 0.72;
  letter-spacing: 1.6px;
}

h2 {
  margin: 10px 0 12px;
  font-size: 28px;
}

.card-desc {
  margin: 0;
  color: rgba(233, 237, 255, 0.86);
  line-height: 1.7;
}

.card-action {
  display: inline-block;
  margin-top: 16px;
  color: #73e2a7;
  font-weight: 600;
}

.timeline {
  position: relative;
  z-index: 1;
  margin-top: 58px;
  max-width: 720px;
}

.timeline h3 {
  margin-bottom: 14px;
}

.timeline-row {
  display: flex;
  gap: 14px;
  margin-bottom: 18px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #73e2a7;
  margin-top: 7px;
  box-shadow: 0 0 12px #73e2a7;
}

.time {
  margin: 0 0 6px;
  color: #98b2ff;
}

.title {
  margin: 0;
  font-weight: 700;
}

.text {
  margin: 6px 0 0;
  color: rgba(233, 237, 255, 0.86);
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: all 0.7s ease;
}

.reveal.show {
  opacity: 1;
  transform: translateY(0);
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
</style>
