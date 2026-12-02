<script setup>
import { ref, watch } from 'vue'
import { getKnowledgeDetail } from '../api/knowledge.js'

const props = defineProps({
  knowledgeId: { type: String, required: true },
  categoryTitle: { type: String, default: '' }
})
const emit = defineEmits(['back'])
const detail = ref(null)
const loading = ref(false)
const error = ref('')
const retryCount = ref(0)
const diseaseSections = [
  ['symptom', '相关症状'],
  ['risk', '危险因素与诱因'],
  ['prevention', '预防与管理'],
  ['alert', '就医提醒']
]
const topicSections = [['point', '重点知识'], ['caution', '注意事项']]
function itemsFor(type) {
  return detail.value?.features.filter(item => item.type === type) ?? []
}

watch([() => props.knowledgeId, retryCount], async ([id], _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  loading.value = true
  error.value = ''
  detail.value = null
  try {
    const result = await getKnowledgeDetail(id)
    if (active) detail.value = result
  } catch {
    if (active) error.value = '暂时无法读取详情，请重试。'
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })
</script>

<template>
  <div class="knowledge-info">
    <button class="back-button" type="button" @click="emit('back')">← 返回分类列表</button>
    <p class="breadcrumb">{{ categoryTitle }} / 知识详情</p>
    <p v-if="loading" role="status">正在加载……</p>
    <div v-else-if="error" role="alert">
      <p>{{ error }}</p>
      <button type="button" class="back-button" @click="retryCount++">重新加载</button>
    </div>
    <p v-else-if="!detail">未找到该条目。</p>
    <template v-else>
      <header>
        <span class="eyebrow">MEDICAL KNOWLEDGE</span>
        <h1>{{ detail.name }}</h1>
        <p>{{ detail.english }}</p>
      </header>
      <section>
        <h2>基本介绍</h2>
        <p>{{ detail.description }}</p>
      </section>
      <section v-for="[type, heading] in (detail.kind === 'disease' ? diseaseSections : topicSections)" :key="type">
        <h2>{{ heading }}</h2>
        <ul v-if="itemsFor(type).length" class="feature-list">
          <li v-for="item in itemsFor(type)" :key="item.id">
            <span>{{ item.label }}</span>
            <span v-if="item.context" class="context">（{{ item.context }}）</span>
            <a class="source-ref" :href="item.source.url" target="_blank" rel="noopener noreferrer">[{{ item.source.publisher }}]</a>
          </li>
        </ul>
        <p v-else>暂无已录入的相关知识，不代表该情况不存在。</p>
      </section>
      <section>
        <h2>参考资料</h2>
        <ul class="feature-list">
          <li v-for="source in detail.sources" :key="source.id">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.publisher }} · {{ source.title }}</a>
          </li>
        </ul>
        <p class="placeholder">内容根据公开资料整理，尚未经过临床专业审核。</p>
      </section>
      <p class="notice">本页用于健康知识科普，不能用于疾病诊断或替代专业医疗建议。遇到紧急情况请联系当地急救服务。</p>
    </template>
  </div>
</template>

<style scoped>
.knowledge-info { color: #26394a; }
.back-button { border: 1px solid #cbdbe3; background: white; color: #315d78; padding: 9px 15px; border-radius: 8px; cursor: pointer; font: inherit; }
.back-button:hover { background: #eaf2f5; }
.breadcrumb, header p { color: #71828e; }
.eyebrow { font-size: 12px; letter-spacing: 2px; font-weight: bold; color: #d94343; }
header { margin: 24px 0; padding-right: 65px; }
h1 { margin: 8px 0; font-size: 30px; }
section { background: white; border-radius: 12px; padding: 22px; margin-bottom: 16px; }
h2 { font-size: 19px; margin: 0 0 12px; }
section p { line-height: 1.8; margin: 0; color: #657783; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tags span { background: #e9f1f4; color: #315d78; padding: 6px 12px; border-radius: 6px; }
.feature-list { padding-left: 1.3em; margin: 0 0 10px; color: #657783; line-height: 1.8; }
.feature-list li { margin: 8px 0; }
.feature-list a { color: #315d78; overflow-wrap: anywhere; }
.source-ref { margin-left: 8px; font-size: 12px; }
.context { color: #71828e; font-size: 13px; }
.placeholder, .notice { color: #71828e; }
.notice { font-size: 13px; line-height: 1.7; }
</style>
