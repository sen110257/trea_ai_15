<template>
  <div class="my-favorites-page">
    <header class="page-header">
      <div class="back-btn" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <h1 class="header-title">我的收藏</h1>
      <el-button type="primary" size="small" plain @click="toggleEditMode">
        {{ isEditMode ? '完成' : '管理' }}
      </el-button>
    </header>

    <div class="favorites-content">
      <div class="filter-tabs">
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'all' }"
          @click="activeFilter = 'all'"
        >全部</span>
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'food' }"
          @click="activeFilter = 'food'"
        >美食</span>
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'travel' }"
          @click="activeFilter = 'travel'"
        >旅行</span>
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'lifestyle' }"
          @click="activeFilter = 'lifestyle'"
        >生活</span>
      </div>

      <div class="favorites-grid" v-if="filteredFavorites.length > 0">
        <div 
          v-for="(note, index) in filteredFavorites" 
          :key="note.id" 
          class="favorite-item"
        >
          <div class="item-checkbox" v-if="isEditMode">
            <el-checkbox v-model="selectedItems" :value="note.id"></el-checkbox>
          </div>
          <div class="item-content" @click="goDetail(note.id)">
            <div class="item-image">
              <img :src="note.images[0]" :alt="note.title">
              <div class="item-overlay" v-if="isEditMode">
                <el-checkbox v-model="selectedItems" :value="note.id"></el-checkbox>
              </div>
            </div>
            <div class="item-info">
              <h4 class="item-title">{{ note.title }}</h4>
              <div class="item-footer">
                <span class="item-time">{{ note.createdAt.split(' ')[0] }}</span>
                <div class="item-stats">
                  <span class="stat">
                    <el-icon><StarFilled /></el-icon>
                    {{ note.likes }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="empty-state" v-else>
        <el-icon class="empty-icon"><StarFilled /></el-icon>
        <p class="empty-text">还没有收藏内容</p>
        <p class="empty-subtext">去发现更多有趣的内容吧</p>
        <el-button type="primary" @click="goHome">去发现</el-button>
      </div>
    </div>

    <div class="edit-actions" v-if="isEditMode">
      <div class="select-all">
        <el-checkbox v-model="selectAll" @change="handleSelectAll">全选</el-checkbox>
        <span class="selected-count">已选 {{ selectedItems.length }} 项</span>
      </div>
      <el-button 
        type="danger" 
        :disabled="selectedItems.length === 0"
        @click="handleDelete"
      >
        删除
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ArrowLeft, StarFilled 
} from '@element-plus/icons-vue'
import { notes } from '@/data/mockData'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const isEditMode = ref(false)
const activeFilter = ref('all')
const selectedItems = ref([])
const selectAll = ref(false)

const favorites = computed(() => {
  return notes.slice(0, 6).map((n, i) => ({ 
    ...n, 
    isCollected: true,
    categoryType: ['food', 'travel', 'lifestyle', 'food', 'travel', 'lifestyle'][i]
  }))
})

const filteredFavorites = computed(() => {
  if (activeFilter.value === 'all') {
    return favorites.value
  }
  return favorites.value.filter(f => f.categoryType === activeFilter.value)
})

const goBack = () => {
  if (isEditMode.value) {
    isEditMode.value = false
    selectedItems.value = []
    return
  }
  router.back()
}

const toggleEditMode = () => {
  isEditMode.value = !isEditMode.value
  selectedItems.value = []
  selectAll.value = false
}

const goDetail = (id) => {
  if (isEditMode.value) return
  router.push(`/detail/${id}`)
}

const goHome = () => {
  router.push('/')
}

const handleSelectAll = (value) => {
  if (value) {
    selectedItems.value = filteredFavorites.value.map(f => f.id)
  } else {
    selectedItems.value = []
  }
}

watch(filteredFavorites, () => {
  if (selectedItems.value.length === filteredFavorites.value.length && filteredFavorites.value.length > 0) {
    selectAll.value = true
  } else {
    selectAll.value = false
  }
}, { deep: true })

watch(selectedItems, () => {
  if (selectedItems.value.length === filteredFavorites.value.length && filteredFavorites.value.length > 0) {
    selectAll.value = true
  } else {
    selectAll.value = false
  }
}, { deep: true })

const handleDelete = () => {
  const count = selectedItems.value.length
  ElMessageBox.confirm(`确定要删除选中的 ${count} 项收藏吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success(`已删除 ${count} 项收藏`)
    selectedItems.value = []
    isEditMode.value = false
  }).catch(() => {})
}
</script>

<style scoped>
.my-favorites-page {
  min-height: 100vh;
  background: var(--gradient-bg);
  padding-bottom: 70px;
}

.page-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  padding-top: calc(12px + env(safe-area-inset-top, 0px));
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-light);
}

.back-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background var(--transition-fast);
}

.back-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}

.back-btn .el-icon {
  font-size: 20px;
  color: var(--text-primary);
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.page-header :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 6px 16px;
}

.favorites-content {
  padding: 16px;
}

.filter-tabs {
  display: flex;
  gap: 24px;
  margin-bottom: 16px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.filter-tab {
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  padding-bottom: 8px;
  position: relative;
  white-space: nowrap;
  flex-shrink: 0;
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

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.favorite-item {
  position: relative;
}

.item-content {
  background: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.item-content:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.item-image {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-overlay :deep(.el-checkbox__label) {
  display: none;
}

.item-info {
  padding: 10px;
}

.item-title {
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

.item-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.item-time {
  font-size: 11px;
  color: var(--text-light);
}

.item-stats {
  display: flex;
  gap: 8px;
}

.item-stats .stat {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 11px;
  color: var(--text-light);
}

.item-stats .stat .el-icon {
  font-size: 12px;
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
  margin-bottom: 20px;
}

.empty-state :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 10px 32px;
}

.edit-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  background: white;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.05);
}

.select-all {
  display: flex;
  align-items: center;
  gap: 12px;
}

.selected-count {
  font-size: 13px;
  color: var(--text-secondary);
}

.edit-actions :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 10px 24px;
}
</style>
