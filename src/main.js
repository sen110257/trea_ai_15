import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import App from './App.vue'
import './styles/index.css'

import Home from './views/Home.vue'
import Detail from './views/Detail.vue'
import Publish from './views/Publish.vue'
import Message from './views/Message.vue'
import Profile from './views/Profile.vue'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import EditProfile from './views/EditProfile.vue'
import MyPosts from './views/MyPosts.vue'
import MyFavorites from './views/MyFavorites.vue'
import Chat from './views/Chat.vue'
import Search from './views/Search.vue'

const routes = [
  { path: '/', name: 'Home', component: Home, meta: { title: '首页' } },
  { path: '/detail/:id', name: 'Detail', component: Detail, meta: { title: '笔记详情' } },
  { path: '/publish', name: 'Publish', component: Publish, meta: { title: '发布笔记', requiresAuth: true } },
  { path: '/message', name: 'Message', component: Message, meta: { title: '消息中心', requiresAuth: true } },
  { path: '/chat/:userId', name: 'Chat', component: Chat, meta: { title: '聊天', requiresAuth: true } },
  { path: '/profile', name: 'Profile', component: Profile, meta: { title: '个人中心' } },
  { path: '/login', name: 'Login', component: Login, meta: { title: '登录' } },
  { path: '/register', name: 'Register', component: Register, meta: { title: '注册' } },
  { path: '/edit-profile', name: 'EditProfile', component: EditProfile, meta: { title: '编辑资料', requiresAuth: true } },
  { path: '/my-posts', name: 'MyPosts', component: MyPosts, meta: { title: '我的发布', requiresAuth: true } },
  { path: '/my-favorites', name: 'MyFavorites', component: MyFavorites, meta: { title: '我的收藏', requiresAuth: true } },
  { path: '/search', name: 'Search', component: Search, meta: { title: '搜索' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '网红探店种草社区'
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(router)
app.use(ElementPlus, { locale: zhCn })
app.mount('#app')
