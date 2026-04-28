<template>
  <div class="message-page">
    <header class="page-header">
      <h1 class="header-title">消息</h1>
      <div class="header-right" @click="handleClear">
        <el-icon><CircleCloseFilled /></el-icon>
      </div>
    </header>

    <div class="tabs-container">
      <div class="tabs">
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'notification' }"
          @click="activeTab = 'notification'"
        >
          <span>通知</span>
          <span v-if="unreadNotification > 0" class="tab-badge">{{ unreadNotification }}</span>
        </div>
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'chat' }"
          @click="activeTab = 'chat'"
        >
          <span>私信</span>
          <span v-if="unreadChat > 0" class="tab-badge">{{ unreadChat }}</span>
        </div>
      </div>
    </div>

    <div class="message-content">
      <div v-if="activeTab === 'notification'" class="notification-list">
        <div class="notification-group">
          <div class="group-title">
            <el-icon><StarFilled /></el-icon>
            <span>赞与收藏</span>
          </div>
          <div 
            v-for="msg in likeMessages" 
            :key="msg.id" 
            class="notification-item glass-card"
            :class="{ unread: !msg.isRead }"
            @click="markAsRead(msg)"
          >
            <img class="avatar" :src="msg.user.avatar" :alt="msg.user.username">
            <div class="notification-content">
              <div class="notification-header">
                <span class="username">{{ msg.user.username }}</span>
                <span class="time">{{ msg.time }}</span>
              </div>
              <p class="notification-text">{{ msg.content }}</p>
              <div class="notification-preview" v-if="msg.noteId">
                <img :src="getNoteImage(msg.noteId)" alt="笔记预览">
              </div>
            </div>
          </div>
        </div>

        <div class="notification-group">
          <div class="group-title">
            <el-icon><ChatDotRound /></el-icon>
            <span>评论</span>
          </div>
          <div 
            v-for="msg in commentMessages" 
            :key="msg.id" 
            class="notification-item glass-card"
            :class="{ unread: !msg.isRead }"
            @click="markAsRead(msg)"
          >
            <img class="avatar" :src="msg.user.avatar" :alt="msg.user.username">
            <div class="notification-content">
              <div class="notification-header">
                <span class="username">{{ msg.user.username }}</span>
                <span class="time">{{ msg.time }}</span>
              </div>
              <p class="notification-text">{{ msg.content }}</p>
              <div class="notification-preview" v-if="msg.noteId">
                <img :src="getNoteImage(msg.noteId)" alt="笔记预览">
              </div>
            </div>
            <div class="reply-btn" @click.stop="handleReply(msg)">
              回复
            </div>
          </div>
        </div>

        <div class="notification-group">
          <div class="group-title">
            <el-icon><UserFilled /></el-icon>
            <span>关注</span>
          </div>
          <div 
            v-for="msg in followMessages" 
            :key="msg.id" 
            class="notification-item glass-card"
            :class="{ unread: !msg.isRead }"
            @click="markAsRead(msg)"
          >
            <img class="avatar" :src="msg.user.avatar" :alt="msg.user.username">
            <div class="notification-content">
              <div class="notification-header">
                <span class="username">{{ msg.user.username }}</span>
                <span class="time">{{ msg.time }}</span>
              </div>
              <p class="notification-text">{{ msg.content }}</p>
            </div>
            <el-button 
              type="primary" 
              size="small" 
              class="follow-back-btn"
              @click.stop="handleFollowBack(msg)"
            >
              回关
            </el-button>
          </div>
        </div>

        <div class="empty-state" v-if="allMessages.length === 0">
          <el-icon class="empty-icon"><Bell /></el-icon>
          <p class="empty-text">暂无通知消息</p>
        </div>
      </div>

      <div v-else class="chat-list">
        <div 
          v-for="chat in chatListData" 
          :key="chat.id" 
          class="chat-item glass-card"
          @click="goChat(chat.id)"
        >
          <div class="chat-avatar-wrapper">
            <img class="avatar" :src="chat.user.avatar" :alt="chat.user.username">
            <span v-if="chat.unread > 0" class="chat-badge">{{ chat.unread > 99 ? '99+' : chat.unread }}</span>
          </div>
          <div class="chat-info">
            <div class="chat-header">
              <span class="username">{{ chat.user.username }}</span>
              <span class="time">{{ chat.time }}</span>
            </div>
            <p class="last-message">{{ chat.lastMessage }}</p>
          </div>
        </div>

        <div class="empty-state" v-if="chatListData.length === 0">
          <el-icon class="empty-icon"><ChatDotRound /></el-icon>
          <p class="empty-text">暂无私信</p>
          <p class="empty-subtext">快去关注感兴趣的人吧~</p>
        </div>
      </div>
    </div>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ChatDotRound, UserFilled, Close, StarFilled 
} from '@element-plus/icons-vue'
import { messages, chatList, notes } from '@/data/mockData'
import BottomNav from '@/components/BottomNav.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const activeTab = ref('notification')
const messagesData = ref([...messages])
const chatListData = ref([...chatList])

const unreadNotification = computed(() => {
  return messagesData.value.filter(m => !m.isRead).length
})

const unreadChat = computed(() => {
  return chatListData.value.reduce((sum, c) => sum + c.unread, 0)
})

const allMessages = computed(() => {
  return messagesData.value
})

const likeMessages = computed(() => {
  return messagesData.value.filter(m => m.type === 'like')
})

const commentMessages = computed(() => {
  return messagesData.value.filter(m => m.type === 'comment')
})

const followMessages = computed(() => {
  return messagesData.value.filter(m => m.type === 'follow')
})

const getNoteImage = (noteId) => {
  const note = notes.find(n => n.id === noteId)
  return note ? note.images[0] : ''
}

const markAsRead = (msg) => {
  msg.isRead = true
}

const handleClear = () => {
  ElMessageBox.confirm('确定要清空所有已读消息吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    messagesData.value = messagesData.value.filter(m => !m.isRead)
    ElMessage.success('已清空已读消息')
  }).catch(() => {})
}

const handleReply = (msg) => {
  ElMessage('请先前往聊天页面回复')
}

const handleFollowBack = (msg) => {
  ElMessage.success('关注成功')
}

const goChat = (userId) => {
  const chat = chatListData.value.find(c => c.id === userId)
  if (chat) {
    chat.unread = 0
  }
  router.push(`/chat/${userId}`)
}
</script>

<style scoped>
.message-page {
  min-height: 100vh;
  background: var(--gradient-bg);
  padding-bottom: 80px;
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

.header-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

.header-right {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background var(--transition-fast);
}

.header-right:hover {
  background: rgba(0, 0, 0, 0.05);
}

.header-right .el-icon {
  font-size: 20px;
  color: var(--text-secondary);
}

.tabs-container {
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-light);
  padding: 0 16px;
}

.tabs {
  display: flex;
  gap: 24px;
}

.tab-item {
  position: relative;
  padding: 12px 0;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: color var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 4px;
}

.tab-item:hover {
  color: var(--primary-color);
}

.tab-item.active {
  color: var(--text-primary);
  font-weight: 600;
}

.tab-item.active::after {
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

.tab-badge {
  font-size: 10px;
  padding: 2px 6px;
  background: var(--primary-color);
  color: white;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.message-content {
  padding: 16px;
}

.notification-group {
  margin-bottom: 24px;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.group-title .el-icon {
  font-size: 18px;
  color: var(--primary-color);
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  margin-bottom: 12px;
  position: relative;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.notification-item:hover {
  transform: translateX(4px);
}

.notification-item.unread::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 4px;
  background: var(--primary-color);
  border-radius: 50%;
}

.notification-item .avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.notification-header .username {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.notification-header .time {
  font-size: 11px;
  color: var(--text-light);
}

.notification-text {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 8px;
}

.notification-preview {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.notification-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.reply-btn {
  padding: 6px 12px;
  background: rgba(255, 107, 157, 0.1);
  color: var(--primary-color);
  font-size: 12px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.reply-btn:hover {
  background: var(--gradient-primary);
  color: white;
}

.follow-back-btn {
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}

.chat-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.chat-item:hover {
  transform: translateX(4px);
}

.chat-avatar-wrapper {
  position: relative;
  flex-shrink: 0;
}

.chat-avatar-wrapper .avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
}

.chat-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  font-size: 10px;
  padding: 2px 6px;
  background: var(--primary-color);
  color: white;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
  font-weight: 600;
}

.chat-info {
  flex: 1;
  min-width: 0;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.chat-header .username {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.chat-header .time {
  font-size: 11px;
  color: var(--text-light);
}

.last-message {
  font-size: 13px;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
