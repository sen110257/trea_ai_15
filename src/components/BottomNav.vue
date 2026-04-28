<template>
  <nav class="bottom-nav">
    <ul>
      <router-link to="/" v-slot="{ isActive, navigate }">
        <li @click="navigate">
          <div :class="{ active: isActive }">
            <el-icon class="nav-icon"><HomeFilled /></el-icon>
            <span class="nav-text">首页</span>
          </div>
        </li>
      </router-link>
      
      <router-link to="/search" v-slot="{ isActive, navigate }">
        <li @click="navigate">
          <div :class="{ active: isActive }">
            <el-icon class="nav-icon"><Search /></el-icon>
            <span class="nav-text">发现</span>
          </div>
        </li>
      </router-link>
      
      <li class="publish-btn" @click="goPublish">
        <div class="publish-icon-wrapper">
          <el-icon class="nav-icon"><Plus /></el-icon>
        </div>
      </li>
      
      <router-link to="/message" v-slot="{ isActive, navigate }">
        <li @click="navigate">
          <div :class="{ active: isActive }" style="position: relative;">
            <el-icon class="nav-icon"><ChatDotRound /></el-icon>
            <span class="nav-text">消息</span>
            <span v-if="unreadCount > 0" class="badge">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
          </div>
        </li>
      </router-link>
      
      <router-link to="/profile" v-slot="{ isActive, navigate }">
        <li @click="navigate">
          <div :class="{ active: isActive }">
            <el-icon class="nav-icon"><UserFilled /></el-icon>
            <span class="nav-text">我的</span>
          </div>
        </li>
      </router-link>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { HomeFilled, Search, Plus, ChatDotRound, UserFilled } from '@element-plus/icons-vue'
import { messages, chatList, isLoggedIn } from '@/data/mockData'

const router = useRouter()

const unreadCount = computed(() => {
  const msgUnread = messages.filter(m => !m.isRead).length
  const chatUnread = chatList.reduce((sum, c) => sum + c.unread, 0)
  return msgUnread + chatUnread
})

const goPublish = () => {
  if (isLoggedIn()) {
    router.push('/publish')
  } else {
    router.push({ name: 'Login', query: { redirect: '/publish' } })
  }
}
</script>

<style scoped>
</style>
