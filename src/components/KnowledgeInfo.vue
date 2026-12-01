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
      <section v-if="detail.kind === 'disease'">
        <h2>相关症状</h2>
        <div v-if="detail.symptoms?.length" class="tags">
          <span v-for="symptom in detail.symptoms" :key="symptom">{{ symptom }}</span>
        </div>
        <p v-else>暂未录入结构化症状信息，不代表没有症状。</p>
      </section>
      <section v-for="heading in (detail.kind === 'disease' ? ['危险因素', '预防措施', '就医提醒'] : ['重点知识', '注意事项'])" :key="heading">
        <h2>{{ heading }}</h2>
        <p class="placeholder">待接入医学知识数据库并审核后补充。</p>
      </section>
      <section>
        <h2>参考资料</h2>
        <p class="placeholder">当前为前端功能演示数据，尚未完成医学来源核验。</p>
      </section>
      <p class="notice">本页用于展示科普网站结构，不能用于疾病诊断或替代专业医疗建议。遇到紧急情况请联系当地急救服务。</p>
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
.placeholder, .notice { color: #71828e; }
.notice { font-size: 13px; line-height: 1.7; }
</style>
