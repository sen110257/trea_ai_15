<template>
  <div class="chat-page">
    <header class="chat-header">
      <div class="header-left" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <div class="header-content" @click="goUserProfile">
        <img class="avatar" :src="chatUser?.avatar" :alt="chatUser?.username">
        <div class="header-text">
          <h3 class="username">{{ chatUser?.username }}</h3>
          <span class="status">在线</span>
        </div>
      </div>
      <div class="header-right">
        <el-icon class="header-icon" @click="handleMore"><MoreFilled /></el-icon>
      </div>
    </header>

    <div class="chat-messages" ref="messagesContainer">
      <div class="date-divider">
        <span>今天</span>
      </div>

      <div 
        v-for="msg in messages" 
        :key="msg.id" 
        class="message-item"
        :class="{ self: msg.isMe }"
      >
        <img 
          v-if="!msg.isMe" 
          class="avatar" 
          :src="chatUser?.avatar" 
          :alt="chatUser?.username"
        >
        <div class="message-bubble">
          <div class="bubble-content">
            <p>{{ msg.content }}</p>
          </div>
          <span class="message-time">{{ msg.time }}</span>
        </div>
        <img 
          v-if="msg.isMe" 
          class="avatar" 
          :src="currentUser.avatar" 
          :alt="currentUser.username"
        >
      </div>

      <div class="typing-indicator" v-if="isTyping">
        <img class="avatar" :src="chatUser?.avatar" :alt="chatUser?.username">
        <div class="typing-bubble">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    </div>

    <div class="chat-input-area">
      <div class="input-actions">
        <el-icon class="action-icon" @click="toggleEmoji"><Plus /></el-icon>
        <el-icon class="action-icon" @click="handleVoice"><Plus /></el-icon>
      </div>
      <div class="input-wrapper">
        <input 
          type="text" 
          v-model="inputText" 
          placeholder="输入消息..."
          @keyup.enter="sendMessage"
          ref="inputRef"
        >
        <el-icon v-if="inputText" class="emoji-icon" @click="toggleEmoji"><ChatDotRound /></el-icon>
      </div>
      <el-button 
        type="primary" 
        size="small" 
        class="send-btn"
        :disabled="!inputText.trim()"
        @click="sendMessage"
      >
        发送
      </el-button>
    </div>

    <div class="emoji-panel" v-show="showEmoji">
      <div class="emoji-grid">
        <span 
          v-for="emoji in emojis" 
          :key="emoji"
          class="emoji-item"
          @click="insertEmoji(emoji)"
        >
          {{ emoji }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  ArrowLeft, MoreFilled, Plus, Microphone, ChatDotRound 
} from '@element-plus/icons-vue'
import { chatList, chatMessages, getCurrentUser, users } from '@/data/mockData'

const router = useRouter()
const route = useRoute()

const messagesContainer = ref(null)
const inputRef = ref(null)
const inputText = ref('')
const showEmoji = ref(false)
const isTyping = ref(false)

const emojis = ['😀', '😂', '🥰', '😍', '🤩', '😊', '😉', '🙂',
  '😎', '🥳', '😏', '😋', '🤗', '😘', '❤️', '🔥',
  '👍', '👏', '🙏', '💪', '🎉', '✨', '🌟', '🌈',
  '☀️', '🌙', '⭐', '🌸', '🍕', '🍜', '☕', '🎵']

const currentUser = getCurrentUser()

const chatUser = computed(() => {
  const userId = parseInt(route.params.userId)
  const chat = chatList.find(c => c.id === userId)
  return chat?.user || users[0]
})

const messages = ref([
  ...(chatMessages[route.params.userId] || [])
])

const goBack = () => {
  router.back()
}

const goUserProfile = () => {
  console.log('Go to user profile')
}

const handleMore = () => {
  console.log('More options')
}

const toggleEmoji = () => {
  showEmoji.value = !showEmoji.value
  if (showEmoji.value) {
    inputRef.value?.focus()
  }
}

const handleVoice = () => {
  console.log('Voice input')
}

const insertEmoji = (emoji) => {
  inputText.value += emoji
  inputRef.value?.focus()
}

const sendMessage = () => {
  if (!inputText.value.trim()) return
  
  const newMessage = {
    id: Date.now(),
    isMe: true,
    content: inputText.value.trim(),
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }
  
  messages.value.push(newMessage)
  inputText.value = ''
  showEmoji.value = false
  
  scrollToBottom()
  
  simulateReply()
}

const simulateReply = () => {
  isTyping.value = true
  
  setTimeout(() => {
    isTyping.value = false
    
    const replies = [
      '好的，收到~',
      '太棒了！',
      '我也想去看看',
      '你拍得好好看呀',
      '周末一起去吧！',
      '等你分享更多照片~',
      '谢谢推荐！',
      '已经收藏啦'
    ]
    
    const replyText = replies[Math.floor(Math.random() * replies.length)]
    
    const replyMessage = {
      id: Date.now(),
      isMe: false,
      content: replyText,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }
    
    messages.value.push(replyMessage)
    scrollToBottom()
  }, 1500)
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

onMounted(() => {
  scrollToBottom()
  inputRef.value?.focus()
})
</script>

<style scoped>
.chat-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #F5F5F5;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  padding-top: calc(12px + env(safe-area-inset-top, 0px));
  background: white;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.header-left, .header-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background var(--transition-fast);
}

.header-left:hover, .header-icon:hover {
  background: rgba(0, 0, 0, 0.05);
}

.header-left .el-icon, .header-icon .el-icon {
  font-size: 20px;
  color: var(--text-primary);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.header-content .avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.header-text {
  display: flex;
  flex-direction: column;
}

.header-text .username {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.header-text .status {
  font-size: 11px;
  color: #4CD964;
}

.header-right {
  display: flex;
  gap: 8px;
}

.chat-messages {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.date-divider {
  text-align: center;
  margin-bottom: 16px;
}

.date-divider span {
  font-size: 12px;
  color: var(--text-light);
  background: rgba(0, 0, 0, 0.05);
  padding: 4px 12px;
  border-radius: 12px;
}

.message-item {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.message-item.self {
  flex-direction: row-reverse;
}

.message-item .avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
}

.message-bubble {
  max-width: 70%;
}

.message-item:not(.self) .bubble-content {
  background: white;
  border-radius: 0 var(--radius-md) var(--radius-md) var(--radius-md);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.message-item.self .bubble-content {
  background: var(--gradient-primary);
  border-radius: var(--radius-md) 0 var(--radius-md) var(--radius-md);
}

.bubble-content {
  padding: 12px 16px;
}

.bubble-content p {
  font-size: 14px;
  line-height: 1.5;
  word-break: break-word;
}

.message-item:not(.self) .bubble-content p {
  color: var(--text-primary);
}

.message-item.self .bubble-content p {
  color: white;
}

.message-time {
  display: block;
  font-size: 10px;
  color: var(--text-light);
  margin-top: 4px;
}

.message-item.self .message-time {
  text-align: right;
}

.typing-indicator {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.typing-indicator .avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
}

.typing-bubble {
  background: white;
  border-radius: 0 var(--radius-md) var(--radius-md) var(--radius-md);
  padding: 16px 20px;
  display: flex;
  gap: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.typing-dot {
  width: 8px;
  height: 8px;
  background: var(--text-light);
  border-radius: 50%;
  animation: typingBounce 1.4s infinite ease-in-out both;
}

.typing-dot:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-dot:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typingBounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

.chat-input-area {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  background: white;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.input-actions {
  display: flex;
  gap: 8px;
}

.action-icon {
  font-size: 24px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: color var(--transition-fast);
}

.action-icon:hover {
  color: var(--primary-color);
}

.input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: var(--radius-lg);
  gap: 8px;
}

.input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
}

.input-wrapper input::placeholder {
  color: var(--text-light);
}

.emoji-icon {
  font-size: 20px;
  color: var(--text-light);
  cursor: pointer;
}

.send-btn {
  border-radius: var(--radius-lg);
  padding: 10px 20px;
  font-weight: 600;
}

.emoji-panel {
  background: white;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  padding: 12px;
}

.emoji-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.emoji-item {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  cursor: pointer;
  border-radius: 8px;
  transition: background var(--transition-fast);
}

.emoji-item:hover {
  background: rgba(0, 0, 0, 0.05);
}
</style>
