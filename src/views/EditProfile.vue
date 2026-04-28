<template>
  <div class="edit-profile-page">
    <header class="page-header">
      <div class="back-btn" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <h1 class="header-title">编辑资料</h1>
      <el-button type="primary" size="small" :loading="isSaving" @click="handleSave">保存</el-button>
    </header>

    <div class="edit-content">
      <div class="avatar-section">
        <div class="avatar-wrapper">
          <img class="avatar" :src="formData.avatar || currentUser.avatar" :alt="头像">
          <div class="avatar-overlay" @click="changeAvatar">
            <el-icon><Camera /></el-icon>
            <span>更换</span>
          </div>
        </div>
      </div>

      <el-form :model="formData" :rules="rules" ref="formRef" class="edit-form">
        <el-form-item label="用户名" prop="username">
          <div class="form-input-wrapper">
            <input 
              type="text" 
              v-model="formData.username" 
              placeholder="请输入用户名"
              maxlength="20"
            >
          </div>
        </el-form-item>

        <el-form-item label="简介" prop="bio">
          <div class="form-input-wrapper textarea-wrapper">
            <textarea 
              v-model="formData.bio" 
              placeholder="介绍一下自己，让更多人认识你吧..."
              maxlength="100"
              rows="3"
            ></textarea>
          </div>
          <span class="char-count">{{ formData.bio.length }}/100</span>
        </el-form-item>

        <el-form-item label="性别">
          <div class="gender-options">
            <el-radio-group v-model="formData.gender">
              <el-radio-button value="male">男</el-radio-button>
              <el-radio-button value="female">女</el-radio-button>
              <el-radio-button value="secret">保密</el-radio-button>
            </el-radio-group>
          </div>
        </el-form-item>

        <el-form-item label="生日">
          <div class="form-input-wrapper" @click="showDatePicker = true">
            <input 
              type="text" 
              :value="formData.birthday || '请选择生日'"
              :placeholder="formData.birthday ? '' : '请选择生日'"
              readonly
              :class="{ placeholder: !formData.birthday }"
            >
            <el-icon class="arrow-icon"><ArrowLeft /></el-icon>
          </div>
        </el-form-item>

        <el-form-item label="所在地">
          <div class="form-input-wrapper" @click="showLocationPicker = true">
            <input 
              type="text" 
              :value="formData.location || '请选择城市'"
              :placeholder="formData.location ? '' : '请选择城市'"
              readonly
              :class="{ placeholder: !formData.location }"
            >
            <el-icon class="arrow-icon"><Location /></el-icon>
          </div>
        </el-form-item>

        <el-form-item label="职业">
          <div class="form-input-wrapper">
            <input 
              type="text" 
              v-model="formData.occupation" 
              placeholder="请输入职业"
            >
          </div>
        </el-form-item>

        <el-form-item label="兴趣标签">
          <div class="interest-section">
            <div class="selected-tags">
              <span 
                v-for="tag in formData.interests" 
                :key="tag"
                class="interest-tag"
              >
                {{ tag }}
                <el-icon class="tag-close" @click="removeInterest(tag)"><Close /></el-icon>
              </span>
              <div class="add-tag-btn" @click="showTagInput = true">
                <el-icon><Plus /></el-icon>
              </div>
            </div>
            <div class="recommend-tags" v-if="recommendTags.length > 0">
              <span class="recommend-label">推荐标签：</span>
              <span 
                v-for="tag in recommendTags" 
                :key="tag"
                class="recommend-tag-item"
                :class="{ disabled: formData.interests.includes(tag) }"
                @click="addInterest(tag)"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </el-form-item>
      </el-form>

      <div class="action-section">
        <el-button type="danger" plain block @click="handleLogout">退出登录</el-button>
      </div>
    </div>

    <el-dialog
      v-model="showAvatarPicker"
      title="选择头像"
      width="90%"
      :show-close="false"
    >
      <div class="avatar-picker">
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
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showAvatarPicker = false">取消</el-button>
          <el-button type="primary" @click="confirmAvatar">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog
      v-model="showTagInput"
      title="添加兴趣标签"
      width="90%"
      :show-close="false"
    >
      <div class="tag-input-modal">
        <el-input
          v-model="newTag"
          placeholder="输入标签内容"
          maxlength="10"
          show-word-limit
          @keyup.enter="confirmAddTag"
        ></el-input>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showTagInput = false">取消</el-button>
          <el-button type="primary" @click="confirmAddTag">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog
      v-model="showDatePicker"
      title="选择生日"
      width="90%"
    >
      <el-date-picker
        v-model="birthdayPicker"
        type="date"
        placeholder="选择日期"
        format="YYYY-MM-DD"
        value-format="YYYY-MM-DD"
        style="width: 100%;"
        size="large"
      ></el-date-picker>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ArrowLeft, Camera, Calendar, Location, 
  Plus, Close 
} from '@element-plus/icons-vue'
import { getCurrentUser, saveCurrentUser, logout } from '@/data/mockData'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const formRef = ref(null)
const isSaving = ref(false)
const showAvatarPicker = ref(false)
const showTagInput = ref(false)
const showDatePicker = ref(false)
const showLocationPicker = ref(false)
const selectedAvatar = ref('')
const newTag = ref('')
const birthdayPicker = ref('')

const currentUser = getCurrentUser()

const avatarOptions = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20girl%20avatar%20pink%20hair%20cartoon&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cool%20boy%20avatar%20blue%20style%20cartoon&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20avatar%20cartoon%20style&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20dog%20avatar%20cartoon%20style&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20avatar%20minimalist%20design&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20avatar%20colorful%20style&image_size=square'
]

const recommendTags = [
  '美食探店', '奶茶控', '咖啡爱好者', '旅行达人',
  '摄影爱好者', '健身达人', '时尚穿搭', '美妆护肤',
  '家居生活', '数码科技'
]

const formData = reactive({
  username: '',
  avatar: '',
  bio: '',
  gender: 'secret',
  birthday: '',
  location: '',
  occupation: '',
  interests: []
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度为2-20个字符', trigger: 'blur' }
  ]
}

const goBack = () => {
  router.back()
}

const changeAvatar = () => {
  selectedAvatar.value = formData.avatar || currentUser.avatar
  showAvatarPicker.value = true
}

const confirmAvatar = () => {
  formData.avatar = selectedAvatar.value
  showAvatarPicker.value = false
}

const addInterest = (tag) => {
  if (formData.interests.includes(tag)) {
    ElMessage.warning('该标签已添加')
    return
  }
  if (formData.interests.length >= 10) {
    ElMessage.warning('最多只能添加10个标签')
    return
  }
  formData.interests.push(tag)
}

const removeInterest = (tag) => {
  const index = formData.interests.indexOf(tag)
  if (index > -1) {
    formData.interests.splice(index, 1)
  }
}

const confirmAddTag = () => {
  if (!newTag.value.trim()) {
    ElMessage.warning('请输入标签内容')
    return
  }
  addInterest(newTag.value.trim())
  newTag.value = ''
  showTagInput.value = false
}

const handleSave = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      isSaving.value = true
      
      setTimeout(() => {
        isSaving.value = false
        const updatedUser = { ...currentUser, ...formData }
        if (!formData.avatar) {
          updatedUser.avatar = currentUser.avatar
        }
        saveCurrentUser(updatedUser)
        ElMessage.success('保存成功')
        router.back()
      }, 800)
    }
  })
}

const handleLogout = () => {
  ElMessageBox.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    logout()
    ElMessage.success('已退出登录')
    router.push('/')
  }).catch(() => {})
}

onMounted(() => {
  formData.username = currentUser.username || ''
  formData.avatar = currentUser.avatar || ''
  formData.bio = currentUser.bio || ''
  formData.gender = 'secret'
  formData.interests = []
})
</script>

<style scoped>
.edit-profile-page {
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
  padding: 8px 20px;
}

.edit-content {
  padding: 16px;
}

.avatar-section {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.avatar-wrapper {
  position: relative;
  width: 88px;
  height: 88px;
}

.avatar-wrapper .avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: var(--shadow-sm);
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 32px;
  background: rgba(0, 0, 0, 0.5);
  border-bottom-left-radius: 44px;
  border-bottom-right-radius: 44px;
  cursor: pointer;
}

.avatar-overlay .el-icon {
  font-size: 14px;
  color: white;
}

.avatar-overlay span {
  font-size: 10px;
  color: white;
}

.edit-form {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: 0 16px;
  margin-bottom: 24px;
  border: 1px solid var(--border-light);
}

.edit-form :deep(.el-form-item) {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.edit-form :deep(.el-form-item:last-child) {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.edit-form :deep(.el-form-item__label) {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  padding: 0;
  line-height: 1.5;
}

.form-input-wrapper {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: var(--radius-lg);
  margin-top: 8px;
}

.form-input-wrapper.textarea-wrapper {
  align-items: flex-start;
  padding-top: 12px;
}

.form-input-wrapper input,
.form-input-wrapper textarea {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
  resize: none;
}

.form-input-wrapper input::placeholder,
.form-input-wrapper textarea::placeholder {
  color: var(--text-light);
}

.form-input-wrapper input.placeholder {
  color: var(--text-light);
}

.char-count {
  font-size: 11px;
  color: var(--text-light);
  text-align: right;
  margin-top: 6px;
}

.arrow-icon {
  font-size: 18px;
  color: var(--text-light);
}

.gender-options {
  margin-top: 8px;
}

.gender-options :deep(.el-radio-button__inner) {
  border-radius: var(--radius-lg) !important;
  padding: 10px 20px;
}

.interest-section {
  margin-top: 8px;
}

.selected-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.interest-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: rgba(255, 107, 157, 0.1);
  color: var(--primary-color);
  border-radius: var(--radius-lg);
  font-size: 13px;
}

.tag-close {
  font-size: 14px;
  cursor: pointer;
}

.add-tag-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.03);
  border: 1px dashed rgba(0, 0, 0, 0.1);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.add-tag-btn:hover {
  border-color: var(--primary-color);
  background: rgba(255, 107, 157, 0.05);
}

.add-tag-btn .el-icon {
  font-size: 16px;
  color: var(--text-light);
}

.recommend-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.recommend-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.recommend-tag-item {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 12px;
  transition: all var(--transition-fast);
}

.recommend-tag-item:hover {
  color: var(--primary-color);
  background: rgba(255, 107, 157, 0.1);
}

.recommend-tag-item.disabled {
  color: var(--text-light);
  cursor: not-allowed;
}

.action-section {
  margin-bottom: 24px;
}

.action-section :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 12px;
}

.avatar-picker .avatar-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 16px 0;
}

.avatar-option {
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid transparent;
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

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.tag-input-modal {
  padding: 16px 0;
}
</style>
