<template>
  <div class="detail-page">
    <header class="detail-header">
      <div class="header-left" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <div class="header-right">
        <el-icon class="header-icon" @click="handleShare"><MoreFilled /></el-icon>
        <el-icon class="header-icon" @click="handleMore"><MoreFilled /></el-icon>
      </div>
    </header>

    <div class="detail-content" v-if="note">
      <div class="images-container">
        <el-carousel height="300px" indicator-position="outside">
          <el-carousel-item v-for="(image, index) in note.images" :key="index">
            <img :src="image" :alt="`图片${index + 1}`" class="detail-image">
          </el-carousel-item>
        </el-carousel>
      </div>

      <div class="note-info">
        <h1 class="note-title">{{ note.title }}</h1>
        
        <div class="tags-wrapper">
          <span v-for="tag in note.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>

        <div class="user-card glass-card">
          <div class="user-info">
            <img class="avatar" :src="note.user.avatar" :alt="note.user.username">
            <div class="user-text">
              <h3 class="username">{{ note.user.username }}</h3>
              <p class="user-bio">{{ note.user.bio }}</p>
            </div>
          </div>
          <el-button 
            type="primary" 
            size="small" 
            :text="!isFollowing"
            @click="toggleFollow"
            class="follow-btn"
          >
            {{ isFollowing ? '已关注' : '+ 关注' }}
          </el-button>
        </div>

        <div class="content-text">
          {{ note.content }}
        </div>

        <div class="note-meta">
          <span class="meta-item">
            <el-icon><MoreFilled /></el-icon>
            <span>{{ formatNumber(note.likes + note.comments) }} 浏览</span>
          </span>
          <span class="meta-item">{{ note.createdAt }}</span>
        </div>
      </div>

      <div class="comments-section">
        <div class="section-title">
          <div class="title-decoration"></div>
          <span>评论 ({{ note.comments }})</span>
        </div>

        <div class="comments-list">
          <div v-for="comment in comments" :key="comment.id" class="comment-item glass-card">
            <div class="comment-header">
              <img class="avatar" :src="comment.user.avatar" :alt="comment.user.username">
              <div class="comment-user">
                <h4 class="username">{{ comment.user.username }}</h4>
                <span class="comment-time">{{ comment.time }}</span>
              </div>
            </div>
            <p class="comment-content">{{ comment.content }}</p>
            <div class="comment-actions">
              <span class="action-btn" @click="likeComment(comment)">
                <el-icon :class="{ liked: comment.isLiked }"><StarFilled /></el-icon>
                <span>{{ comment.likes }}</span>
              </span>
              <span class="action-btn" @click="replyTo(comment)">
                <el-icon><ChatDotRound /></el-icon>
                <span>回复</span>
              </span>
            </div>
            
            <div class="replies" v-if="comment.replies && comment.replies.length > 0">
              <div v-for="reply in comment.replies" :key="reply.id" class="reply-item">
                <span class="reply-username">{{ reply.user.username }}：</span>
                <span class="reply-content">{{ reply.content }}</span>
                <span class="reply-time">{{ reply.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="empty-state" v-else>
      <el-icon class="empty-icon"><MoreFilled /></el-icon>
      <p class="empty-text">笔记不存在或已被删除</p>
    </div>

    <footer class="detail-footer" v-if="note">
      <div class="footer-actions">
        <span class="action-item" :class="{ active: note.isLiked }" @click="toggleLike">
          <el-icon><StarFilled /></el-icon>
          <span>{{ formatNumber(note.likes || 0) }}</span>
        </span>
        <span class="action-item" :class="{ active: note.isCollected }" @click="toggleCollect">
          <el-icon><StarFilled /></el-icon>
          <span>{{ formatNumber(note.collections || 0) }}</span>
        </span>
        <span class="action-item" @click="handleShare">
          <el-icon><MoreFilled /></el-icon>
          <span>{{ formatNumber(note.shares || 0) }}</span>
        </span>
      </div>
      <div class="comment-input-wrapper" @click="focusComment">
        <input type="text" placeholder="说点什么..." readonly>
        <el-button type="primary" size="small" :disabled="!commentText.trim()">发送</el-button>
      </div>
    </footer>

    <el-dialog 
      v-model="showShareModal" 
      title="分享" 
      width="80%"
      :show-close="false"
      center
    >
      <div class="share-modal">
        <div class="share-options">
          <div class="share-option" v-for="option in shareOptions" :key="option.name">
            <div class="share-icon" :style="{ background: option.color }">
              <el-icon><component :is="option.icon" /></el-icon>
            </div>
            <span class="share-name">{{ option.name }}</span>
          </div>
        </div>
        <div class="share-link">
          <input type="text" :value="shareLink" readonly>
          <el-button type="primary" size="small">复制链接</el-button>
        </div>
      </div>
      <template #footer>
        <el-button @click="showShareModal = false" block>取消</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="showReportModal"
      title="举报"
      width="80%"
      center
    >
      <div class="report-modal">
        <p class="report-title">请选择举报原因</p>
        <div class="report-reasons">
          <label 
            class="reason-item" 
            v-for="reason in reportReasons" 
            :key="reason"
            @click="selectedReason = reason"
          >
            <el-radio v-model="selectedReason" :label="reason">{{ reason }}</el-radio>
          </label>
        </div>
        <el-input 
          v-model="reportDetail" 
          type="textarea" 
          placeholder="请详细描述（选填）..."
          :rows="3"
        ></el-input>
        <el-button type="primary" block @click="submitReport">提交举报</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  ArrowLeft, MoreFilled, StarFilled, 
  ChatDotRound
} from '@element-plus/icons-vue'
import { getNoteById, comments as mockComments } from '@/data/mockData'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()

const note = ref(null)
const comments = ref([])
const isFollowing = ref(false)
const commentText = ref('')
const showShareModal = ref(false)
const showReportModal = ref(false)
const selectedReason = ref('')
const reportDetail = ref('')

const shareOptions = [
  { name: '微信好友', icon: ChatDotRound, color: '#07C160' },
  { name: '朋友圈', icon: ChatDotRound, color: '#07C160' },
  { name: '微博', icon: ChatDotRound, color: '#E6162D' },
  { name: 'QQ', icon: ChatDotRound, color: '#12B7F5' },
  { name: '保存图片', icon: MoreFilled, color: '#909399' }
]

const reportReasons = [
  '低俗色情',
  '暴力血腥',
  '虚假信息',
  '侵权抄袭',
  '垃圾广告',
  '其他'
]

const shareLink = computed(() => {
  return `${window.location.origin}/detail/${route.params.id}`
})

const formatNumber = (num) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num
}

const goBack = () => {
  router.back()
}

const toggleLike = () => {
  if (!note.value) return
  note.value.isLiked = !note.value.isLiked
  note.value.likes += note.value.isLiked ? 1 : -1
  ElMessage({
    message: note.value.isLiked ? '已点赞' : '已取消点赞',
    type: 'success',
    duration: 1500
  })
}

const toggleCollect = () => {
  if (!note.value) return
  note.value.isCollected = !note.value.isCollected
  note.value.collections += note.value.isCollected ? 1 : -1
  ElMessage({
    message: note.value.isCollected ? '已收藏' : '已取消收藏',
    type: 'success',
    duration: 1500
  })
}

const toggleFollow = () => {
  isFollowing.value = !isFollowing.value
  ElMessage({
    message: isFollowing.value ? '关注成功' : '已取消关注',
    type: 'success',
    duration: 1500
  })
}

const handleShare = () => {
  showShareModal.value = true
}

const handleMore = () => {
  ElMessageBox.confirm('确定要举报该内容吗？', '提示', {
    confirmButtonText: '举报',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    showReportModal.value = true
  }).catch(() => {})
}

const focusComment = () => {
  ElMessage('请先登录后再评论')
}

const likeComment = (comment) => {
  comment.isLiked = !comment.isLiked
  comment.likes += comment.isLiked ? 1 : -1
}

const replyTo = (comment) => {
  ElMessage('请先登录后再回复')
}

const submitReport = () => {
  if (!selectedReason.value) {
    ElMessage.warning('请选择举报原因')
    return
  }
  ElMessage.success('举报提交成功，感谢您的反馈')
  showReportModal.value = false
}

const loadNote = () => {
  const id = route.params.id
  const foundNote = getNoteById(id)
  if (foundNote) {
    note.value = { ...foundNote }
    comments.value = [...mockComments]
  } else {
    note.value = null
  }
}

onMounted(() => {
  loadNote()
})
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: var(--gradient-bg);
  padding-bottom: 70px;
}

.detail-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  padding-top: calc(12px + env(safe-area-inset-top, 0px));
  background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 100%);
  transition: all var(--transition-normal);
}

.header-left, .header-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  cursor: pointer;
  transition: all var(--transition-fast);
  backdrop-filter: blur(10px);
}

.header-left:hover, .header-icon:hover {
  background: white;
  transform: scale(1.05);
}

.header-left .el-icon, .header-icon .el-icon {
  font-size: 18px;
  color: var(--text-primary);
}

.header-right {
  display: flex;
  gap: 12px;
}

.images-container {
  width: 100%;
}

.detail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.note-info {
  padding: 16px;
}

.note-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 12px;
}

.tags-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tags-wrapper .tag {
  background: rgba(255, 107, 157, 0.1);
  color: var(--primary-color);
  border: none;
}

.user-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  margin-bottom: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-card .avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--primary-color);
}

.user-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-card .username {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.user-bio {
  font-size: 12px;
  color: var(--text-secondary);
}

.follow-btn {
  border-radius: var(--radius-lg);
  padding: 8px 20px;
}

.content-text {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.note-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: var(--text-light);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.comments-section {
  padding: 0 16px;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.comment-item {
  padding: 12px;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.comment-header .avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.comment-user {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.comment-user .username {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.comment-time {
  font-size: 11px;
  color: var(--text-light);
}

.comment-content {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.comment-actions {
  display: flex;
  gap: 16px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-light);
  cursor: pointer;
  transition: color var(--transition-fast);
}

.action-btn:hover {
  color: var(--primary-color);
}

.action-btn .el-icon.liked {
  color: var(--primary-color);
}

.replies {
  margin-top: 12px;
  padding-left: 12px;
  border-left: 2px solid rgba(255, 107, 157, 0.2);
}

.reply-item {
  padding: 8px 0;
  font-size: 13px;
}

.reply-username {
  font-weight: 600;
  color: var(--primary-color);
}

.reply-content {
  color: var(--text-primary);
}

.reply-time {
  font-size: 11px;
  color: var(--text-light);
  margin-left: 8px;
}

.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-top: 1px solid var(--border-light);
}

.footer-actions {
  display: flex;
  gap: 20px;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.action-item:hover {
  transform: scale(1.05);
}

.action-item .el-icon {
  font-size: 22px;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}

.action-item.active .el-icon {
  color: var(--primary-color);
}

.action-item span {
  font-size: 11px;
  color: var(--text-secondary);
}

.comment-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: var(--radius-lg);
  padding: 8px 12px;
  cursor: pointer;
}

.comment-input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  outline: none;
  cursor: pointer;
}

.comment-input-wrapper input::placeholder {
  color: var(--text-light);
}

.share-modal {
  padding: 16px 0;
}

.share-options {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.share-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.share-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  transition: transform var(--transition-fast);
}

.share-option:hover .share-icon {
  transform: scale(1.1);
}

.share-name {
  font-size: 12px;
  color: var(--text-secondary);
}

.share-link {
  display: flex;
  gap: 8px;
}

.share-link input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  font-size: 13px;
  color: var(--text-secondary);
}

.report-modal .report-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.report-reasons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.reason-item {
  cursor: pointer;
}
</style>
