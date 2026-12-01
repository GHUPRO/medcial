// 临时前端数据层；接入数据库后只需替换下方两个查询接口。
// 条目与分类独立存储，同一个条目可以关联多个分类。
const records = [
  { id: 'influenza', name: '流行性感冒', english: 'Influenza', kind: 'disease', description: '由流感病毒引起的呼吸道传染病。', symptoms: ['发热', '咳嗽', '乏力'] },
  { id: 'asthma', name: '支气管哮喘', english: 'Asthma', kind: 'disease', description: '一种慢性气道疾病。', symptoms: ['喘息', '胸闷', '咳嗽'] },
  { id: 'pneumonia', name: '肺炎', english: 'Pneumonia', kind: 'disease', description: '肺组织发生炎症的一类疾病。', symptoms: ['咳嗽', '发热', '气促'] },
  { id: 'hypertension', name: '高血压', english: 'Hypertension', kind: 'disease', description: '以血压持续升高为主要特点的疾病，部分人没有明显症状。', symptoms: [] },
  { id: 'diabetes-2', name: '2型糖尿病', english: 'Type 2 Diabetes', kind: 'disease', description: '与胰岛素作用或分泌异常相关的慢性代谢性疾病。', symptoms: [] },
  { id: 'gastroenteritis', name: '急性胃肠炎', english: 'Acute Gastroenteritis', kind: 'disease', description: '胃肠道发生急性炎症的一类疾病。', symptoms: ['腹痛', '腹泻', '呕吐'] },
  { id: 'migraine', name: '偏头痛', english: 'Migraine', kind: 'disease', description: '一种可反复发作的神经系统疾病。', symptoms: ['头痛', '恶心'] },
  { id: 'stroke', name: '脑卒中', english: 'Stroke', kind: 'disease', description: '与脑血管病变有关的急症。', symptoms: [] },
  { id: 'hand-hygiene', name: '手部卫生', english: 'Hand Hygiene', kind: 'topic', description: '了解手部卫生与感染预防的关系。' },
  { id: 'balanced-diet', name: '均衡膳食', english: 'Balanced Diet', kind: 'topic', description: '了解食物多样化和合理膳食结构。' },
  { id: 'rehab-basics', name: '康复训练基础', english: 'Rehabilitation Basics', kind: 'topic', description: '了解康复目标、专业评估与个体化训练。' },
  { id: 'cpr', name: '心肺复苏', english: 'CPR', kind: 'topic', description: '了解心肺复苏及正规急救培训。' },
  { id: 'aed', name: '自动体外除颤器', english: 'AED', kind: 'topic', description: '了解自动体外除颤器及其在急救中的作用。' },
  { id: 'emergency-recognition', name: '急症识别', english: 'Emergency Recognition', kind: 'topic', description: '了解紧急情况识别与求助的重要性。' }
]

const categoryLinks = [
  ['influenza', 'd1'], ['influenza', 'd2'], ['influenza', 'd6'],
  ['asthma', 'd2'], ['asthma', 'd7'],
  ['pneumonia', 'd2'],
  ['hypertension', 'd1'], ['hypertension', 'd4'], ['hypertension', 'd7'],
  ['diabetes-2', 'd1'], ['diabetes-2', 'd7'],
  ['gastroenteritis', 'd1'], ['gastroenteritis', 'd3'],
  ['migraine', 'd1'], ['migraine', 'd5'],
  ['stroke', 'd5'], ['stroke', 'd8'],
  ['hand-hygiene', 'd9'], ['balanced-diet', 'd9'], ['balanced-diet', 'd10'],
  ['rehab-basics', 'd11'], ['cpr', 'd12'], ['aed', 'd12'],
  ['emergency-recognition', 'd8'], ['emergency-recognition', 'd12']
]

function withCategories(record) {
  return {
    ...record,
    symptoms: [...(record.symptoms ?? [])],
    categoryIds: categoryLinks.filter(([id]) => id === record.id).map(([, categoryId]) => categoryId)
  }
}

// 未来：GET /api/categories/:categoryId/knowledge
export async function getKnowledgeList(categoryId) {
  const ids = new Set(categoryLinks.filter(([, category]) => category === categoryId).map(([id]) => id))
  return records.filter(record => ids.has(record.id)).map(record => ({
    id: record.id,
    name: record.name,
    english: record.english,
    kind: record.kind,
    description: record.description
  }))
}

// 未来：GET /api/knowledge/:id
export async function getKnowledgeDetail(id) {
  const record = records.find(item => item.id === id)
  return record ? withCategories(record) : null
}
