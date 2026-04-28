<template>
  <div class="profile-page">
    <div class="profile-header">
      <div class="bg-gradient"></div>
      
      <div class="header-content">
        <div class="user-info">
          <img 
            class="avatar" 
            :src="currentUser.avatar" 
            :alt="currentUser.username"
          >
          <div class="user-text">
            <h2 class="username">{{ currentUser.username }}</h2>
            <p class="bio" v-if="currentUser.bio">{{ currentUser.bio }}</p>
            <p class="bio" v-else>这个人很懒，什么都没写...</p>
          </div>
          <div class="edit-btn" @click="goEditProfile" v-if="isLoggedIn">
            <el-icon><MoreFilled /></el-icon>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-item">
            <span class="stat-number">{{ formatNumber(currentUser.posts || 0) }}</span>
            <span class="stat-label">笔记</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item" @click="goFollowers">
            <span class="stat-number">{{ formatNumber(currentUser.followers || 0) }}</span>
            <span class="stat-label">关注者</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item" @click="goFollowing">
            <span class="stat-number">{{ formatNumber(currentUser.following || 0) }}</span>
            <span class="stat-label">关注</span>
          </div>
        </div>

        <div class="login-prompt" v-if="!isLoggedIn">
          <p class="prompt-text">登录后可查看个人数据</p>
          <el-button type="primary" @click="goLogin">立即登录</el-button>
        </div>
      </div>
    </div>

    <div class="profile-tabs">
      <div class="tabs">
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'posts' }"
          @click="activeTab = 'posts'"
        >
          <el-icon><MoreFilled /></el-icon>
          <span>笔记</span>
        </div>
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'collects' }"
          @click="activeTab = 'collects'"
        >
          <el-icon><StarFilled /></el-icon>
          <span>收藏</span>
        </div>
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'likes' }"
          @click="activeTab = 'likes'"
        >
          <el-icon><StarFilled /></el-icon>
          <span>赞过</span>
        </div>
      </div>
    </div>

    <div class="profile-content">
      <div v-if="activeTab === 'posts'" class="content-tab">
        <div class="masonry-container">
          <div 
            v-for="(note, index) in myPosts" 
            :key="note.id" 
            class="masonry-item"
          >
            <div class="note-card" @click="goDetail(note.id)">
              <img 
                class="note-image" 
                :src="note.images[0]" 
                :alt="note.title"
              >
              <div class="note-overlay">
                <div class="note-stats">
                  <span class="stat-item">
                    <el-icon><StarFilled /></el-icon>
                    <span>{{ note.likes }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="empty-state" v-if="myPosts.length === 0">
          <el-icon class="empty-icon"><Picture /></el-icon>
          <p class="empty-text">还没有发布笔记</p>
          <el-button type="primary" @click="goPublish" v-if="isLoggedIn">去发布</el-button>
        </div>
      </div>

      <div v-else-if="activeTab === 'collects'" class="content-tab">
        <div class="masonry-container">
          <div 
            v-for="(note, index) in myCollects" 
            :key="note.id" 
            class="masonry-item"
          >
            <div class="note-card" @click="goDetail(note.id)">
              <img 
                class="note-image" 
                :src="note.images[0]" 
                :alt="note.title"
              >
              <div class="note-overlay">
                <div class="note-stats">
                  <span class="stat-item">
                    <el-icon><StarFilled /></el-icon>
                    <span>{{ note.likes }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="empty-state" v-if="myCollects.length === 0">
          <el-icon class="empty-icon"><StarFilled /></el-icon>
          <p class="empty-text">还没有收藏内容</p>
          <el-button type="primary" @click="goHome" v-if="isLoggedIn">去发现</el-button>
        </div>
      </div>

      <div v-else class="content-tab">
        <div class="masonry-container">
          <div 
            v-for="(note, index) in myLikes" 
            :key="note.id" 
            class="masonry-item"
          >
            <div class="note-card" @click="goDetail(note.id)">
              <img 
                class="note-image" 
                :src="note.images[0]" 
                :alt="note.title"
              >
              <div class="note-overlay">
                <div class="note-stats">
                  <span class="stat-item">
                    <el-icon><StarFilled /></el-icon>
                    <span>{{ note.likes }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="empty-state" v-if="myLikes.length === 0">
          <el-icon class="empty-icon"><StarFilled /></el-icon>
          <p class="empty-text">还没有赞过内容</p>
          <el-button type="primary" @click="goHome" v-if="isLoggedIn">去发现</el-button>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-title">
        <el-icon><MoreFilled /></el-icon>
        <span>设置</span>
      </div>
      <div class="settings-list">
        <div class="setting-item" @click="goMyPosts">
          <div class="setting-left">
            <el-icon class="setting-icon" style="color: #FF6B9D"><MoreFilled /></el-icon>
            <span class="setting-label">我的发布</span>
          </div>
          <el-icon class="setting-arrow"><ArrowRight /></el-icon>
        </div>
        <div class="setting-item" @click="goMyFavorites">
          <div class="setting-left">
            <el-icon class="setting-icon" style="color: #FFD93D"><StarFilled /></el-icon>
            <span class="setting-label">我的收藏</span>
          </div>
          <el-icon class="setting-arrow"><ArrowRight /></el-icon>
        </div>
        <div class="setting-item" @click="goHistory">
          <div class="setting-left">
            <el-icon class="setting-icon" style="color: #42A5F5"><MoreFilled /></el-icon>
            <span class="setting-label">浏览历史</span>
          </div>
          <el-icon class="setting-arrow"><ArrowRight /></el-icon>
        </div>
        <div class="setting-item" @click="goSettings">
          <div class="setting-left">
            <el-icon class="setting-icon" style="color: #78909C"><MoreFilled /></el-icon>
            <span class="setting-label">账号设置</span>
          </div>
          <el-icon class="setting-arrow"><ArrowRight /></el-icon>
        </div>
      </div>

      <div class="logout-section" v-if="isLoggedIn">
        <el-button block type="danger" plain @click="handleLogout">退出登录</el-button>
      </div>
    </div>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  StarFilled,
  ArrowRight, UserFilled, Plus, Close, MoreFilled
} from '@element-plus/icons-vue'
import { getMyPosts, getMyCollections, getAllNotes, getCurrentUser, isLoggedIn as checkLoggedIn, logout } from '@/data/mockData'
import BottomNav from '@/components/BottomNav.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const activeTab = ref('posts')
const currentUser = ref({
  id: 0,
  username: '未登录用户',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20placeholder%20simple&image_size=square',
  bio: '',
  followers: 0,
  following: 0,
  posts: 0
})
const isLoggedIn = ref(false)

const myPosts = computed(() => {
  if (!isLoggedIn.value) return []
  const customPosts = getMyPosts()
  if (customPosts.length > 0) return customPosts
  return getAllNotes().slice(0, 4)
})

const myCollects = computed(() => {
  if (!isLoggedIn.value) return []
  return getMyCollections()
})

const myLikes = computed(() => {
  if (!isLoggedIn.value) return []
  return getAllNotes().filter(n => n.isLiked).slice(0, 3)
})

const formatNumber = (num) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num
}

const goEditProfile = () => {
  router.push('/edit-profile')
}

const goLogin = () => {
  router.push('/login')
}

const goPublish = () => {
  router.push('/publish')
}

const goHome = () => {
  router.push('/')
}

const goDetail = (id) => {
  router.push(`/detail/${id}`)
}

const goMyPosts = () => {
  if (!isLoggedIn.value) {
    router.push('/login')
    return
  }
  router.push('/my-posts')
}

const goMyFavorites = () => {
  if (!isLoggedIn.value) {
    router.push('/login')
    return
  }
  router.push('/my-favorites')
}

const goHistory = () => {
  ElMessage('浏览历史功能开发中')
}

const goSettings = () => {
  ElMessage('账号设置功能开发中')
}

const goFollowers = () => {
  ElMessage('关注者列表功能开发中')
}

const goFollowing = () => {
  ElMessage('关注列表功能开发中')
}

const handleLogout = () => {
  ElMessageBox.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    logout()
    isLoggedIn.value = false
    currentUser.value = {
      id: 0,
      username: '未登录用户',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20placeholder%20simple&image_size=square',
      bio: '',
      followers: 0,
      following: 0,
      posts: 0
    }
    ElMessage.success('已退出登录')
  }).catch(() => {})
}

onMounted(() => {
  isLoggedIn.value = checkLoggedIn()
  if (isLoggedIn.value) {
    currentUser.value = getCurrentUser()
  } else {
    currentUser.value = {
      id: 0,
      username: '未登录用户',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20placeholder%20simple&image_size=square',
      bio: '',
      followers: 0,
      following: 0,
      posts: 0
    }
  }
})
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: var(--gradient-bg);
  padding-bottom: 80px;
}

.profile-header {
  position: relative;
  padding-bottom: 24px;
}

.bg-gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 200px;
  background: var(--gradient-primary);
  border-bottom-left-radius: var(--radius-xl);
  border-bottom-right-radius: var(--radius-xl);
}

.header-content {
  position: relative;
  z-index: 1;
  padding: 16px;
  padding-top: calc(16px + env(safe-area-inset-top, 0px));
}

.user-info {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
}

.user-info .avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: var(--shadow-md);
}

.user-text {
  flex: 1;
  padding-top: 8px;
}

.username {
  font-size: 18px;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 4px;
}

.bio {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
}

.edit-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all var(--transition-fast);
}

.edit-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.edit-btn .el-icon {
  font-size: 18px;
  color: white;
}

.stats-row {
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-sm);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.stat-item:hover {
  transform: scale(1.05);
}

.stat-number {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.stat-divider {
  width: 1px;
  height: 32px;
  background: rgba(0, 0, 0, 0.08);
}

.login-prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.prompt-text {
  font-size: 13px;
  color: var(--text-secondary);
}

.profile-tabs {
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-light);
  margin: 0 16px;
  border-radius: var(--radius-lg);
}

.tabs {
  display: flex;
  justify-content: space-around;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 24px;
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.tab-item:hover {
  color: var(--primary-color);
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 32px;
  height: 3px;
  background: var(--gradient-primary);
  border-radius: 2px;
}

.tab-item .el-icon {
  font-size: 20px;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}

.tab-item span {
  font-size: 12px;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}

.tab-item.active .el-icon,
.tab-item.active span {
  color: var(--primary-color);
}

.profile-content {
  padding: 16px;
}

.masonry-container {
  column-count: 2;
  column-gap: 12px;
}

.masonry-item {
  break-inside: avoid;
  margin-bottom: 12px;
}

.note-card {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-normal);
}

.note-card:hover {
  transform: translateY(-4px);
}

.note-card .note-image {
  width: 100%;
  height: auto;
  display: block;
  transition: transform var(--transition-slow);
}

.note-card:hover .note-image {
  transform: scale(1.05);
}

.note-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.5) 100%);
}

.note-stats {
  display: flex;
  gap: 8px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  color: white;
  font-size: 12px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
}

.empty-state .empty-icon {
  font-size: 48px;
  color: var(--text-light);
  margin-bottom: 12px;
}

.empty-state .empty-text {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.settings-section {
  padding: 0 16px;
}

.settings-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.settings-list {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: 0 16px;
  border: 1px solid var(--border-light);
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  transform: translateX(4px);
}

.setting-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.setting-icon {
  font-size: 20px;
}

.setting-label {
  font-size: 14px;
  color: var(--text-primary);
}

.setting-arrow {
  font-size: 16px;
  color: var(--text-light);
}

.logout-section {
  margin-top: 24px;
}

.logout-section :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 12px;
}
</style>
