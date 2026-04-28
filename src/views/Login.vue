<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-circle bg-circle-1"></div>
      <div class="bg-circle bg-circle-2"></div>
      <div class="bg-circle bg-circle-3"></div>
    </div>

    <div class="login-content">
      <div class="login-header">
        <div class="back-btn" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
        </div>
        <div class="logo-section">
          <div class="logo-icon">
            <el-icon><Camera /></el-icon>
          </div>
          <h1 class="app-name">探店种草</h1>
          <p class="app-slogan">发现城市里的美好</p>
        </div>
      </div>

      <div class="login-form">
        <div class="form-title">
          <h2>欢迎回来</h2>
          <p>登录你的账号，继续探索</p>
        </div>

        <el-form :model="formData" :rules="rules" ref="formRef" class="form-content">
          <el-form-item prop="username">
            <div class="input-wrapper">
              <el-icon class="input-icon"><UserFilled /></el-icon>
              <input 
                type="text" 
                v-model="formData.username" 
                placeholder="请输入用户名/手机号"
                class="custom-input"
              >
            </div>
          </el-form-item>

          <el-form-item prop="password">
            <div class="input-wrapper">
              <el-icon class="input-icon"><MoreFilled /></el-icon>
              <input 
                :type="showPassword ? 'text' : 'password'" 
                v-model="formData.password" 
                placeholder="请输入密码"
                class="custom-input"
              >
              <el-icon 
                class="password-toggle" 
                @click="showPassword = !showPassword"
              >
                <component :is="showPassword ? MoreFilled : Close" />
              </el-icon>
            </div>
          </el-form-item>

          <div class="form-options">
            <label class="remember-label">
              <el-checkbox v-model="formData.remember">记住密码</el-checkbox>
            </label>
            <span class="forgot-link" @click="handleForgot">忘记密码？</span>
          </div>

          <el-form-item>
            <el-button 
              type="primary" 
              block 
              class="login-btn"
              :loading="isLoading"
              @click="handleLogin"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>

        <div class="divider-section">
          <span class="divider-line"></span>
          <span class="divider-text">其他登录方式</span>
          <span class="divider-line"></span>
        </div>

        <div class="social-login">
          <div class="social-item" @click="handleSocialLogin('wechat')">
            <div class="social-icon" style="background: #07C160">
              <el-icon><ChatDotRound /></el-icon>
            </div>
            <span class="social-name">微信</span>
          </div>
          <div class="social-item" @click="handleSocialLogin('qq')">
            <div class="social-icon" style="background: #12B7F5">
              <el-icon><ChatDotRound /></el-icon>
            </div>
            <span class="social-name">QQ</span>
          </div>
          <div class="social-item" @click="handleSocialLogin('weibo')">
            <div class="social-icon" style="background: #E6162D">
              <el-icon><ChatDotRound /></el-icon>
            </div>
            <span class="social-name">微博</span>
          </div>
        </div>

        <div class="register-link">
          <span>还没有账号？</span>
          <span class="link-text" @click="goRegister">立即注册</span>
        </div>
      </div>

      <div class="agreement-text">
        登录即表示同意
        <span class="agreement-link" @click="showAgreement('user')">《用户协议》</span>
        和
        <span class="agreement-link" @click="showAgreement('privacy')">《隐私政策》</span>
      </div>
    </div>

    <el-dialog
      v-model="showAgreementDialog"
      :title="agreementTitle"
      width="90%"
    >
      <div class="agreement-content">
        <p>感谢您使用探店种草社区！</p>
        <p v-if="agreementType === 'user'">
          用户协议内容：为了提供更好的服务，请您遵守社区规范，尊重他人，不发布违法违规内容。我们致力于为用户提供一个友好、安全的社区环境。
        </p>
        <p v-else>
          隐私政策内容：我们尊重您的隐私，不会随意泄露您的个人信息。您的账号信息、发布的内容等会被妥善保管。
        </p>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  ArrowLeft, Camera, UserFilled, 
  Close, ChatDotRound, MoreFilled 
} from '@element-plus/icons-vue'
import { login } from '@/data/mockData'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const formRef = ref(null)
const showPassword = ref(false)
const isLoading = ref(false)
const showAgreementDialog = ref(false)
const agreementType = ref('user')
const agreementTitle = ref('')

const formData = reactive({
  username: '',
  password: '',
  remember: false
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度为2-20个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur' }
  ]
}

const goBack = () => {
  const redirect = route.query.redirect
  if (redirect) {
    router.push(redirect)
  } else {
    router.back()
  }
}

const goRegister = () => {
  const redirect = route.query.redirect
  router.push({ name: 'Register', query: redirect ? { redirect } : {} })
}

const handleLogin = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      isLoading.value = true
      
      setTimeout(() => {
        isLoading.value = false
        login(formData.username, formData.password)
        ElMessage({
          message: '登录成功！',
          type: 'success',
          duration: 1500
        })
        
        const redirect = route.query.redirect
        setTimeout(() => {
          if (redirect) {
            router.push(redirect)
          } else {
            router.push('/')
          }
        }, 500)
      }, 1000)
    }
  })
}

const handleForgot = () => {
  ElMessage.info('忘记密码功能开发中')
}

const handleSocialLogin = (type) => {
  ElMessage.info(`${type}登录功能开发中`)
}

const showAgreement = (type) => {
  agreementType.value = type
  agreementTitle.value = type === 'user' ? '用户协议' : '隐私政策'
  showAgreementDialog.value = true
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: var(--gradient-bg);
}

.login-bg {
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
  top: 200px;
  left: -80px;
}

.bg-circle-3 {
  width: 200px;
  height: 200px;
  background: var(--accent-color);
  bottom: 100px;
  right: 50px;
}

.login-content {
  position: relative;
  z-index: 1;
  padding: 16px;
  padding-top: calc(16px + env(safe-area-inset-top, 0px));
}

.login-header {
  margin-bottom: 32px;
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
  margin-bottom: 24px;
  backdrop-filter: blur(10px);
  transition: all var(--transition-fast);
}

.back-btn:hover {
  background: white;
  transform: scale(1.05);
}

.back-btn .el-icon {
  font-size: 20px;
  color: var(--text-primary);
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo-icon {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  margin-bottom: 16px;
}

.logo-icon .el-icon {
  font-size: 36px;
  color: white;
}

.app-name {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.app-slogan {
  font-size: 14px;
  color: var(--text-secondary);
}

.login-form {
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-light);
}

.form-title {
  text-align: center;
  margin-bottom: 24px;
}

.form-title h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.form-title p {
  font-size: 13px;
  color: var(--text-secondary);
}

.form-content {
  margin-bottom: 24px;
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

.input-icon {
  font-size: 20px;
  color: var(--text-light);
  margin-right: 12px;
}

.custom-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
}

.custom-input::placeholder {
  color: var(--text-light);
}

.password-toggle {
  font-size: 20px;
  color: var(--text-light);
  cursor: pointer;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.remember-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.forgot-link {
  font-size: 13px;
  color: var(--primary-color);
  cursor: pointer;
}

.forgot-link:hover {
  text-decoration: underline;
}

.login-btn {
  border-radius: var(--radius-lg);
  padding: 14px;
  font-size: 15px;
  font-weight: 600;
}

.divider-section {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
}

.divider-text {
  font-size: 12px;
  color: var(--text-light);
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 32px;
  margin-bottom: 24px;
}

.social-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.social-item:hover {
  transform: scale(1.05);
}

.social-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: white;
  font-size: 24px;
  box-shadow: var(--shadow-sm);
}

.social-name {
  font-size: 12px;
  color: var(--text-secondary);
}

.register-link {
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

.link-text:hover {
  text-decoration: underline;
}

.agreement-text {
  text-align: center;
  font-size: 11px;
  color: var(--text-light);
  margin-top: 24px;
  padding: 0 16px;
}

.agreement-link {
  color: var(--primary-color);
  cursor: pointer;
}

.agreement-content {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-secondary);
}

.agreement-content p {
  margin-bottom: 12px;
}
</style>
