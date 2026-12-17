<script setup>
import { computed, ref, watch } from 'vue'
import { getKnowledgeDetail } from '../api/knowledge.js'
import { getKnowledgeMedia, getKnowledgeResources } from '../data/knowledge-resources.js'

const props = defineProps({
  backLabel: { type: String, default: '返回分类列表' },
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
const referenceResources = computed(() =>
  detail.value ? getKnowledgeResources(detail.value.id, detail.value.categoryIds || []) : []
)
const detailMediaResources = computed(() =>
  detail.value ? getKnowledgeMedia(detail.value.id) : []
)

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
    <button class="back-button" type="button" @click="emit('back')">← {{ backLabel }}</button>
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
          </li>
        </ul>
       
      </section>

      <section v-if="detailMediaResources.length" class="resource-section">
        <h2>图文与视频科普</h2>
        <p class="resource-intro">点击下方科普卡片，可在新页面查看对应的中文图文资料或视频内容。</p>
        <div class="resource-list">
          <a v-for="(resource, index) in detailMediaResources" :key="resource.url + index" class="resource-item" :class="{ 'resource-item-text': !resource.image }" :href="resource.url" target="_blank" rel="noopener noreferrer">
            <img v-if="resource.image" :src="resource.image" :alt="resource.title" class="resource-image" loading="lazy" />
            <div class="resource-copy">
              <span class="resource-type">{{ resource.type === 'video' ? '视频科普' : '图文科普' }}</span>
              <h3>{{ resource.title }}</h3>
              <p>{{ resource.description }}</p>
              <p class="resource-link-note">点击查看原文或视频内容。</p>
            </div>
          </a>
        </div>
      </section>
      <section>
        <h2>参考资料</h2>
        <p class="resource-intro">以下链接均来自中国境内可访问的中文科普平台及卫生健康机构。</p>
        <ul class="feature-list">
          <li v-for="(source, index) in referenceResources" :key="source.url + index">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.publisher }} · {{ source.referenceTitle || source.title }}</a>
          </li>
        </ul>
       
      </section>
     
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
.resource-intro { margin: 0 0 14px; color: #71828e; font-size: 13px; line-height: 1.7; }
.resource-list { display: grid; gap: 14px; }
.resource-item { display: grid; grid-template-columns: minmax(0, 250px) minmax(0, 1fr); gap: 16px; align-items: start; padding: 14px; border: 1px solid #e1e9ed; border-radius: 10px; background: #ffffff; color: inherit; text-decoration: none; }
.resource-item-text { grid-template-columns: minmax(0, 1fr); }
.resource-image { display: block; width: 100%; height: auto; border-radius: 8px; border: 1px solid #edf1f3; }
.resource-copy { min-width: 0; }
.resource-type { color: #d94343; font-size: 12px; font-weight: bold; }
.resource-copy h3 { margin: 6px 0; color: #314b5c; font-size: 16px; }
.resource-copy p { margin: 0 0 8px; color: #657783; font-size: 14px; line-height: 1.7; }
.resource-link-note { margin-top: 6px !important; color: #71828e !important; font-size: 12px !important; }
@media (max-width: 640px) { .resource-item { grid-template-columns: 1fr; } }
</style>
