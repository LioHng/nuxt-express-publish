export const categories = [
  { key: 'notice', name: '公告' },
  { key: 'guide', name: '攻略' },
  { key: 'activity', name: '活动' }
]

export const siteMeta = {
  gameName: '星穹裂隙',
  slogan: '全平台科幻战术竞技手游',
  eventName: '星火远征',
  eventDeadline: '2026-05-01T00:00:00+08:00'
}

export const articles = [
  {
    id: 'n-1001',
    category: 'notice',
    title: '4月版本更新公告：新地图「风暴海岸」上线',
    summary: '新增海岸战场玩法、跨服匹配优化与画质升级补丁。',
    cover: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1400&q=80',
    author: '运营团队',
    publishTime: '2026-04-06 19:30',
    content: [
      '本次版本更新将开启全新区域「风暴海岸」，玩家可在潮汐循环机制中进行资源争夺。',
      '我们同步优化了跨服匹配逻辑，降低高峰期排队时长，并提升了弱网环境下的同步稳定性。',
      '感谢各位玩家持续反馈，欢迎在社区继续提交建议，我们会在后续版本持续迭代。'
    ]
  },
  {
    id: 'n-1002',
    category: 'notice',
    title: '服务器维护通知：4月9日凌晨停机2小时',
    summary: '维护期间将进行数据库迁移与排行榜结算修复。',
    cover: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80',
    author: '技术支持',
    publishTime: '2026-04-07 09:00',
    content: [
      '为保障后续版本稳定性，我们将在4月9日 01:00 - 03:00 进行停机维护。',
      '维护完成后，邮件将补发体力药剂与金币礼包，请及时登录领取。',
      '若遇到异常，请通过客服中心提交角色ID与问题截图，便于快速排查。'
    ]
  },
  {
    id: 'g-2001',
    category: 'guide',
    title: '新手速成：开服72小时资源最大化路线',
    summary: '主线推进、体力分配与核心角色培养一图看懂。',
    cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80',
    author: '攻略组·阿曜',
    publishTime: '2026-04-05 12:10',
    content: [
      '第一天优先推主线到开放竞技场，尽量不要分散升级材料。',
      '体力建议优先投入突破本，再刷装备副本，避免前期金币短缺。',
      '第三天开始根据阵容定位，集中培养主C与一名副C，确保活动本效率。'
    ]
  },
  {
    id: 'g-2002',
    category: 'guide',
    title: 'PVP阵容推荐：当前版本三套T1上分队',
    summary: '控制爆发、反打续航、快速突进三种流派实战解析。',
    cover: 'https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=1400&q=80',
    author: '竞技场TOP10',
    publishTime: '2026-04-04 22:45',
    content: [
      '控制爆发队适合先手玩家，通过连续眩晕打出高爆发秒杀。',
      '反打续航队强调站场能力，推荐在对手高爆发环境使用。',
      '快速突进队依赖高练度装备，成型后可在短时间结束战斗。'
    ]
  },
  {
    id: 'a-3001',
    category: 'activity',
    title: '限定活动「星火远征」开启，参与赢专属皮肤',
    summary: '完成七日挑战即可解锁限定头像框与动态称号。',
    cover: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1400&q=80',
    author: '活动策划',
    publishTime: '2026-04-03 18:00',
    content: [
      '活动期间每日将解锁新的远征任务，完成后可获得远征勋章。',
      '累计勋章可兑换限定皮肤「星火先驱」，活动结束后暂不返场。',
      '邀请好友组队参与可额外获取加速券，建议组队推进以提高收益。'
    ]
  }
]

export function getCategoryName (key) {
  const item = categories.find((category) => category.key === key)
  return item ? item.name : '未知栏目'
}

export function getArticlesByCategory (key) {
  return articles.filter((article) => article.category === key)
}

export function getArticleById (id) {
  return articles.find((article) => article.id === id)
}
