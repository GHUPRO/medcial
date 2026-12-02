
<script setup>
import { ref, markRaw } from 'vue'
import KnowledgeList from './KnowledgeList.vue'
import KnowledgeSearch from './KnowledgeSearch.vue'

import DiseaseDetail from './details/diseaseDetail.vue'
import BreathDetail from './details/breathDetail.vue'
import PreventionDetail from './details/preventionDetail.vue'
import AtomDetail from './details/atomDetail.vue'
import SlowDetail from './details/slowDetail.vue'
import HeartDetail from './details/heartDetail.vue'
import MindDetail from './details/mindDetail.vue'
import EatDetail from './details/eatDetail.vue'
import ImportantDetail from './details/importantDetail.vue'
import EmergencyDetail from './details/emergencyDetail.vue'
import RecoveryDetail from './details/recoveryDetail.vue'
import Common from './details/common.vue'

// ==============================
// 1. 十二个功能入口
// ==============================

const sectors = [
  { id: 'd1', label: '常见疾病', en: 'Common Diseases', page: markRaw(Common) },
  { id: 'd2', label: '呼吸系统', en: 'Respiratory System', page: markRaw(BreathDetail) },
  { id: 'd3', label: '消化系统', en: 'Digestive System', page: markRaw(AtomDetail) },
  { id: 'd4', label: '心血管', en: 'Cardiovascular System', page: markRaw(HeartDetail) },

  { id: 'd5', label: '神经系统', en: 'Nervous System', page: markRaw(MindDetail) },
  { id: 'd6', label: '感染性疾病', en: 'Infectious Diseases', page: markRaw(DiseaseDetail) },
  { id: 'd7', label: '慢性病症', en: 'Chronic Diseases', page: markRaw(SlowDetail) },
  { id: 'd8', label: '危急重症', en: 'Critical Conditions', page: markRaw(ImportantDetail) },

  { id: 'd9', label: '预防知识', en: 'Disease Prevention', page: markRaw(PreventionDetail) },
  { id: 'd10', label: '饮食健康', en: 'Healthy Diet', page: markRaw(EatDetail) },
  { id: 'd11', label: '康复常识', en: 'Rehabilitation', page: markRaw(RecoveryDetail) },
  { id: 'd12', label: '急救方法', en: 'First Aid', page: markRaw(EmergencyDetail) }
]

// ==============================
// 2. 当前界面状态
// ==============================

const currentDetail = ref(null)
const selectedSector = ref(null)

const isExpanded = ref(false)
const searchText = ref('')
const activeQuery = ref('')
const mode = ref('category')

function submitSearch() {
  const query = searchText.value.trim()
  if (!query || isExpanded.value) return
  activeQuery.value = query
  selectedSector.value = null
  currentDetail.value = null
  mode.value = 'search'
  isExpanded.value = true
}

// ==============================
// 3. 点击扇区
// ==============================

function selectSector(item, index) {
  if (isExpanded.value) return

  mode.value = 'category'
  currentDetail.value = item.page

  // 保存被点击扇区的方向
  selectedSector.value = {
    ...item,
    angle: index * 30 + 15
  }

  isExpanded.value = true
}

// 点击红十字，返回导航
function goBack() {
  isExpanded.value = false
}

// ==============================
// 4. SVG 几何计算
// ==============================

const centerX = 400
const centerY = 300

const innerRadius = 112
const outerRadius = 255

// 极坐标转 SVG 坐标
function polar(radius, angle) {
  const rad = angle * Math.PI / 180

  return {
    x: centerX + radius * Math.cos(rad),
    y: centerY + radius * Math.sin(rad)
  }
}

// 生成环形扇区路径
function sectorPath(index) {
  const gap = 2.5

  const startAngle = index * 30 - 90 + gap / 2
  const endAngle = (index + 1) * 30 - 90 - gap / 2

  const p1 = polar(outerRadius, startAngle)
  const p2 = polar(outerRadius, endAngle)
  const p3 = polar(innerRadius, endAngle)
  const p4 = polar(innerRadius, startAngle)

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${outerRadius} ${outerRadius} 0 0 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${innerRadius} ${innerRadius} 0 0 0 ${p4.x} ${p4.y}`,
    'Z'
  ].join(' ')
}

// 扇区文字位置
function labelPosition(index) {
  const angle = index * 30 - 75

  return polar(185, angle)
}

// ==============================
// 5. 缩小导航盘移动到对角位置
// ==============================

function navigationPosition() {
  if (!isExpanded.value) {
    // 初始状态
    return {
      left: '50%',
      top: '44%'
    }
  }

  // 展开状态
  return {
    left: '88%',
    top: '8%'
  }
}
</script>

<template>
  <div class="home-stage">

    <!-- ========================
         详情层
    ========================= -->
    <Transition name="detail">
      <div
        v-if="isExpanded"
        class="detail-layer"
      >
        <KnowledgeSearch
          v-if="mode === 'search'"
          :key="'search-' + activeQuery"
          :query="activeQuery"
        />
        <KnowledgeList
          v-else-if="currentDetail && selectedSector"
          :key="selectedSector.id"
          :overview="currentDetail"
          :title="selectedSector.label"
          :entitle="selectedSector.en"
          :category-id="selectedSector.id"
        />
      </div>
    </Transition>

    <!-- ========================
         导航整体
    ========================= -->
    <div
      class="navigation-art"
      :class="{ expanded: isExpanded }"
      :style="navigationPosition()"
    >

      <svg
        class="navigation-svg"
        viewBox="0 0 800 600"
        xmlns="http://www.w3.org/2000/svg"
      >

        <!-- 十二个环形扇区 -->
        <g class="sector-group">

          <g
            v-for="(item, index) in sectors"
            :key="item.id"
            class="sector"
            @click="selectSector(item, index)"
          >
            <path
              :d="sectorPath(index)"
              :class="{
                selected: isExpanded && mode === 'category' && selectedSector?.id === item.id
              }"
            />

            <text
              :x="labelPosition(index).x"
              :y="labelPosition(index).y"
              class="sector-label"
            >
              {{ item.label }}
            </text>
          </g>

        </g>

        <!-- 中央红十字 -->
        <g
          class="cross-group"
          @click="goBack"
        >
          <circle
            cx="400"
            cy="300"
            r="108"
            fill="#ffffff"
            stroke="#e8edef"
            stroke-width="2"
          />

          <path
            class="cross"
            d="
              M 365 235
              H 435
              V 265
              H 465
              V 335
              H 435
              V 365
              H 365
              V 335
              H 335
              V 265
              H 365
              Z
            "
          />

          <text
            x="400"
            y="390"
            class="cross-caption"
          >
            MEDICAL
          </text>
        </g>

      </svg>

    </div>

    <Transition name="wheel-search">
      <form v-if="!isExpanded" class="wheel-search" role="search" @submit.prevent="submitSearch">
        <label for="global-knowledge-search">全局医学知识搜索</label>
        <div class="wheel-search-row">
          <input id="global-knowledge-search" v-model="searchText" type="search" autocomplete="off" placeholder="输入疾病名称或症状，例如 咳嗽" />
          <button type="submit" :disabled="!searchText.trim()">搜索</button>
        </div>
        <p>搜索相关科普知识，不用于疾病诊断。</p>
      </form>
    </Transition>

  </div>
</template>

<style scoped>

/* =========================
   主容器
========================= */

.home-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 600px;

  overflow: hidden;
  background: #f3f6f8;
}

/* =========================
   导航整体
========================= */

.navigation-art {
  position: absolute;
  width: min(88%, 760px, 90vh);
  aspect-ratio: 4 / 3;

  left: 50%;
  top: 50%;

  transform: translate(-50%, -50%) scale(1);
  transform-origin: center center;

  z-index: 5;

  transition:
    left 0.45s cubic-bezier(.22,.8,.25,1),
    top 0.45s cubic-bezier(.22,.8,.25,1),
    transform 0.45s cubic-bezier(.22,.8,.25,1);
}

.navigation-art.expanded {
  transform: translate(-50%, -50%) scale(0.25);
}



/* SVG */
.navigation-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

/* =========================
   扇区
========================= */

.sector {
  cursor: pointer;
}

.sector path {
  fill: #dce8ed;
  stroke: #ffffff;
  stroke-width: 3;

  transition:
    fill .2s,
    filter .2s;
}

.sector:hover path {
  fill: #8db8c5;
  filter: drop-shadow(0 2px 5px #7895a055);
}

.sector path.selected {
  fill: #d94343;
}

.sector-label {
  fill: #315d78;
  font-size: 16px;
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: middle;

  pointer-events: none;
}

/* =========================
   红十字
========================= */

.cross-group {
  cursor: pointer;
}

.cross {
  fill: #d94343;
  filter: drop-shadow(0 3px 8px #0002);
}

.cross-caption {
  fill: #315d78;
  font-size: 11px;
  font-weight: bold;
  text-anchor: middle;
  letter-spacing: 2px;
}

/* =========================
   详情层
========================= */

.detail-layer {
  position: absolute;
  inset: 0;
  z-index: 2;

  padding: 35px;
  overflow-y: auto;
}

/* 同时淡入淡出 */
.detail-enter-active {
  transition: opacity 0.3s ease;
}

.detail-leave-active {
  transition: opacity 0.15s ease;
}

.detail-enter-from,
.detail-leave-to {
  opacity: 0;
}

.wheel-search {
  position: absolute;
  z-index: 6;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  width: min(88%, 560px);
  text-align: center;
  color: #315d78;
}
.wheel-search label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; }
.wheel-search-row { display: flex; gap: 8px; }
.wheel-search input {
  flex: 1; min-width: 0; border: 1px solid #cbdbe3; background: white;
  border-radius: 10px; padding: 12px 14px; font: inherit; color: #26394a;
}
.wheel-search button { border: 0; background: #315d78; color: white; border-radius: 10px; padding: 12px 22px; font: inherit; cursor: pointer; }
.wheel-search button:disabled { opacity: .45; cursor: not-allowed; }
.wheel-search p { font-size: 12px; margin: 7px 0 0; color: #657783; }
.wheel-search-enter-active, .wheel-search-leave-active { transition: opacity .3s ease, transform .3s ease; }
.wheel-search-enter-from, .wheel-search-leave-to { opacity: 0; transform: translate(-50%, 10px); }
.wheel-search-leave-active { pointer-events: none; }
@media (prefers-reduced-motion: reduce) {
  .wheel-search-enter-active, .wheel-search-leave-active, .navigation-art, .detail-enter-active, .detail-leave-active { transition: none; }
}
</style>
