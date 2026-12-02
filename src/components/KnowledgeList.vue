<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import KnowledgeInfo from './KnowledgeInfo.vue'
import { getKnowledgeList } from '../api/knowledge.js'

const props = defineProps({
  categoryId: { type: String, required: true },
  title: { type: String, default: '' },
  entitle: { type: String, default: '' },
  overview: { type: [Object, Function], default: null }
})

const root = ref(null)
const records = ref([])
const keyword = ref('')
const selectedId = ref(null)
const showOverview = ref(false)
const loading = ref(false)
const error = ref('')
const retryCount = ref(0)

watch(() => props.categoryId, () => {
  selectedId.value = null
  keyword.value = ''
  showOverview.value = false
}, { immediate: true })

watch([() => props.categoryId, retryCount], async ([id], _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  loading.value = true
  error.value = ''
  records.value = []
  try {
    const result = await getKnowledgeList(id)
    if (active) records.value = result
  } catch {
    if (active) error.value = '暂时无法读取分类列表，请重试。'
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

const visibleRecords = computed(() => {
  const term = keyword.value.trim().toLowerCase()
  return records.value.filter(item =>
    !term || [item.name, item.english].some(text => text.toLowerCase().includes(term))
  )
})

async function selectKnowledge(id) {
  selectedId.value = id
  await nextTick()
  root.value?.closest('.detail-layer')?.scrollTo({ top: 0 })
}
</script>

<template>
  <div ref="root" class="knowledge-list-shell">
    <Transition name="inner-fade" mode="out-in">
      <KnowledgeInfo
        v-if="selectedId"
        :key="selectedId"
        :knowledge-id="selectedId"
        :category-title="title"
        @back="selectKnowledge(null)"
      />
      <div v-else key="category">
        <header class="list-header">
          <span class="eyebrow">MEDICAL KNOWLEDGE</span>
          <h1>{{ title }}</h1>
          <p>{{ entitle }} · 点击右上角红十字返回轮盘</p>
        </header>
        <button v-if="overview" type="button" class="overview-toggle" :aria-expanded="showOverview" @click="showOverview = !showOverview">
          {{ showOverview ? '− 收起分类概览' : '+ 查看分类概览' }}
        </button>
        <div v-if="showOverview && overview" class="overview-panel">
          <component :is="overview" :title="title" :entitle="entitle" :sector-id="categoryId" />
        </div>
        <section class="list-section">
          <div class="list-heading">
            <h2>相关科普条目</h2>
            <span v-if="!loading && !error">{{ visibleRecords.length }} 条</span>
          </div>
          <label class="search-label">
            <span>分类内搜索</span>
            <input v-model="keyword" type="search" placeholder="输入疾病或知识名称（中英文）" />
          </label>
          <p class="demo-note">知识来自公开医学资料的整理，尚未经过临床专业审核；当前使用数据库结构的本地数据快照。</p>
          <p v-if="loading" role="status">正在加载……</p>
          <div v-else-if="error" role="alert">
            <p>{{ error }}</p>
            <button type="button" class="overview-toggle" @click="retryCount++">重新加载</button>
          </div>
          <p v-else-if="!visibleRecords.length">暂无匹配的科普条目。</p>
          <div v-else class="card-list">
            <button v-for="item in visibleRecords" :key="item.id" type="button" class="knowledge-card" @click="selectKnowledge(item.id)">
              <div class="card-copy">
                <span class="card-type">{{ item.kind === 'disease' ? '疾病科普' : '健康知识' }}</span>
                <h3>{{ item.name }}</h3>
                <span class="english-name">{{ item.english }}</span>
                <p>{{ item.description }}</p>
              </div>
              <span class="arrow" aria-hidden="true">›</span>
            </button>
          </div>
        </section>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.knowledge-list-shell { max-width: 900px; margin: 0 auto; color: #26394a; }
.list-header { margin-bottom: 24px; padding-right: 65px; }
.eyebrow { color: #d94343; font-size: 12px; letter-spacing: 2px; font-weight: bold; }
h1 { font-size: 30px; margin: 12px 0; }
.list-header p, .list-heading span, .english-name { color: #71828e; }
.overview-toggle { border: 1px solid #cbdbe3; border-radius: 8px; background: white; color: #315d78; padding: 12px 18px; cursor: pointer; font: inherit; }
.overview-toggle:hover { background: #eaf2f5; }
.overview-panel { margin: 18px 0; padding: 18px; background: #eaf0f3; border-radius: 12px; }
.list-section { margin-top: 28px; }
.list-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
h2 { font-size: 21px; }
.search-label { display: flex; flex-direction: column; gap: 6px; color: #657783; font-size: 13px; }
.search-label input { width: 100%; border: 1px solid #dce8ed; background: white; border-radius: 10px; padding: 13px 16px; color: #26394a; font: inherit; font-size: 15px; }
.demo-note { font-size: 12px; color: #71828e; line-height: 1.7; margin: 12px 0 18px; }
.card-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 14px; }
.knowledge-card { text-align: left; display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; color: inherit; background: white; border: 1px solid #e1e9ed; border-radius: 12px; padding: 20px; cursor: pointer; font: inherit; transition: transform .18s, border-color .18s, box-shadow .18s; }
.knowledge-card:hover { transform: translateY(-2px); border-color: #8db8c5; box-shadow: 0 5px 16px #315d7812; }
.knowledge-card:focus-visible, .overview-toggle:focus-visible, input:focus-visible { outline: 2px solid #315d78; outline-offset: 2px; }
.card-copy { min-width: 0; }
.card-type { color: #d94343; font-size: 12px; }
h3 { font-size: 19px; margin: 8px 0 4px; }
.english-name { font-size: 12px; overflow-wrap: anywhere; }
.knowledge-card p { color: #657783; font-size: 14px; line-height: 1.6; margin: 10px 0 0; }
.arrow { color: #315d78; font-size: 28px; flex-shrink: 0; }
.inner-fade-enter-active, .inner-fade-leave-active { transition: opacity .18s ease; }
.inner-fade-enter-from, .inner-fade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .inner-fade-enter-active, .inner-fade-leave-active, .knowledge-card { transition: none; }
}
</style>
