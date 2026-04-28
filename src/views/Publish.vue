<template>
  <div class="publish-page">
    <header class="publish-header">
      <div class="header-left" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <h1 class="header-title">发布笔记</h1>
      <div class="header-right">
        <el-button 
          type="primary" 
          size="small" 
          :loading="isPublishing"
          @click="handlePublish"
        >发布</el-button>
      </div>
    </header>

    <div class="publish-content">
      <div class="media-section">
        <div class="media-list">
          <div 
            v-for="(media, index) in mediaList" 
            :key="index" 
            class="media-item"
          >
            <img :src="media.url" :alt="media.name">
            <div class="media-remove" @click="removeMedia(index)">
              <el-icon><Close /></el-icon>
            </div>
            <div class="media-order">{{ index + 1 }}</div>
          </div>
          <div 
            v-if="mediaList.length < 9" 
            class="add-media-item"
            @click="showMediaPicker"
          >
            <el-icon class="add-icon"><Plus /></el-icon>
            <span class="add-text">添加图片/视频</span>
            <span class="add-count">{{ mediaList.length }}/9</span>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-item">
          <input 
            type="text" 
            v-model="formData.title" 
            placeholder="给笔记起个吸引人的标题吧~"
            class="title-input"
            maxlength="50"
          >
          <span class="char-count">{{ formData.title.length }}/50</span>
        </div>

        <div class="form-item">
          <textarea 
            v-model="formData.content" 
            placeholder="分享你的探店体验、好物推荐或旅行见闻...让更多人发现这份美好 ✨"
            class="content-textarea"
            rows="6"
            maxlength="2000"
          ></textarea>
          <span class="char-count">{{ formData.content.length }}/2000</span>
        </div>

        <div class="form-item select-item" @click="showCategoryPicker = true">
          <span class="label">选择分类</span>
          <div class="value-wrapper">
            <span class="value" :class="{ placeholder: !selectedCategory }">
              {{ selectedCategory ? selectedCategory.name : '请选择分类' }}
            </span>
            <el-icon class="arrow"><ArrowRight /></el-icon>
          </div>
        </div>

        <div class="form-item select-item" @click="showLocationPicker = true">
          <el-icon class="location-icon"><Location /></el-icon>
          <div class="value-wrapper">
            <span class="value" :class="{ placeholder: !formData.location }">
              {{ formData.location || '添加位置' }}
            </span>
            <el-icon class="arrow"><ArrowRight /></el-icon>
          </div>
        </div>

        <div class="form-item tags-item">
          <div class="tags-header">
            <span class="label">添加标签</span>
            <span class="tip">最多5个</span>
          </div>
          <div class="tags-list">
            <span 
              v-for="tag in selectedTags" 
              :key="tag" 
              class="tag-item"
            >
              <span class="tag-text">#{{ tag }}</span>
              <el-icon class="tag-close" @click="removeTag(tag)"><Close /></el-icon>
            </span>
            <div 
              v-if="selectedTags.length < 5" 
              class="add-tag-item"
              @click="showTagInput = true"
            >
              <el-icon><Plus /></el-icon>
            </div>
          </div>
          <div class="hot-tags" v-if="hotTags.length > 0">
            <span class="hot-label">热门标签：</span>
            <span 
              v-for="tag in hotTags" 
              :key="tag" 
              class="hot-tag-item"
              :class="{ disabled: selectedTags.includes(tag) }"
              @click="addTag(tag)"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="setting-item">
          <span class="setting-label">谁可以看</span>
          <div class="setting-value">
            <el-radio-group v-model="formData.visibility" size="small">
              <el-radio-button value="public">
                <el-icon><MoreFilled /></el-icon>
                <span>公开</span>
              </el-radio-button>
              <el-radio-button value="friends">
                <el-icon><UserFilled /></el-icon>
                <span>好友可见</span>
              </el-radio-button>
              <el-radio-button value="private">
                <el-icon><StarFilled /></el-icon>
                <span>仅自己可见</span>
              </el-radio-button>
            </el-radio-group>
          </div>
        </div>

        <div class="setting-item">
          <span class="setting-label">允许保存</span>
          <el-switch v-model="formData.allowSave" />
        </div>

        <div class="setting-item">
          <span class="setting-label">允许评论</span>
          <el-switch v-model="formData.allowComment" />
        </div>
      </div>
    </div>

    <el-dialog 
      v-model="showCategoryPicker" 
      title="选择分类" 
      width="90%"
      :show-close="false"
    >
      <div class="category-picker">
        <div class="category-grid">
          <div 
            v-for="category in categories" 
            :key="category.id" 
            class="category-option"
            :class="{ selected: selectedCategory?.id === category.id }"
            @click="selectCategory(category)"
          >
            <div class="category-icon" :style="{ background: category.color + '20', color: category.color }">
              <el-icon><component :is="getIconName(category.icon)" /></el-icon>
            </div>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showCategoryPicker = false">取消</el-button>
          <el-button type="primary" @click="confirmCategory">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog
      v-model="showTagInput"
      title="添加标签"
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
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ArrowLeft, Plus, Close, Location, ArrowRight, 
  UserFilled,
  Food, CoffeeCup, Camera, 
  ShoppingBag, Dish, StarFilled, House, MoreFilled
} from '@element-plus/icons-vue'
import { categories, addNote } from '@/data/mockData'
import { ElMessage } from 'element-plus'

const router = useRouter()

const isPublishing = ref(false)
const showCategoryPicker = ref(false)
const showLocationPicker = ref(false)
const showTagInput = ref(false)

const selectedCategory = ref(null)
const tempCategory = ref(null)
const selectedTags = ref([])
const newTag = ref('')

const hotTags = [
  '探店打卡', '美食分享', '周末去哪玩', '拍照好去处', 
  '咖啡爱好者', '奶茶控', '穿搭分享', '旅行日记', '好物推荐'
]

const randomImagePrompts = [
  'beautiful cafe interior warm cozy atmosphere',
  'delicious food dish presentation restaurant',
  'stunning city skyline night view',
  'peaceful park garden scenery',
  'modern shopping mall interior',
  'cozy bookstore interior bookshelves',
  'trendy bubble tea shop pink decoration',
  'romantic restaurant candlelight dinner',
  'colorful street market local food',
  'elegant boutique store display'
]

const mediaList = ref([
  { url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20cafe%20interior%20warm%20cozy%20atmosphere&image_size=square_hd', type: 'image', name: '示例图片1' }
])

const showMediaPicker = () => {
  if (mediaList.value.length >= 9) {
    ElMessage.warning('最多只能添加9张图片')
    return
  }
  const randomPrompt = randomImagePrompts[Math.floor(Math.random() * randomImagePrompts.length)]
  const newImage = {
    url: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(randomPrompt)}&image_size=square_hd`,
    type: 'image',
    name: `图片${mediaList.value.length + 1}`
  }
  mediaList.value.push(newImage)
  ElMessage.success('图片添加成功')
}

const formData = reactive({
  title: '',
  content: '',
  category: null,
  location: '',
  tags: [],
  visibility: 'public',
  allowSave: true,
  allowComment: true
})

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

const getIconName = (iconName) => {
  return iconMap[iconName] || MoreFilled
}

const goBack = () => {
  if (formData.title || formData.content || mediaList.value.length > 0) {
    ElMessage.warning('内容已保存到草稿箱')
  }
  router.back()
}

const removeMedia = (index) => {
  mediaList.value.splice(index, 1)
}

const selectCategory = (category) => {
  tempCategory.value = category
}

const confirmCategory = () => {
  selectedCategory.value = tempCategory.value
  formData.category = selectedCategory.value
  showCategoryPicker.value = false
}

const addTag = (tag) => {
  if (selectedTags.value.includes(tag)) {
    ElMessage.warning('该标签已添加')
    return
  }
  if (selectedTags.value.length >= 5) {
    ElMessage.warning('最多只能添加5个标签')
    return
  }
  selectedTags.value.push(tag)
  formData.tags = [...selectedTags.value]
}

const removeTag = (tag) => {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
    formData.tags = [...selectedTags.value]
  }
}

const confirmAddTag = () => {
  if (!newTag.value.trim()) {
    ElMessage.warning('请输入标签内容')
    return
  }
  addTag(newTag.value.trim())
  newTag.value = ''
  showTagInput.value = false
}

const handlePublish = () => {
  if (!formData.title.trim()) {
    ElMessage.warning('请输入标题')
    return
  }
  if (mediaList.value.length === 0) {
    ElMessage.warning('请至少添加一张图片或视频')
    return
  }
  if (!selectedCategory.value) {
    ElMessage.warning('请选择分类')
    return
  }
  
  isPublishing.value = true
  
  setTimeout(() => {
    const noteData = {
      title: formData.title.trim(),
      content: formData.content.trim(),
      images: mediaList.value.map(m => m.url),
      category: selectedCategory.value,
      tags: selectedTags.value,
      location: formData.location
    }
    
    addNote(noteData)
    
    isPublishing.value = false
    ElMessage({
      message: '发布成功！',
      type: 'success',
      duration: 2000
    })
    setTimeout(() => {
      router.push('/')
    }, 1000)
  }, 1500)
}
</script>

<style scoped>
.publish-page {
  min-height: 100vh;
  background: var(--gradient-bg);
  padding-bottom: 20px;
}

.publish-header {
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

.header-left {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background var(--transition-fast);
}

.header-left:hover {
  background: rgba(0, 0, 0, 0.05);
}

.header-left .el-icon {
  font-size: 20px;
  color: var(--text-primary);
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.header-right :deep(.el-button) {
  border-radius: var(--radius-lg);
  padding: 8px 20px;
}

.publish-content {
  padding: 16px;
}

.media-section {
  margin-bottom: 16px;
}

.media-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.media-item {
  position: relative;
  width: calc(33.33% - 6px);
  aspect-ratio: 1;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.media-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.media-remove {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  cursor: pointer;
}

.media-remove .el-icon {
  font-size: 14px;
  color: white;
}

.media-order {
  position: absolute;
  bottom: 4px;
  right: 4px;
  font-size: 11px;
  color: white;
  background: rgba(0, 0, 0, 0.5);
  padding: 2px 6px;
  border-radius: 10px;
}

.add-media-item {
  width: calc(33.33% - 6px);
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.8);
  border: 2px dashed rgba(255, 107, 157, 0.4);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.add-media-item:hover {
  border-color: var(--primary-color);
  background: rgba(255, 107, 157, 0.05);
}

.add-icon {
  font-size: 28px;
  color: var(--text-light);
}

.add-text {
  font-size: 11px;
  color: var(--text-secondary);
}

.add-count {
  font-size: 10px;
  color: var(--text-light);
}

.form-section {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-bottom: 16px;
  border: 1px solid var(--border-light);
}

.form-item {
  position: relative;
  margin-bottom: 16px;
}

.form-item:last-child {
  margin-bottom: 0;
}

.title-input,
.content-textarea {
  width: 100%;
  padding: 12px;
  border: none;
  background: rgba(0, 0, 0, 0.02);
  border-radius: var(--radius-sm);
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
  resize: none;
}

.title-input {
  font-size: 16px;
  font-weight: 600;
}

.title-input::placeholder,
.content-textarea::placeholder {
  color: var(--text-light);
}

.char-count {
  position: absolute;
  right: 8px;
  bottom: 8px;
  font-size: 11px;
  color: var(--text-light);
}

.select-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  cursor: pointer;
}

.select-item:first-child {
  border-top: none;
}

.label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

.value-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.value {
  font-size: 14px;
  color: var(--text-primary);
}

.value.placeholder {
  color: var(--text-light);
}

.arrow {
  font-size: 16px;
  color: var(--text-light);
}

.location-icon {
  font-size: 20px;
  color: var(--primary-color);
  margin-right: 8px;
}

.tags-item {
  padding-top: 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.tags-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.tip {
  font-size: 12px;
  color: var(--text-light);
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  background: rgba(255, 107, 157, 0.1);
  border-radius: var(--radius-lg);
  cursor: default;
}

.tag-text {
  font-size: 13px;
  color: var(--primary-color);
}

.tag-close {
  font-size: 14px;
  color: var(--primary-color);
  cursor: pointer;
}

.add-tag-item {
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

.add-tag-item:hover {
  border-color: var(--primary-color);
  background: rgba(255, 107, 157, 0.05);
}

.add-tag-item .el-icon {
  font-size: 16px;
  color: var(--text-light);
}

.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.hot-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.hot-tag-item {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 12px;
  transition: all var(--transition-fast);
}

.hot-tag-item:hover {
  color: var(--primary-color);
  background: rgba(255, 107, 157, 0.1);
}

.hot-tag-item.disabled {
  color: var(--text-light);
  cursor: not-allowed;
}

.settings-section {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 16px;
  border: 1px solid var(--border-light);
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.setting-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.setting-label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

.setting-value :deep(.el-radio-button__inner) {
  display: flex;
  align-items: center;
  gap: 4px;
  border-radius: var(--radius-lg) !important;
  padding: 8px 16px;
}

.category-picker .category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.category-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.category-option:hover {
  background: rgba(255, 107, 157, 0.05);
}

.category-option.selected {
  background: rgba(255, 107, 157, 0.1);
}

.category-option .category-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.category-option .category-name {
  font-size: 12px;
  color: var(--text-primary);
  text-align: center;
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
