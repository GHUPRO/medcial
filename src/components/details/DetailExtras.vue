<script setup>
import { computed } from 'vue'
import { getCategoryResources } from '../../data/knowledge-resources.js'

const props = defineProps({
  categoryId: { type: String, required: true }
})

const topicContent = {
  d1: [
    ['观察身体变化', '留意症状出现时间、持续情况及伴随表现。若有长期用药、过敏史或既往病史，就医时一并告知医务人员。'],
    ['辨别健康信息', '优先查看卫生健康部门、疾控机构和正规医疗机构发布的资料，不轻信夸大疗效或保证治愈的宣传。'],
    ['做好就医准备', '可提前整理既往检查结果、正在使用的药物和主要问题，帮助医生了解情况。']
  ],
  d2: [
    ['上呼吸道与下呼吸道', '鼻腔、咽喉、气管、支气管和肺共同参与呼吸；感染、过敏和环境刺激可能影响不同部位。'],
    ['减少刺激物暴露', '尽量远离烟草烟雾、粉尘和已知过敏原，空气质量较差时关注官方提示并做好适当防护。'],
    ['慢性呼吸问题管理', '哮喘或慢阻肺患者应遵循医生制定的管理方案，不能因症状暂时缓解而自行停药。']
  ],
  d3: [
    ['胃与食管', '胃参与食物储存和消化，食管负责输送食物。反酸、烧心反复发生或持续影响生活时应咨询医生。'],
    ['肠道健康', '规律进餐、适量饮水和多样化膳食有助于维持正常肠道功能；排便习惯持续改变时应及时评估。'],
    ['肝胆胰功能', '肝脏、胆囊和胰腺参与消化与代谢。持续腹痛、黄疸或不明原因体重下降需要及时就医。']
  ],
  d4: [
    ['关注重要指标', '血压、血脂和血糖异常早期可能没有明显感觉，建议按年龄、病史和医生建议定期检查。'],
    ['管理可改变因素', '减少高盐饮食、避免烟草暴露、保持适量活动，并根据个人情况管理睡眠和体重。'],
    ['识别胸痛警示', '突发或持续胸痛，尤其伴气短、冷汗或晕厥时，不要等待观察，应立即拨打120。']
  ],
  d5: [
    ['脑卒中早期识别', '留意面部不对称、单侧肢体无力和言语异常等突然出现的变化，疑似卒中应立即拨打120。'],
    ['关注神经功能变化', '记忆、语言、视力、协调和平衡能力的持续变化值得记录，并由专业人员评估。'],
    ['维护脑血管健康', '规范管理血压、血糖和血脂，不吸烟，保持规律作息和适量身体活动。']
  ],
  d6: [
    ['了解传播途径', '不同感染可能通过呼吸道、接触或受污染食物和水等途径传播，防护措施应针对具体病原体。'],
    ['做好日常卫生', '勤洗手、保持环境清洁和适度通风；患病期间按医嘱休息并减少不必要的近距离接触。'],
    ['合理使用药物', '抗生素不能治疗普通病毒感染，不自行购买或使用处方药，具体治疗应遵循医生建议。']
  ],
  d7: [
    ['连续监测与记录', '按医嘱记录血压、血糖或其他相关指标，复诊时带上记录，方便医生了解变化趋势。'],
    ['坚持规范治疗', '慢性病往往需要长期管理，不因感觉好转自行停药、减药或更换治疗方案。'],
    ['把管理融入生活', '在自身能力范围内保持均衡饮食、规律作息和适量活动，避免极端节食或过度运动。']
  ],
  d8: [
    ['识别突发危险信号', '明显呼吸困难、意识异常、突发单侧无力或言语困难都需要及时急救评估。'],
    ['严重胸痛及时求助', '新发、严重或持续胸痛可能与急症有关，应立即拨打120并说明准确地点。'],
    ['优先保证现场安全', '先观察现场是否安全，再呼叫急救并听从调度员指导，不实施未经培训的高风险操作。']
  ],
  d9: [
    ['手部卫生', '餐前便后、外出返家后及处理食物前后注意洗手，使用肥皂和流动水清洁双手各部位。'],
    ['疫苗与筛查', '接种和筛查安排会因年龄、健康状况及当地政策而异，可咨询正规接种门诊或医疗机构。'],
    ['保持环境卫生', '根据季节和疾病传播特点做好通风、清洁和饮水饮食卫生，关注疾控机构发布的健康提示。']
  ],
  d10: [
    ['食物多样化', '合理搭配谷薯、蔬菜水果、豆类、奶类和鱼禽蛋等食物，避免长期只依赖少数食物。'],
    ['留意盐、糖和营养标签', '比较包装食品的钠、糖和脂肪含量，结合实际食用量理解标签信息。'],
    ['避免极端饮食', '饮食调整要兼顾营养和个人健康状况，不采用过度节食或网络流行的极端减重方法。']
  ],
  d11: [
    ['先评估再制定计划', '康复目标和训练内容应结合功能评估、疾病阶段及个人需求，由专业团队共同制定。'],
    ['循序渐进恢复功能', '运动、平衡和日常活动训练应从适合自己的程度开始，并根据专业人员建议逐步调整。'],
    ['重视语言与吞咽变化', '语言、沟通或吞咽困难需要专业评估，不自行尝试未经指导的训练或饮食调整。']
  ],
  d12: [
    ['先确保现场安全', '发现突发情况时先观察周围环境，及时呼叫120，并请旁人协助获取专业救援资源。'],
    ['认识AED', '公共场所AED可为心脏骤停急救提供支持，使用时应遵循设备语音提示和急救调度员指导。'],
    ['参加正规急救培训', '公众可通过红十字会等正规机构学习急救知识；遇到实际紧急情况优先呼叫急救并听从指导。']
  ]
}

const topics = computed(() => topicContent[props.categoryId] || [])
const resources = computed(() => getCategoryResources(props.categoryId))
</script>

<template>
  <section v-if="topics.length" class="detail-extra-section">
    <h2>专题知识补充</h2>
    <div class="extra-grid">
      <article v-for="(item, index) in topics" :key="index" class="extra-card">
        <h3>{{ item[0] }}</h3>
        <p>{{ item[1] }}</p>
      </article>
    </div>
  </section>

  <section v-if="resources.length" class="detail-resource-section">
    <h2>图文与视频科普</h2>
    <p class="resource-intro">以下为延伸学习资料，优先选择国内卫生健康部门、疾控机构、医疗机构及专业组织公开发布的内容。</p>
    <div class="resource-list">
      <article v-for="(resource, index) in resources" :key="resource.url + index" class="resource-item">
        <img v-if="resource.image" :src="resource.image" :alt="resource.title" class="resource-image" loading="lazy" />
        <div class="resource-copy">
          <span class="resource-type">{{ resource.type === 'image' ? '图文示意' : resource.type === 'video' ? '视频科普' : '延伸阅读' }}</span>
          <h3>{{ resource.title }}</h3>
          <p>{{ resource.description }}</p>
        </div>
      </article>
    </div>
    <p class="resource-note">本地示意图可直接查看；外部视频和文章的访问入口统一列在下方“参考资料”中。</p>
  </section>

  <section v-if="resources.length" class="detail-reference-section">
    <h2>参考资料</h2>
    <p class="resource-intro">以下链接均来自中国境内可访问的中文科普平台及卫生健康机构。</p>
    <ul class="reference-list">
      <li v-for="(resource, index) in resources" :key="resource.url + index">
        <a :href="resource.url" target="_blank" rel="noopener noreferrer">{{ resource.referencePublisher || resource.publisher }} · {{ resource.referenceTitle || resource.title }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.detail-extra-section, .detail-resource-section { background: white; border-radius: 12px; padding: 22px; margin-bottom: 18px; color: #26394a; }
h2 { font-size: 19px; margin: 0 0 12px; }
.extra-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.extra-card { min-width: 0; padding: 16px; border: 1px solid #edf1f3; border-radius: 10px; background: linear-gradient(145deg, #ffffff, #f8fbfc); }
.extra-card h3 { margin: 0 0 7px; color: #315d78; font-size: 16px; }
.extra-card p { margin: 0; color: #657783; font-size: 14px; line-height: 1.8; }
.resource-intro { margin: 0 0 14px; color: #71828e; font-size: 13px; line-height: 1.7; }
.resource-list { display: grid; gap: 14px; }
.resource-item { display: grid; grid-template-columns: minmax(0, 230px) minmax(0, 1fr); gap: 16px; align-items: start; padding: 14px; border: 1px solid #e1e9ed; border-radius: 10px; background: #ffffff; }
.resource-image { display: block; width: 100%; height: auto; border: 1px solid #edf1f3; border-radius: 8px; }
.resource-copy { min-width: 0; }
.resource-type { color: #d94343; font-size: 12px; font-weight: bold; }
.resource-copy h3 { margin: 6px 0; color: #314b5c; font-size: 16px; }
.resource-copy p { margin: 0 0 8px; color: #657783; font-size: 14px; line-height: 1.7; }
.reference-list { padding-left: 1.3em; margin: 0; color: #657783; line-height: 1.8; }
.reference-list li { margin: 8px 0; }
.reference-list a { color: #315d78; font-size: 14px; overflow-wrap: anywhere; }
.resource-note { margin-top: 12px; color: #71828e; font-size: 12px; line-height: 1.7; }
@media (max-width: 640px) { .extra-grid { grid-template-columns: 1fr; } .resource-item { grid-template-columns: 1fr; } }
</style>
