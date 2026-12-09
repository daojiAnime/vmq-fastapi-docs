import type { NavData } from './types'

export const NAV_DATA: NavData[] = [
  {
    title: '常用工具',
    items: [
      {
        icon: 'https://cv.devtool.tech/icon.svg',
        title: '一纸简历',
        badge: {
          text: '茂神牛批',
          type: 'info',
        },
        desc: '一纸简历',
        link: 'https://cv.devtool.tech/'
      },
      {
        icon: 'https://tinypng.com/images/apple-touch-icon.png',
        title: 'TinyPNG',
        badge: {
          text: '茂神牛批',
          type: 'tip',
        },
        desc: '在线图片压缩工具',
        link: 'https://tinypng.com'
      },
      {
        icon: 'https://devtool.tech/logo.svg',
        title: '开发者武器库',
        badge: {
          text: '茂神牛批',
          type: 'warning',
        },
        desc: '开发者武器库，做开发者最专业最好用的专业工具箱',
        link: 'https://devtool.tech'
      },
      {
        icon: 'https://tool.lu/favicon.ico',
        title: '在线工具',
        badge: {
          text: '茂神牛批',
          type: 'danger',
        },
        desc: '开发人员的工具箱',
        link: 'https://tool.lu'
      },
      {
        icon: 'https://static.json.cn/r/img/favicon/favicon.ico',
        title: 'Json 中文网',
        badge: {
          text: '请给茂茂点点小星星哦',
          type: 'info',
        },
        desc: 'JSON 在线解析及格式化验证',
        link: 'https://www.json.cn'
      }
    ]
  },
  {
    title: '自建私域',
    items: [
      {
        icon: '/icons/futbot.svg',
        title: 'FutBot生产环境',
        desc: 'FUT 工作台生产环境',
        link: 'https://189.24.77.141:48782/'
      },
      {
        icon: '/icons/beszel.svg',
        title: 'Beszel 服务器监控',
        desc: 'ea 宿主机与 Docker 容器资源监控',
        link: 'https://189.24.77.141:48783/'
      },
      {
        icon: '/apple-touch-icon.png',
        title: 'Nezha 主服务器监控',
        link: 'http://nezha.daojinobb.eu.org:34569'
      },
      {
        icon: '/apple-touch-icon.png',
        title: 'Nezha 节点服务器监控',
        link: 'http://bk-nezha.daojinobb.eu.org:34569'
      },
      {
        icon: '/icon.svg',
        title: 'Uptime Kuma 监控GRPC服务',
        link: 'http://35.177.216.215:23001'
      },
      {
        icon: 'https://s1.sentry-cdn.com/_static/203e3c253b6187d9b543b68ccc88b010/sentry/images/favicon.png',
        title: 'Sentry 错误监控',
        link: 'https://daoji-studio.sentry.io/organizations/daoji-studio/issues/?project=4510791496892416&statsPeriod=14d'
      },
      // {
      //   icon: 'https://avatars.githubusercontent.com/u/22225832?s=280&v=4',
      //   title: 'FutBot生产Portainer',
      //   link: 'http://47.243.239.166:9000/'
      // },
      {
        icon: 'https://avatars.githubusercontent.com/u/22225832?s=280&v=4',
        title: 'FutBot Backend Portainer',
        link: 'http://18.171.136.70:9000/'
      },
      {
        icon: 'https://dozzle.dev/logo.svg',
        title: 'FutBot Middle 日志',
        link: 'https://webdz.daojinobb.eu.org/'
      },
      {
        icon: 'https://dozzle.dev/logo.svg',
        title: 'FutBot Backend 日志',
        link: 'http://18.171.136.70:8080/'
      }
    ]
  },
  {
    title: 'AI 导航',
    items: [
      {
        icon: '/icons/chatgpt.png',
        title: 'ChatGPT',
        link: 'https://chat.openai.com/chat'
      },
      {
        icon: 'https://www.notion.so/images/logo-ios.png',
        title: 'Notion AI（笔记）',
        link: 'https://www.notion.so'
      },
      {
        icon: 'https://www.midjourney.com/apple-touch-icon.png',
        title: 'Midjourney（绘画）',
        link: 'https://www.midjourney.com'
      },
      {
        icon: 'https://global-uploads.webflow.com/59deb588800ae30001ec19c9/5d4891e0e260e3c1bc37b100_beautiful%20ai%20favicon%20%20blue%20square.png',
        title: 'Beautiful.ai（PPT）',
        link: 'https://www.beautiful.ai'
      }
    ]
  },
  {
    title: '摸鱼专用',
    items: [
      {
        icon: 'https://momoyu.cc/icon-192.png',
        title: '摸摸鱼热榜',
        // desc: '聚合每日热门、搞笑、有趣、适合摸鱼的资讯',
        link: 'https://momoyu.cc'
      }
    ]
  }
]