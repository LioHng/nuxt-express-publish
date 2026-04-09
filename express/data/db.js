module.exports = {
  // 平台首页的游戏列表
  games: [
    {
      id: 'wzry',
      name: '王者荣耀',
      slogan: '腾讯第一5V5英雄公平对战手游',
      cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      color: '#e4b563',
      desc: '国民级MOBA手游，百位英雄等你来战',
      players: '100M+'
    },
    {
      id: 'ys',
      name: '原神',
      slogan: '开放世界冒险游戏',
      cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      color: '#00c2ff',
      desc: '探索提瓦特大陆，开启奇幻冒险之旅',
      players: '60M+'
    }
  ],

  // 王者荣耀数据
  wzry: {
    siteMeta: {
      gameName: '王者荣耀',
      slogan: '腾讯第一5V5英雄公平对战手游',
      eventName: 'S35新赛季',
      eventDeadline: '2026-05-01T00:00:00+08:00'
    },
    categories: [
      { key: 'notice', name: '公告' },
      { key: 'guide', name: '攻略' },
      { key: 'activity', name: '活动' }
    ],
    articles: [
      {
        id: 'wzry-n-1',
        category: 'notice',
        title: 'S35赛季更新公告：新英雄「苍」震撼登场',
        summary: '新赛季全新英雄、皮肤系统优化与排位机制调整。',
        cover: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1400&q=80',
        author: '王者运营团队',
        publishTime: '2026-04-06 19:30',
        content: [
          'S35赛季将迎来全新战士英雄「苍」，拥有独特的变身机制，可在人形态与兽形态间切换。',
          '本次更新对排位机制进行了优化，新增巅峰赛预选功能，并调整了星耀以上段位的保星规则。',
          '皮肤系统迎来大升级，新增皮肤特效自定义功能，玩家可自由搭配技能特效颜色。',
          '感谢各位召唤师的支持，新赛季期待与您一同征战峡谷！'
        ]
      },
      {
        id: 'wzry-n-2',
        category: 'notice',
        title: '服务器维护通知：4月9日凌晨停机维护',
        summary: '维护期间将进行服务器优化与bug修复。',
        cover: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80',
        author: '技术支持',
        publishTime: '2026-04-07 09:00',
        content: [
          '为提升游戏体验，我们将在4月9日 01:00 - 05:00 进行停机维护。',
          '维护内容：服务器性能优化、网络延迟优化、部分英雄技能bug修复。',
          '维护完成后，将发放钻石*200 + 皮肤碎片*5 作为补偿奖励。',
          '如遇异常情况，请联系客服反馈。'
        ]
      },
      {
        id: 'wzry-g-1',
        category: 'guide',
        title: '打野位进阶：如何掌控节奏带飞全场',
        summary: '从刷野路线到Gank时机，全方位解析打野思路。',
        cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80',
        author: '国服第一打野',
        publishTime: '2026-04-05 12:10',
        content: [
          '打野是王者荣耀中最考验大局观的位置，开局路线选择直接影响前期的节奏。',
          '当前版本推荐红开，因为红BUFF的减速效果在前期Gank时更加实用。',
          'Gank时机要看线上兵线状态，优先帮优势路扩大优势，而不是盲目帮劣势路。',
          '中后期要时刻关注龙坑视野，暴君和主宰往往决定比赛走向。',
          '记住：一个好的打野，永远是让对面打野疲于奔命的那个！'
        ]
      },
      {
        id: 'wzry-g-2',
        category: 'guide',
        title: 'S35上分推荐：三大T0英雄助你快速冲分',
        summary: '版本强势英雄解析，助你轻松上王者。',
        cover: 'https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=1400&q=80',
        author: '王者攻略组',
        publishTime: '2026-04-04 22:45',
        content: [
          '中路推荐：不知火舞，高爆发加灵活位移，团战收割能力极强。',
          '对抗路推荐：吕布，真实伤害无视护甲，后期团战核心输出。',
          '发育路推荐：马可波罗，机动性强，后期成型后输出爆炸。',
          '这三个英雄在当前版本胜率都超过53%，是冲分的绝佳选择！'
        ]
      },
      {
        id: 'wzry-a-1',
        category: 'activity',
        title: '五五开黑节：限定皮肤免费领',
        summary: '组队参与对局，赢取五五限定皮肤与头像框。',
        cover: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1400&q=80',
        author: '活动策划',
        publishTime: '2026-04-03 18:00',
        content: [
          '活动时间：4月25日 - 5月10日',
          '活动期间，与好友组队完成指定场次对局即可获得开黑积分。',
          '累计积分可兑换五五限定皮肤「开黑战神」和专属头像框。',
          '邀请3名好友回归还可额外获得永久英雄自选礼包！',
          '更多详情请查看游戏内活动页面。'
        ]
      },
      {
        id: 'wzry-a-2',
        category: 'activity',
        title: '周末狂欢：双倍金币+经验限时开启',
        summary: '本周末所有对局金币与经验翻倍！',
        cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80',
        author: '活动运营',
        publishTime: '2026-04-02 10:00',
        content: [
          '活动时间：4月8日-4月9日（周六、周日）',
          '活动期间，所有匹配、排位对局金币奖励翻倍！',
          '同时经验获取也翻倍，升级更快速！',
          '不要错过这个快速积累资源的好机会！'
        ]
      }
    ]
  },

  // 原神数据
  ys: {
    siteMeta: {
      gameName: '原神',
      slogan: '开放世界冒险游戏',
      eventName: '4.5版本「蔚海未离」',
      eventDeadline: '2026-05-15T00:00:00+08:00'
    },
    categories: [
      { key: 'notice', name: '公告' },
      { key: 'guide', name: '攻略' },
      { key: 'activity', name: '活动' }
    ],
    articles: [
      {
        id: 'ys-n-1',
        category: 'notice',
        title: '4.5版本更新：枫丹新区域「蔚海群岛」开放',
        summary: '全新海域地图、新角色「艾琳娜」与深海秘境挑战。',
        cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
        author: '原神运营团队',
        publishTime: '2026-04-06 20:00',
        content: [
          '4.5版本将开放枫丹海域全新区域「蔚海群岛」，玩家可驾驶帆船探索神秘海岛。',
          '新角色「艾琳娜」为水元素弓箭手，拥有独特的潮汐战技与召唤海灵的大招。',
          '新增深海秘境副本，挑战成功可获得新圣遗物套装「深海之歌」。',
          '同时新增海上世界Boss「海渊之主」，掉落艾琳娜突破材料。'
        ]
      },
      {
        id: 'ys-n-2',
        category: 'notice',
        title: '预下载开启：4.5版本客户端预载已开放',
        summary: '提前下载客户端，版本更新后即可第一时间体验新内容。',
        cover: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=80',
        author: '技术团队',
        publishTime: '2026-04-07 10:00',
        content: [
          '4.5版本预下载现已开放，PC端与移动端均可提前下载资源包。',
          '预下载完成后，版本更新时将自动解压安装，大幅缩短等待时间。',
          '版本更新维护预计持续5小时，届时将发放原石*600作为补偿。',
          '建议玩家提前完成预下载，以便第一时间体验新版本内容。'
        ]
      },
      {
        id: 'ys-g-1',
        category: 'guide',
        title: '艾琳娜全方位培养指南：武器、圣遗物与配队',
        summary: '新版本主C角色培养攻略，从零到毕业一网打尽。',
        cover: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1400&q=80',
        author: '攻略组·星尘',
        publishTime: '2026-04-05 14:30',
        content: [
          '武器推荐：五星首选「潮汐之咏」，四星可选「绝弦」或「弓藏」。',
          '圣遗物首选「深海之歌」4件套，次选「沉沦」4件套，主词条攻击/水伤/暴击。',
          '天赋升级优先级：元素爆发 > 元素战技 > 普通攻击。',
          '配队建议：艾琳娜+芙宁娜+万叶+班尼特，是目前测试服最强阵容。',
          '副C位可考虑行秋或夜兰，组成双水共鸣提升生存能力。'
        ]
      },
      {
        id: 'ys-g-2',
        category: 'guide',
        title: '深海秘境通关攻略：机制详解与阵容推荐',
        summary: '新副本BOSS机制解析，高效刷取圣遗物指南。',
        cover: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1400&q=80',
        author: '深渊速通组',
        publishTime: '2026-04-04 16:20',
        content: [
          '深海秘境BOSS「海渊之主」有三个阶段，每阶段有独特的护盾机制。',
          '第一阶段：破除水盾需要高频元素攻击，推荐使用雷元素角色如刻晴、菲谢尔。',
          '第二阶段BOSS会召唤小怪，优先清理可获得增益BUFF。',
          '第三阶段为输出窗口期，建议保留大招在此阶段爆发。',
          '推荐阵容：雷神国家队、超绽放队、蒸发队均可高效通关。'
        ]
      },
      {
        id: 'ys-a-1',
        category: 'activity',
        title: '「蔚海寻宝」限时活动：探索海岛赢取原石',
        summary: '完成海岛探索任务，累计可获得原石*1600。',
        cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
        author: '活动策划',
        publishTime: '2026-04-03 18:00',
        content: [
          '活动时间：4月15日 - 5月6日',
          '活动期间，探索蔚海群岛的各个岛屿，完成藏宝图碎片收集。',
          '集齐全部碎片可解锁隐藏宝箱，获得原石*1600与限定翅膀「海风之翼」。',
          '完成每日委托还可获得活动代币，兑换天赋书与摩拉。',
          '不要错过这个获取丰厚奖励的机会！'
        ]
      },
      {
        id: 'ys-a-2',
        category: 'activity',
        title: '七圣召唤新赛季：深海卡组强势登场',
        summary: '新卡牌、新骰子、新赛季奖励更新！',
        cover: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1400&q=80',
        author: '游戏运营',
        publishTime: '2026-04-02 15:00',
        content: [
          '七圣召唤第四赛季「深海之影」正式开启！',
          '新增角色卡：艾琳娜、芙宁娜、那维莱特。',
          '新增事件卡：潮汐之力、深海祝福、海灵召唤。',
          '赛季奖励更新：达到等级10可获得限定卡背。',
          '快来挑战新的卡组构筑吧！'
        ]
      }
    ]
  }
}
