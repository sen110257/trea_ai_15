<template>
  <div class="home-page page-container">
    <header class="page-header">
      <div class="search-bar">
        <div class="search-input-wrapper" @click="goSearch">
          <el-icon class="search-icon"><Search /></el-icon>
          <input type="text" placeholder="搜索美食、景点、好物..." readonly>
        </div>
      </div>
    </header>

    <section class="banner-section">
      <div class="banner">
        <div class="banner-content">
          <h2 class="banner-title">发现城市里的美好</h2>
          <p class="banner-subtitle">一起探索那些值得去的好地方</p>
        </div>
      </div>
    </section>

    <section class="category-section">
      <div class="section-title">
        <div class="title-decoration"></div>
        <span>热门分类</span>
      </div>
      <div class="category-grid">
        <div 
          v-for="category in categories" 
          :key="category.id" 
          class="category-item animate-fadeInUp"
          :style="{ animationDelay: `${(category.id - 1) * 0.05}s` }"
          @click="handleCategoryClick(category)"
        >
          <div class="category-icon" :style="{ background: `linear-gradient(135deg, ${category.color}30 0%, ${category.color}10 100%)`, color: category.color }">
            <el-icon><component :is="getIconName(category.icon)" /></el-icon>
          </div>
          <span class="category-name">{{ category.name }}</span>
        </div>
      </div>
    </section>

    <section class="notes-section">
      <div class="section-title">
        <div class="title-decoration"></div>
        <span>推荐笔记</span>
        <div class="filter-btns">
          <span 
            class="filter-btn" 
            :class="{ active: activeFilter === 'hot' }"
            @click="activeFilter = 'hot'"
          >热门</span>
          <span 
            class="filter-btn" 
            :class="{ active: activeFilter === 'new' }"
            @click="activeFilter = 'new'"
          >最新</span>
          <span 
            class="filter-btn" 
            :class="{ active: activeFilter === 'follow' }"
            @click="activeFilter = 'follow'"
          >关注</span>
        </div>
      </div>

      <div class="masonry-container">
        <div 
          v-for="(note, index) in filteredNotes" 
          :key="note.id" 
          class="masonry-item"
        >
          <div 
            class="note-card animate-fadeInUp" 
            :style="{ animationDelay: `${index * 0.05}s` }"
            @click="goDetail(note.id)"
          >
            <div class="note-image-wrapper">
              <img 
                class="note-image" 
                :src="note.images[0]" 
                :alt="note.title"
                loading="lazy"
              >
              <div class="note-tag" v-if="note.tags && note.tags.length > 0">
                <span class="tag tag-hot">{{ note.tags[0] }}</span>
              </div>
            </div>
            <div class="note-content">
              <h3 class="note-title">{{ note.title }}</h3>
              <div class="note-user">
                <img class="avatar" :src="note.user.avatar" :alt="note.user.username">
                <span class="username">{{ note.user.username }}</span>
              </div>
              <div class="note-stats">
                <span class="stat-item" :class="{ liked: note.isLiked }">
                  <el-icon><StarFilled /></el-icon>
                  <span>{{ formatNumber(note.likes) }}</span>
                </span>
                <span class="stat-item">
                  <el-icon><ChatDotRound /></el-icon>
                  <span>{{ formatNumber(note.comments) }}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="load-more" @click="loadMore" v-if="hasMore">
        <span v-if="!loading">加载更多</span>
        <div class="loading-container" v-else>
          <div class="loading-spinner"></div>
        </div>
      </div>
    </section>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  Search, ChatDotRound, 
  Food, CoffeeCup, Camera, 
  ShoppingBag, Location, Dish, 
  StarFilled, House, MoreFilled 
} from '@element-plus/icons-vue'
import { categories, getAllNotes } from '@/data/mockData'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()
const activeFilter = ref('hot')
const loading = ref(false)
const hasMore = ref(true)
const displayNotes = ref([])
const notesData = ref([])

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

const filteredNotes = computed(() => {
  let result = [...notesData.value]
  if (activeFilter.value === 'hot') {
    result.sort((a, b) => b.likes - a.likes)
  } else if (activeFilter.value === 'new') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }
  return result
})

const loadNotes = () => {
  notesData.value = getAllNotes()
}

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

const goSearch = () => {
  router.push('/search')
}

const goDetail = (id) => {
  router.push(`/detail/${id}`)
}

const handleCategoryClick = (category) => {
  router.push({
    path: '/search',
    query: { category: category.id }
  })
}

const loadMore = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    hasMore.value = false
  }, 1500)
}

onMounted(() => {
  loadNotes()
})
</script>

<style scoped>
.banner-section {
  padding: 16px;
}

.banner {
  background: var(--gradient-primary);
  border-radius: var(--radius-lg);
  padding: 24px;
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.banner::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
  border-radius: 50%;
}

.banner-content {
  position: relative;
  z-index: 1;
}

.banner-title {
  font-size: 20px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.banner-subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.9);
}

.filter-btns {
  margin-left: auto;
  display: flex;
  gap: 8px;
}

.filter-btn {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 4px 12px;
  border-radius: 16px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-btn:hover {
  color: var(--primary-color);
}

.filter-btn.active {
  background: var(--gradient-primary);
  color: white;
}

.note-image-wrapper {
  position: relative;
  overflow: hidden;
}

.note-image-wrapper img {
  transition: transform var(--transition-slow);
}

.note-card:hover .note-image-wrapper img {
  transform: scale(1.05);
}

.note-tag {
  position: absolute;
  top: 8px;
  left: 8px;
}

.load-more {
  text-align: center;
  padding: 20px;
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
}

.load-more:hover {
  color: var(--primary-color);
}

.section-title {
  display: flex;
  align-items: center;
}
</style>
