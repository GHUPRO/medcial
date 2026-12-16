<script setup>
import { ref, watch, nextTick } from 'vue'
import KnowledgeInfo from './KnowledgeInfo.vue'
import { searchKnowledge, searchKnowledgeByKeyword } from '../api/knowledge.js'

const mascotUrl = import.meta.env.BASE_URL + "bbf/index.html"
const searchText = ref('')
const query = ref('')
const root = ref(null)
const selectedId = ref(null)
const results = ref([])
const loading = ref(false)
const error = ref('')
const retryCount = ref(0)

const pick = ref(null)
const picking = ref(false)
const hint = ref('点我，随机看一条科普')

async function recommend() {
  if (picking.value) return
  picking.value = true
  try {
    const rows = await searchKnowledge()
    const pool = rows.length > 1 ? rows.filter(row => row.id !== pick.value?.id) : rows
    pick.value = pool[Math.floor(Math.random() * pool.length)]
    if (!pick.value) hint.value = '暂无可推荐的条目'
  } catch {
    pick.value = null
    hint.value = '加载失败，点我重试'
  } finally {
    picking.value = false
  }
}

function submitSearch() {
  const keyword = searchText.value.trim()
  if (!keyword) return
  if (keyword === query.value) retryCount.value++
  else query.value = keyword
}

watch([query, retryCount], async ([keyword], _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  selectedId.value = null
  results.value = []
  loading.value = true
  error.value = ''
  try {
    const rows = await searchKnowledgeByKeyword(keyword)
    if (active) results.value = rows
  } catch {
    if (active) error.value = '暂时无法读取搜索结果，请重试。'
  } finally {
    if (active) loading.value = false
  }
})

async function select(id) {
  selectedId.value = id
  await nextTick()
  root.value?.closest('.main-content')?.scrollTo({ top: 0 })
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
        :back-label="query ? '返回搜索结果' : '返回搜索页'"
        @back="select(null)"
      />
      <div v-else key="results">
        <header>
          <div class="heading">
            <div>
              <span class="eyebrow">MEDICAL KNOWLEDGE SEARCH</span>
              <h1>全局搜索</h1>
            </div>
            <div class="companion">
              <div class="bubble" aria-live="polite">
                <button v-if="pick" type="button" @click="select(pick.id)">
                  <small>随机科普 · 点击查看</small>
                  {{ pick.name }} →
                </button>
                <span v-else>{{ hint }}</span>
              </div>
              <div class="mascot">
                <iframe title="BBF 搜索吉祥物" :src="mascotUrl" tabindex="-1"></iframe>
                <button type="button" aria-label="随机推荐科普条目" title="换一条推荐"
                  :disabled="picking" @click="recommend"></button>
              </div>
            </div>
          </div>
          <form role="search" @submit.prevent="submitSearch">
            <input v-model="searchText" type="search" aria-label="疾病名称或症状" placeholder="输入疾病名称或症状，例如咳嗽" />
            <button type="submit" :disabled="!searchText.trim()">搜索</button>
          </form>
          <p class="hint">搜索相关科普知识，不用于疾病诊断。</p>
        </header>
        <section v-if="query">
          <p class="keyword">关键词：{{ query }}</p>
          <p v-if="loading" role="status">正在搜索……</p>
          <div v-else-if="error" role="alert">
            <p>{{ error }}</p>
            <button type="button" class="retry" @click="retryCount++">重新搜索</button>
          </div>
          <p v-else-if="!results.length">未找到匹配的科普条目，请尝试其他关键词。</p>
          <template v-else>
            <h2>相关科普条目 · {{ results.length }} 条</h2>
            <div class="result-list">
              <button v-for="item in results" :key="item.id" type="button" class="result-card" @click="select(item.id)">
                <div class="copy">
                  <span class="type">{{ item.kind === 'disease' ? '疾病科普' : '健康知识' }}</span>
                  <h3>{{ item.name }}</h3>
                  <span class="english">{{ item.english }}</span>
                  <p>{{ item.summary }}</p>
                  <p class="metadata">{{ item.categories.join(' · ') }}</p>
                  <div v-if="item.matchedSymptoms.length" class="tags">
                    <span v-for="symptom in item.matchedSymptoms" :key="symptom">{{ symptom }}</span>
                  </div>
                </div>
                <span class="arrow" aria-hidden="true">›</span>
              </button>
            </div>
          </template>
        </section>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.heading { container-type: inline-size; flex-wrap: wrap; }
.companion { display: flex; align-items: center; justify-content: flex-end; margin-left: auto; gap: 8px; max-width: 100%; }
.mascot { position: relative; width: 136px; height: 160px; flex: none; }
.mascot iframe, .mascot button { position: absolute; inset: 0; border: 0; width: 100%; height: 100%; }
.mascot iframe { pointer-events: none; }
.companion button { background: transparent; color: inherit; font: inherit; border: none; cursor: pointer; padding: 0; border-radius: 12px; }
.companion button:focus-visible { outline: 2px solid #315d78; }
.bubble { position: relative; background: white; color: #315d78; max-width: 210px; border-radius: 16px; filter: drop-shadow(0 3px 6px #315d781a); font-size: 14px; line-height: 1.6; }
.bubble::after { content: ''; position: absolute; left: 100%; top: 45%; border: 8px solid transparent; border-left-color: white; }
.bubble button, .bubble span { display: block; padding: 12px 16px; text-align: left; }
.bubble small { display: block; color: #657783; margin-bottom: 3px; }
.bubble button:hover { color: #b93333; }
@container (max-width: 630px) {
  .mascot { width: 85px; height: 100px; }
  .companion { width: 100%; justify-content: center; }
}
.search-shell { max-width: 900px; margin: 0 auto; color: #26394a; }
.search-shell { padding: clamp(16px, 4vw, 48px); }
form { display: flex; gap: 8px; margin-top: 24px; }
input { flex: 1; min-width: 0; padding: 12px; border: 1px solid #cbdbe3; border-radius: 10px; font: inherit; }
form button { background: #315d78; color: white; border: 0; border-radius: 10px; padding: 12px 18px; font: inherit; cursor: pointer; }
form button:disabled { opacity: .5; cursor: not-allowed; }
.keyword { overflow-wrap: anywhere; }
header { margin-bottom: 28px; overflow-wrap: anywhere; }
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
