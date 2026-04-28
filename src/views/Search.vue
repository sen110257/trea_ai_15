<template>
  <div class="search-page">
    <header class="search-header">
      <div class="search-bar">
        <div class="back-btn" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
        </div>
        <div class="search-input-wrapper">
          <el-icon class="search-icon"><Search /></el-icon>
          <input 
            type="text" 
            v-model="searchKeyword" 
            placeholder="搜索美食、景点、好物..."
            @keyup.enter="handleSearch"
            ref="searchInput"
            autofocus
          >
          <el-icon v-if="searchKeyword" class="clear-icon" @click="clearSearch"><Close /></el-icon>
        </div>
        <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
      </div>
    </header>

    <div class="search-content" v-if="!hasSearched">
      <div class="history-section" v-if="searchHistory.length > 0">
        <div class="section-header">
          <span class="section-title">搜索历史</span>
          <el-icon class="clear-btn" @click="clearHistory"><Close /></el-icon>
        </div>
        <div class="history-tags">
          <span 
            v-for="(item, index) in searchHistory" 
            :key="index"
            class="history-tag"
            @click="searchHistoryItem(item)"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <div class="hot-section">
        <div class="section-header">
          <span class="section-title">
            <el-icon><StarFilled /></el-icon>
            热门搜索
          </span>
        </div>
        <div class="hot-tags">
          <div 
            v-for="(item, index) in hotSearchList" 
            :key="item"
            class="hot-tag-item"
            @click="searchHistoryItem(item)"
          >
            <span class="rank" :class="{ top: index < 3 }">{{ index + 1 }}</span>
            <span class="tag-text">{{ item }}</span>
          </div>
        </div>
      </div>

      <div class="category-section">
        <div class="section-header">
          <span class="section-title">热门分类</span>
        </div>
        <div class="category-grid">
          <div 
            v-for="category in categories" 
            :key="category.id" 
            class="category-item"
            @click="searchByCategory(category)"
          >
            <div class="category-icon" :style="{ background: category.color + '20', color: category.color }">
              <el-icon><component :is="getIconName(category.icon)" /></el-icon>
            </div>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="search-results" v-else>
      <div class="filter-bar">
        <div class="filter-tabs">
          <span 
            class="filter-tab" 
            :class="{ active: activeFilter === 'all' }"
            @click="activeFilter = 'all'"
          >全部</span>
          <span 
            class="filter-tab" 
            :class="{ active: activeFilter === 'notes' }"
            @click="activeFilter = 'notes'"
          >笔记</span>
          <span 
            class="filter-tab" 
            :class="{ active: activeFilter === 'users' }"
            @click="activeFilter = 'users'"
          >用户</span>
        </div>
        <el-dropdown @command="handleSort">
          <span class="sort-btn">
            {{ sortLabel }}
            <el-icon><MoreFilled /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="default">默认排序</el-dropdown-item>
              <el-dropdown-item command="newest">最新发布</el-dropdown-item>
              <el-dropdown-item command="hotest">最多点赞</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <div v-if="activeFilter === 'all' || activeFilter === 'notes'" class="notes-results">
        <div class="results-header" v-if="filteredNotes.length > 0">
          <span>找到 <span class="highlight">{{ filteredNotes.length }}</span> 篇相关笔记</span>
        </div>
        
        <div class="masonry-container">
          <div 
            v-for="(note, index) in filteredNotes" 
            :key="note.id" 
            class="masonry-item"
          >
            <div class="note-card" @click="goDetail(note.id)">
              <img 
                class="note-image" 
                :src="note.images[0]" 
                :alt="note.title"
              >
              <div class="note-info">
                <h4 class="note-title">{{ note.title }}</h4>
                <div class="note-footer">
                  <img class="avatar" :src="note.user.avatar" :alt="note.user.username">
                  <span class="username">{{ note.user.username }}</span>
                  <span class="likes">
                    <el-icon><StarFilled /></el-icon>
                    {{ note.likes }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeFilter === 'users'" class="users-results">
        <div class="results-header" v-if="filteredUsers.length > 0">
          <span>找到 <span class="highlight">{{ filteredUsers.length }}</span> 个相关用户</span>
        </div>

        <div class="users-list">
          <div 
            v-for="user in filteredUsers" 
            :key="user.id" 
            class="user-item"
            @click="goUserProfile(user.id)"
          >
            <img class="avatar" :src="user.avatar" :alt="user.username">
            <div class="user-info">
              <h4 class="username">{{ user.username }}</h4>
              <p class="user-bio">{{ user.bio }}</p>
              <div class="user-stats">
                <span>{{ formatNumber(user.followers) }} 关注者</span>
                <span>{{ formatNumber(user.posts) }} 笔记</span>
              </div>
            </div>
            <el-button 
              type="primary" 
              size="small" 
              class="follow-btn"
              @click.stop="toggleFollow(user)"
            >
              {{ user.isFollowing ? '已关注' : '+ 关注' }}
            </el-button>
          </div>
        </div>
      </div>

      <div class="empty-state" v-if="!hasResults">
        <el-icon class="empty-icon"><Search /></el-icon>
        <p class="empty-text">没有找到相关内容</p>
        <p class="empty-subtext">换个关键词试试吧</p>
      </div>
    </div>

    <BottomNav v-if="!hasSearched" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  ArrowLeft, Search, Close,
  StarFilled,
  Food, CoffeeCup, Camera, 
  ShoppingBag, Location, Dish, House, MoreFilled
} from '@element-plus/icons-vue'
import { categories, getAllNotes, users } from '@/data/mockData'
import BottomNav from '@/components/BottomNav.vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const searchKeyword = ref('')
const hasSearched = ref(false)
const activeFilter = ref('all')
const sortType = ref('default')
const searchHistory = ref([])
const searchInput = ref(null)
const notesData = ref([])

const hotSearchList = [
  '奶茶店推荐', '周末去哪玩', '网红打卡', '咖啡店',
  '美食探店', '穿搭分享', '旅行日记', '好物推荐',
  '拍照好去处', '健身打卡'
]

const iconMap = {
  'Food': Food,
  'CoffeeCup': CoffeeCup,
  'Camera': Camera,
  'ShoppingBag': ShoppingBag,
  'Location': Location,
  'Dish': Dish,
  'StarFilled': StarFilled,
  'House': House,
  'MoreFilled': MoreFilled
}

const sortLabel = computed(() => {
  switch (sortType.value) {
    case 'newest': return '最新'
    case 'hotest': return '最热'
    default: return '默认'
  }
})

const filteredNotes = computed(() => {
  if (!searchKeyword.value && !selectedCategory.value) return notesData.value
  
  let result = [...notesData.value]
  
  if (selectedCategory.value) {
    result = result.filter(n => n.category?.id === selectedCategory.value.id)
  }
  
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(n => 
      n.title.toLowerCase().includes(keyword) ||
      n.content.toLowerCase().includes(keyword) ||
      n.tags.some(t => t.toLowerCase().includes(keyword)) ||
      n.user.username.toLowerCase().includes(keyword)
    )
  }
  
  switch (sortType.value) {
    case 'newest':
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      break
    case 'hotest':
      result.sort((a, b) => b.likes - a.likes)
      break
  }
  
  return result
})

const loadNotes = () => {
  notesData.value = getAllNotes()
}

const filteredUsers = computed(() => {
  if (!searchKeyword.value) return users
  
  const keyword = searchKeyword.value.toLowerCase()
  return users.filter(u => 
    u.username.toLowerCase().includes(keyword) ||
    u.bio.toLowerCase().includes(keyword)
  )
})

const hasResults = computed(() => {
  if (activeFilter.value === 'all') {
    return filteredNotes.value.length > 0 || filteredUsers.value.length > 0
  } else if (activeFilter.value === 'notes') {
    return filteredNotes.value.length > 0
  } else {
    return filteredUsers.value.length > 0
  }
})

const selectedCategory = ref(null)

const getIconName = (iconName) => {
  return iconMap[iconName] || MoreFilled
}

const formatNumber = (num) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num
}

const goBack = () => {
  if (hasSearched.value) {
    hasSearched.value = false
    searchKeyword.value = ''
  } else {
    router.back()
  }
}

const clearSearch = () => {
  searchKeyword.value = ''
  searchInput.value?.focus()
}

const handleSearch = () => {
  if (!searchKeyword.value.trim() && !selectedCategory.value) {
    ElMessage.warning('请输入搜索关键词')
    return
  }
  
  if (searchKeyword.value.trim() && !searchHistory.value.includes(searchKeyword.value.trim())) {
    searchHistory.value.unshift(searchKeyword.value.trim())
    if (searchHistory.value.length > 10) {
      searchHistory.value.pop()
    }
  }
  
  hasSearched.value = true
}

const searchHistoryItem = (item) => {
  searchKeyword.value = item
  handleSearch()
}

const searchByCategory = (category) => {
  selectedCategory.value = category
  searchKeyword.value = category.name
  handleSearch()
}

const clearHistory = () => {
  searchHistory.value = []
  ElMessage.success('已清空搜索历史')
}

const handleSort = (command) => {
  sortType.value = command
}

const goDetail = (id) => {
  router.push(`/detail/${id}`)
}

const goUserProfile = (id) => {
  ElMessage('用户主页功能开发中')
}

const toggleFollow = (user) => {
  user.isFollowing = !user.isFollowing
  ElMessage.success(user.isFollowing ? '关注成功' : '已取消关注')
}

onMounted(() => {
  loadNotes()
  if (route.query.category) {
    const category = categories.find(c => c.id === parseInt(route.query.category))
    if (category) {
      selectedCategory.value = category
      searchKeyword.value = category.name
      handleSearch()
    }
  }
})
</script>

<style scoped>
.search-page {
  min-height: 100vh;
  background: var(--gradient-bg);
  padding-bottom: 80px;
}

.search-header {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 12px 16px;
  padding-top: calc(12px + env(safe-area-inset-top, 0px));
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-light);
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.03);
  border-radius: 50%;
  cursor: pointer;
  flex-shrink: 0;
}

.back-btn .el-icon {
  font-size: 18px;
  color: var(--text-primary);
}

.search-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: var(--radius-lg);
  gap: 8px;
}

.search-icon {
  font-size: 18px;
  color: var(--text-light);
}

.search-input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
}

.search-input-wrapper input::placeholder {
  color: var(--text-light);
}

.clear-icon {
  font-size: 16px;
  color: var(--text-light);
  cursor: pointer;
}

.search-content {
  padding: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 6px;
}

.clear-btn {
  font-size: 16px;
  color: var(--text-light);
  cursor: pointer;
}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.history-tag {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: var(--radius-lg);
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.history-tag:hover {
  background: var(--primary-color);
  color: white;
}

.hot-section, .category-section {
  margin-top: 24px;
}

.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hot-tag-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.hot-tag-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.rank {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 600;
}

.rank.top {
  background: var(--gradient-primary);
  color: white;
}

.tag-text {
  font-size: 13px;
  color: var(--text-primary);
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 8px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.category-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-sm);
}

.category-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  font-size: 20px;
}

.category-name {
  font-size: 11px;
  color: var(--text-primary);
  text-align: center;
}

.search-results {
  padding: 16px;
}

.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.filter-tabs {
  display: flex;
  gap: 16px;
}

.filter-tab {
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  padding-bottom: 4px;
  position: relative;
}

.filter-tab.active {
  color: var(--text-primary);
  font-weight: 600;
}

.filter-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: var(--gradient-primary);
  border-radius: 2px;
}

.sort-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
}

.results-header {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 12px;
}

.highlight {
  color: var(--primary-color);
  font-weight: 600;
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
  background: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.note-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-sm);
}

.note-card .note-image {
  width: 100%;
  height: auto;
  display: block;
}

.note-info {
  padding: 10px;
}

.note-info .note-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.note-footer {
  display: flex;
  align-items: center;
  gap: 8px;
}

.note-footer .avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.note-footer .username {
  flex: 1;
  font-size: 11px;
  color: var(--text-secondary);
}

.note-footer .likes {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 11px;
  color: var(--text-light);
}

.users-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.user-item:hover {
  transform: translateX(4px);
}

.user-item .avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  min-width: 0;
}

.user-info .username {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.user-info .user-bio {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-stats {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: var(--text-light);
}

.follow-btn {
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-state .empty-icon {
  font-size: 64px;
  color: var(--text-light);
  margin-bottom: 16px;
}

.empty-state .empty-text {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.empty-state .empty-subtext {
  font-size: 12px;
  color: var(--text-light);
}
</style>
