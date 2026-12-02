<script setup>
import { ref, watch, nextTick } from 'vue'
import KnowledgeInfo from './KnowledgeInfo.vue'
import { searchKnowledgeByKeyword } from '../api/knowledge.js'

const props = defineProps({ query: { type: String, required: true } })
const root = ref(null)
const selectedId = ref(null)
const results = ref([])
const loading = ref(false)
const error = ref('')
const retryCount = ref(0)

watch([() => props.query, retryCount], async ([query], _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  selectedId.value = null
  results.value = []
  loading.value = true
  error.value = ''
  try {
    const rows = await searchKnowledgeByKeyword(query)
    if (active) results.value = rows
  } catch {
    if (active) error.value = '暂时无法读取搜索结果，请重试。'
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

async function select(id) {
  selectedId.value = id
  await nextTick()
  root.value?.closest('.detail-layer')?.scrollTo({ top: 0 })
}
</script>

<template>
  <div ref="root" class="search-shell">
    <Transition name="search-inner" mode="out-in">
      <KnowledgeInfo
        v-if="selectedId"
        :key="selectedId"
        :knowledge-id="selectedId"
        category-title="全局搜索"
        back-label="返回搜索结果"
        @back="select(null)"
      />
      <div v-else key="results">
        <header>
          <span class="eyebrow">MEDICAL KNOWLEDGE SEARCH</span>
          <h1>全局搜索</h1>
          <p>关键词：{{ query }} · 点击右上角红十字返回轮盘</p>
          <p class="hint">结果仅代表科普内容与名称或症状的关联，不代表诊断或患病概率。</p>
        </header>
        <p v-if="loading" role="status">正在搜索……</p>
        <div v-else-if="error" role="alert">
          <p>{{ error }}</p>
          <button type="button" class="retry" @click="retryCount++">重新搜索</button>
        </div>
        <p v-else-if="!results.length">未找到匹配的科普条目，可返回轮盘修改关键词。</p>
        <template v-else>
          <h2>相关科普条目 · {{ results.length }} 条</h2>
          <div class="result-list">
            <button v-for="item in results" :key="item.id" type="button" class="result-card" @click="select(item.id)">
              <div class="copy">
                <span class="type">{{ item.kind === 'disease' ? '疾病科普' : '健康知识' }}</span>
                <h3>{{ item.name }}</h3>
                <span class="english">{{ item.english }}</span>
                <p>{{ item.description }}</p>
                <p class="metadata">{{ item.categories.join(' · ') }}</p>
                <div v-if="item.matchedSymptoms.length" class="tags">
                  <span v-for="symptom in item.matchedSymptoms" :key="symptom">{{ symptom }}</span>
                </div>
              </div>
              <span class="arrow" aria-hidden="true">›</span>
            </button>
          </div>
        </template>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.search-shell { max-width: 900px; margin: 0 auto; color: #26394a; }
header { padding-right: 65px; margin-bottom: 28px; overflow-wrap: anywhere; }
.eyebrow, .type { color: #d94343; font-size: 12px; font-weight: 600; }
.eyebrow { letter-spacing: 2px; }
h1 { font-size: 30px; margin: 12px 0; }
header p, .english, .metadata { color: #71828e; }
.hint { font-size: 13px; line-height: 1.6; }
h2 { font-size: 21px; }
.result-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 14px; }
.result-card { display: flex; gap: 12px; align-items: center; justify-content: space-between; text-align: left; width: 100%; padding: 20px; border: 1px solid #e1e9ed; background: white; border-radius: 12px; color: inherit; cursor: pointer; font: inherit; transition: transform .18s, border-color .18s; }
.result-card:hover { transform: translateY(-2px); border-color: #8db8c5; }
.result-card:focus-visible, .retry:focus-visible { outline: 2px solid #315d78; outline-offset: 2px; }
.copy { min-width: 0; }
h3 { font-size: 19px; margin: 8px 0 4px; }
.english { font-size: 12px; overflow-wrap: anywhere; }
.result-card p { font-size: 14px; line-height: 1.6; margin: 10px 0 0; }
.result-card .metadata { font-size: 12px; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.tags span { font-size: 12px; color: #315d78; background: #e9f1f4; border-radius: 6px; padding: 5px 8px; }
.arrow { flex-shrink: 0; color: #315d78; font-size: 28px; }
.retry { font: inherit; color: #315d78; background: white; border: 1px solid #cbdbe3; padding: 9px 15px; border-radius: 8px; cursor: pointer; }
.search-inner-enter-active, .search-inner-leave-active { transition: opacity .18s ease; }
.search-inner-enter-from, .search-inner-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .search-inner-enter-active, .search-inner-leave-active, .result-card { transition: none; }
}
</style>
