import env from './plugins/env'

export default {
  // Nuxt.js 版本
  version: '2.15.8',

  // 推荐用 runtime config 代替 process.env
  publicRuntimeConfig: {
    SELF_ENV: env.SELF_ENV,
    API_URL: env.API_URL
  },

  // 全局 CSS
  css: [
  ],

  // 插件
  plugins: [
  ],

  // 组件自动导入
  components: true,

  // 模块
  buildModules: [
  ],

  // 模块
  modules: [
    '@nuxtjs/axios'
  ],

  // 构建配置
  build: {
  },

  axios: {
    baseURL: '/'
  },

  serverMiddleware: [
    { path: '/api', handler: '~/mock/index.js' }
  ],

  router: {
    middleware: 'auth',
    // 扩展路由
    extendRoutes (routes, resolve) {
      let newRouters = [...routes];
      console.log(routes);
    }
  },
  
  generate: {
    dir: 'demo'
  },
  
  // 服务器配置
  server: {
    port: 3000,
    host: 'localhost'
  },

  // 元信息
  head: {
    title: 'Nuxt 2.15.8 Demo',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Nuxt 2.15.8 示例项目' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  }
}
