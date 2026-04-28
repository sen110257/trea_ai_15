<template>
  <div class="my-posts-page">
    <header class="page-header">
      <div class="back-btn" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <h1 class="header-title">我的发布</h1>
      <div class="header-right">
        <el-icon><MoreFilled /></el-icon>
      </div>
    </header>

    <div class="posts-content">
      <div class="filter-tabs">
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'all' }"
          @click="activeFilter = 'all'"
        >全部</span>
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'published' }"
          @click="activeFilter = 'published'"
        >已发布</span>
        <span 
          class="filter-tab" 
          :class="{ active: activeFilter === 'draft' }"
          @click="activeFilter = 'draft'"
        >草稿</span>
      </div>

      <div class="posts-list" v-if="filteredPosts.length > 0">
        <div 
          v-for="(note, index) in filteredPosts" 
          :key="note.id" 
          class="post-item glass-card"
          @click="goDetail(note.id)"
        >
          <div class="post-image">
            <img :src="note.images[0]" :alt="note.title">
            <div class="post-tag" v-if="note.isDraft">
              <span class="tag">草稿</span>
            </div>
          </div>
          <div class="post-info">
            <h3 class="post-title">{{ note.title }}</h3>
            <p class="post-desc">{{ note.content }}</p>
            <div class="post-footer">
              <span class="post-time">{{ note.createdAt }}</span>
              <div class="post-stats">
                <span class="stat">
                  <el-icon><StarFilled /></el-icon>
                  {{ note.likes }}
                </span>
                <span class="stat">
                  <el-icon><ChatDotRound /></el-icon>
                  {{ note.comments }}
                </span>
                <span class="stat">
                  <el-icon><StarFilled /></el-icon>
                  {{ note.collections }}
                </span>
              </div>
            </div>
            <div class="post-actions" v-if="note.isDraft">
              <el-button size="small" @click.stop="editPost(note)">编辑</el-button>
              <el-button size="small" type="primary" @click.stop="publishPost(note)">发布</el-button>
              <el-button size="small" type="danger" plain @click.stop="deletePost(note)">删除</el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="empty-state" v-else>
        <el-icon class="empty-icon"><MoreFilled /></el-icon>
        <p class="empty-text">还没有发布内容</p>
        <el-button type="primary" @click="goPublish">去发布</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ArrowLeft, MoreFilled, ChatDotRound, StarFilled, Document 
} from '@element-plus/icons-vue'
import { notes } from '@/data/mockData'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const activeFilter = ref('all')

const myPosts = computed(() => {
  const published = notes.slice(0, 4).map(n => ({ ...n, isDraft: false }))
  const drafts = [
    {
      id: 1001,
      title: '周末探店计划 - 待完善',
      content: '今天发现了一家超棒的餐厅，环境和口味都很不错，下次详细写...',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20restaurant%20interior%20warm%20lighting&image_size=square_hd'
      ],
      likes: 0,
      comments: 0,
      collections: 0,
      createdAt: '2024-01-16 18:30',
      isDraft: true
    },
    {
      id: 1002,
      title: '新发现的咖啡店',
      content: '路过一家新开的咖啡店，装修很有特色，咖啡也很香...',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20coffee%20shop%20aesthetic%20interior&image_size=square_hd'
      ],
      likes: 0,
      comments: 0,
      collections: 0,
      createdAt: '2024-01-15 14:20',
      isDraft: true
    }
  ]
  return [...published, ...drafts]
})

const filteredPosts = computed(() => {
  if (activeFilter.value === 'all') {
    return myPosts.value
  } else if (activeFilter.value === 'published') {
    return myPosts.value.filter(p => !p.isDraft)
  } else {
    return myPosts.value.filter(p => p.isDraft)
  }
})

const goBack = () => {
  router.back()
}

const goDetail = (id) => {
  router.push(`/detail/${id}`)
}

const goPublish = () => {
  router.push('/publish')
}

const editPost = (post) => {
  ElMessage.info('编辑功能开发中')
}

const publishPost = (post) => {
  post.isDraft = false
  ElMessage.success('发布成功')
}

const deletePost = (post) => {
  ElMessageBox.confirm('确定要删除这篇草稿吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.my-posts-page {
  min-height: 100vh;
  background: var(--gradient-bg);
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

.back-btn, .header-right {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background var(--transition-fast);
}

.back-btn:hover, .header-right:hover {
  background: rgba(0, 0, 0, 0.05);
}

.back-btn .el-icon, .header-right .el-icon {
  font-size: 20px;
  color: var(--text-primary);
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.posts-content {
  padding: 16px;
}

.filter-tabs {
  display: flex;
  gap: 24px;
  margin-bottom: 16px;
}

.filter-tab {
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  padding-bottom: 8px;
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

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.post-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.post-item:hover {
  transform: translateX(4px);
}

.post-image {
  position: relative;
  width: 120px;
  height: 90px;
  flex-shrink: 0;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.post-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.post-tag {
  position: absolute;
  top: 6px;
  left: 6px;
}

.post-tag .tag {
  font-size: 11px;
  padding: 2px 8px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border-radius: 10px;
}

.post-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.post-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.post-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: auto;
}

.post-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.post-time {
  font-size: 11px;
  color: var(--text-light);
}

.post-stats {
  display: flex;
  gap: 12px;
}

.post-stats .stat {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 11px;
  color: var(--text-light);
}

.post-stats .stat .el-icon {
  font-size: 14px;
}

.post-actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.post-actions :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 6px 12px;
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
  margin-bottom: 20px;
}

.empty-state :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 10px 32px;
}
</style>
