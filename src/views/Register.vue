<template>
  <div class="register-page">
    <div class="register-bg">
      <div class="bg-circle bg-circle-1"></div>
      <div class="bg-circle bg-circle-2"></div>
    </div>

    <div class="register-content">
      <div class="register-header">
        <div class="back-btn" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
        </div>
        <div class="header-text">
          <h1>创建账号</h1>
          <p>加入我们，分享你的探店故事</p>
        </div>
      </div>

      <div class="steps-indicator">
        <div class="step-item" :class="{ active: currentStep >= 1, done: currentStep > 1 }">
          <div class="step-circle">
            <span v-if="currentStep <= 1">1</span>
            <el-icon v-else><StarFilled /></el-icon>
          </div>
          <span class="step-text">基本信息</span>
        </div>
        <div class="step-line" :class="{ active: currentStep > 1 }"></div>
        <div class="step-item" :class="{ active: currentStep >= 2, done: currentStep > 2 }">
          <div class="step-circle">
            <span v-if="currentStep <= 2">2</span>
            <el-icon v-else><StarFilled /></el-icon>
          </div>
          <span class="step-text">完善资料</span>
        </div>
        <div class="step-line" :class="{ active: currentStep > 2 }"></div>
        <div class="step-item" :class="{ active: currentStep >= 3 }">
          <div class="step-circle">
            <span>3</span>
          </div>
          <span class="step-text">完成</span>
        </div>
      </div>

      <div class="register-form">
        <div v-if="currentStep === 1" class="step-content animate-fadeInUp">
          <el-form :model="formData" :rules="rules1" ref="formRef1" label-position="top">
            <el-form-item label="手机号/邮箱" prop="account">
              <div class="input-wrapper">
                <el-icon class="input-icon"><UserFilled /></el-icon>
                <input 
                  type="text" 
                  v-model="formData.account" 
                  placeholder="请输入手机号或邮箱"
                  class="custom-input"
                >
              </div>
            </el-form-item>

            <el-form-item label="验证码" prop="code">
              <div class="input-wrapper">
                <el-icon class="input-icon"><ChatDotRound /></el-icon>
                <input 
                  type="text" 
                  v-model="formData.code" 
                  placeholder="请输入验证码"
                  class="custom-input"
                >
                <span class="code-btn" :class="{ disabled: countdown > 0 }" @click="sendCode">
                  {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
                </span>
              </div>
            </el-form-item>

            <el-form-item label="设置密码" prop="password">
              <div class="input-wrapper">
                <el-icon class="input-icon"><MoreFilled /></el-icon>
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="formData.password" 
                  placeholder="6-20位字母数字组合"
                  class="custom-input"
                >
                <el-icon 
                  class="password-toggle" 
                  @click="showPassword = !showPassword"
                >
                  <component :is="showPassword ? MoreFilled : Close" />
                </el-icon>
              </div>
              <p class="input-hint">密码需要6-20位，包含字母和数字</p>
            </el-form-item>

            <el-form-item label="确认密码" prop="confirmPassword">
              <div class="input-wrapper">
                <el-icon class="input-icon"><MoreFilled /></el-icon>
                <input 
                  :type="showConfirmPassword ? 'text' : 'password'" 
                  v-model="formData.confirmPassword" 
                  placeholder="请再次输入密码"
                  class="custom-input"
                >
                <el-icon 
                  class="password-toggle" 
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  <component :is="showConfirmPassword ? MoreFilled : Close" />
                </el-icon>
              </div>
            </el-form-item>
          </el-form>

          <el-button 
            type="primary" 
            block 
            class="next-btn"
            @click="goNextStep(1)"
          >
            下一步
          </el-button>
        </div>

        <div v-else-if="currentStep === 2" class="step-content animate-fadeInUp">
          <el-form :model="formData" :rules="rules2" ref="formRef2" label-position="top">
            <el-form-item label="用户名" prop="username">
              <div class="input-wrapper">
                <el-icon class="input-icon"><UserFilled /></el-icon>
                <input 
                  type="text" 
                  v-model="formData.username" 
                  placeholder="给自己起个好听的名字吧"
                  class="custom-input"
                  maxlength="20"
                >
              </div>
            </el-form-item>

            <el-form-item label="选择头像">
              <div class="avatar-section">
                <div class="avatar-preview">
                  <img :src="selectedAvatar || defaultAvatar" alt="头像预览">
                </div>
                <div class="avatar-options">
                  <div 
                    v-for="(avatar, index) in avatarOptions" 
                    :key="index"
                    class="avatar-option"
                    :class="{ selected: selectedAvatar === avatar }"
                    @click="selectedAvatar = avatar"
                  >
                    <img :src="avatar" :alt="`头像${index + 1}`">
                  </div>
                </div>
              </div>
            </el-form-item>

            <el-form-item label="个人简介" prop="bio">
              <div class="input-wrapper textarea-wrapper">
                <textarea 
                  v-model="formData.bio" 
                  placeholder="介绍一下自己，让更多人认识你吧..."
                  class="custom-input"
                  maxlength="100"
                  rows="3"
                ></textarea>
              </div>
              <p class="char-count">{{ formData.bio.length }}/100</p>
            </el-form-item>

            <el-form-item label="性别" prop="gender">
              <el-radio-group v-model="formData.gender" class="gender-group">
                <el-radio-button value="male">
                  <el-icon><Male /></el-icon>
                  <span>男</span>
                </el-radio-button>
                <el-radio-button value="female">
                  <el-icon><Female /></el-icon>
                  <span>女</span>
                </el-radio-button>
                <el-radio-button value="secret">
                  <el-icon><User /></el-icon>
                  <span>保密</span>
                </el-radio-button>
              </el-radio-group>
            </el-form-item>
          </el-form>

          <div class="step-actions">
            <el-button block class="prev-btn" @click="goPrevStep">上一步</el-button>
            <el-button type="primary" block class="next-btn" @click="goNextStep(2)">完成注册</el-button>
          </div>
        </div>

        <div v-else class="step-content animate-fadeInUp success-content">
          <div class="success-icon animate-float">
            <el-icon><StarFilled /></el-icon>
          </div>
          <h2 class="success-title">注册成功！</h2>
          <p class="success-subtitle">欢迎加入探店种草社区</p>
          
          <div class="success-actions">
            <el-button type="primary" block class="start-btn" @click="startExplore">
              开始探索
            </el-button>
          </div>
        </div>
      </div>

      <div class="login-link">
        <span>已有账号？</span>
        <span class="link-text" @click="goLogin">立即登录</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  ArrowLeft, UserFilled, ChatDotRound, 
  Close, StarFilled, MoreFilled
} from '@element-plus/icons-vue'
import { register } from '@/data/mockData'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const currentStep = ref(1)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const countdown = ref(0)
const selectedAvatar = ref('')

const formRef1 = ref(null)
const formRef2 = ref(null)

const defaultAvatar = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20avatar%20placeholder&image_size=square'

const avatarOptions = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20girl%20avatar%20pink%20hair%20cartoon&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cool%20boy%20avatar%20blue%20style%20cartoon&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20avatar%20cartoon%20style&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20dog%20avatar%20cartoon%20style&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20avatar%20minimalist%20design&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20avatar%20colorful%20style&image_size=square'
]

const formData = reactive({
  account: '',
  code: '',
  password: '',
  confirmPassword: '',
  username: '',
  bio: '',
  gender: 'secret'
})

const rules1 = {
  account: [
    { required: true, message: '请输入手机号或邮箱', trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 6, message: '验证码为6位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { 
      validator: (rule, value, callback) => {
        if (value !== formData.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

const rules2 = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度为2-20个字符', trigger: 'blur' }
  ]
}

const goBack = () => {
  router.back()
}

const goLogin = () => {
  const redirect = route.query.redirect
  router.push({ name: 'Login', query: redirect ? { redirect } : {} })
}

const sendCode = () => {
  if (!formData.account) {
    ElMessage.warning('请先输入手机号或邮箱')
    return
  }
  if (countdown.value > 0) return
  
  ElMessage.success('验证码已发送')
  countdown.value = 60
  
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

const goNextStep = async (step) => {
  if (step === 1) {
    if (!formRef1.value) return
    await formRef1.value.validate((valid) => {
      if (valid) {
        currentStep.value = 2
      }
    })
  } else if (step === 2) {
    if (!formRef2.value) return
    await formRef2.value.validate((valid) => {
      if (valid) {
        register(formData.username, formData.password, formData.account)
        currentStep.value = 3
        ElMessage.success('注册成功！')
      }
    })
  }
}

const goPrevStep = () => {
  currentStep.value--
}

const startExplore = () => {
  const redirect = route.query.redirect
  if (redirect) {
    router.push(redirect)
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: var(--gradient-bg);
}

.register-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.bg-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
}

.bg-circle-1 {
  width: 300px;
  height: 300px;
  background: var(--primary-color);
  top: -100px;
  right: -100px;
}

.bg-circle-2 {
  width: 250px;
  height: 250px;
  background: var(--secondary-color);
  bottom: 100px;
  left: -80px;
}

.register-content {
  position: relative;
  z-index: 1;
  padding: 16px;
  padding-top: calc(16px + env(safe-area-inset-top, 0px));
}

.register-header {
  margin-bottom: 24px;
}

.back-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  cursor: pointer;
  margin-bottom: 16px;
  backdrop-filter: blur(10px);
}

.back-btn .el-icon {
  font-size: 20px;
  color: var(--text-primary);
}

.header-text h1 {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.header-text p {
  font-size: 14px;
  color: var(--text-secondary);
}

.steps-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.step-circle {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.05);
  color: var(--text-light);
  font-size: 14px;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.step-item.active .step-circle,
.step-item.done .step-circle {
  background: var(--gradient-primary);
  color: white;
}

.step-text {
  font-size: 11px;
  color: var(--text-light);
  transition: color var(--transition-fast);
}

.step-item.active .step-text {
  color: var(--text-primary);
  font-weight: 500;
}

.step-line {
  width: 40px;
  height: 2px;
  background: rgba(0, 0, 0, 0.05);
  margin: 0 8px;
  margin-bottom: 16px;
  transition: background var(--transition-fast);
}

.step-line.active {
  background: var(--gradient-primary);
}

.register-form {
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-light);
  margin-bottom: 16px;
}

.step-content {
  min-height: 300px;
}

.input-wrapper {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: var(--radius-lg);
  border: 1px solid transparent;
  transition: all var(--transition-fast);
}

.input-wrapper:focus-within {
  background: white;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(255, 107, 157, 0.1);
}

.textarea-wrapper {
  align-items: flex-start;
  padding-top: 16px;
}

.input-icon {
  font-size: 20px;
  color: var(--text-light);
  margin-right: 12px;
}

.textarea-wrapper .input-icon {
  margin-top: 2px;
}

.custom-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
  resize: none;
}

.custom-input::placeholder {
  color: var(--text-light);
}

.code-btn {
  padding: 6px 12px;
  font-size: 13px;
  color: var(--primary-color);
  background: rgba(255, 107, 157, 0.1);
  border-radius: var(--radius-lg);
  cursor: pointer;
  white-space: nowrap;
}

.code-btn.disabled {
  color: var(--text-light);
  background: rgba(0, 0, 0, 0.05);
  cursor: not-allowed;
}

.password-toggle {
  font-size: 20px;
  color: var(--text-light);
  cursor: pointer;
}

.input-hint {
  font-size: 11px;
  color: var(--text-light);
  margin-top: 6px;
}

.char-count {
  font-size: 11px;
  color: var(--text-light);
  text-align: right;
  margin-top: 6px;
}

.next-btn {
  border-radius: var(--radius-lg);
  padding: 14px;
  font-size: 15px;
  font-weight: 600;
  margin-top: 24px;
}

.step-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.prev-btn {
  border-radius: var(--radius-lg);
  padding: 14px;
  font-size: 15px;
  font-weight: 600;
  border: 2px solid rgba(0, 0, 0, 0.1);
}

.avatar-section {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.avatar-preview {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--primary-color);
  flex-shrink: 0;
}

.avatar-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
}

.avatar-option {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all var(--transition-fast);
}

.avatar-option:hover {
  transform: scale(1.05);
}

.avatar-option.selected {
  border-color: var(--primary-color);
}

.avatar-option img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gender-group {
  width: 100%;
  display: flex;
}

.gender-group :deep(.el-radio-button__inner) {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 10px 16px;
  border-radius: var(--radius-lg) !important;
}

.success-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 0;
}

.success-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.success-icon .el-icon {
  font-size: 80px;
  color: var(--primary-color);
}

.success-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.success-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 32px;
}

.success-actions {
  width: 100%;
}

.start-btn {
  border-radius: var(--radius-lg);
  padding: 14px;
  font-size: 15px;
  font-weight: 600;
}

.login-link {
  text-align: center;
  font-size: 13px;
  color: var(--text-secondary);
}

.link-text {
  color: var(--primary-color);
  cursor: pointer;
  font-weight: 600;
  margin-left: 4px;
}
</style>
