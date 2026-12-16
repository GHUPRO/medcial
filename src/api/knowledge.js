import db from '../data/knowledge-db.json'

// The normalized JSON is a snapshot of the six SQLite tables.
// Replace these async functions with HTTP calls when a backend is introduced.
const featureMap = new Map(db.feature.map(row => [row.id, row]))
const sourceMap = new Map(db.source.map(row => [row.id, row]))

function getBriefSummary(description) {
  const text = String(description ?? '').trim()
  const sentence = text.match(/^.*?[。！？!?]/)?.[0]
  if (sentence) return sentence
  return text.length > 34 ? `${text.slice(0, 34)}…` : text
}

export async function getKnowledgeList(categoryId) {
  const ids = new Set(db.knowledge_category.filter(row => row.category_id === categoryId).map(row => row.knowledge_id))
  return db.knowledge.filter(row => ids.has(row.id)).map(({ id, name, english, kind, description }) => ({ id, name, english, kind, summary: getBriefSummary(description), description }))
}

export async function getKnowledgeDetail(id) {
  const record = db.knowledge.find(row => row.id === id)
  if (!record) return null
  const features = db.knowledge_feature.filter(row => row.knowledge_id === id)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(row => ({ ...featureMap.get(row.feature_id), context: row.context, source: sourceMap.get(row.source_id) }))
  const sources = [...new Set([record.source_id, ...features.map(row => row.source.id)])].map(sourceId => sourceMap.get(sourceId))
  return {
    ...record,
    categoryIds: db.knowledge_category.filter(row => row.knowledge_id === id).map(row => row.category_id),
    features,
    sources
  }
}

// Structured educational content lookup, not a medical diagnosis.
export async function searchKnowledge({ categoryId = '', featureIds = [] } = {}) {
  const categories = categoryId ? new Set(db.knowledge_category.filter(row => row.category_id === categoryId).map(row => row.knowledge_id)) : null
  return db.knowledge.filter(row =>
    (!categories || categories.has(row.id)) &&
    featureIds.every(fid => db.knowledge_feature.some(link => link.knowledge_id === row.id && link.feature_id === fid))
  ).map(({ id, name, english, kind, description }) => ({ id, name, english, kind, summary: getBriefSummary(description), description }))
}

// Global keyword lookup across knowledge names and linked symptom labels.
export async function searchKnowledgeByKeyword(keyword) {
  const term = keyword.trim().toLowerCase()
  if (!term) return []
  const match = value => String(value ?? '').toLowerCase().includes(term)
  return db.knowledge.flatMap(row => {
    const symptoms = db.knowledge_feature.filter(link => link.knowledge_id === row.id)
      .map(link => featureMap.get(link.feature_id))
      .filter(feature => feature.type === 'symptom' && match(feature.label))
      .map(feature => feature.label)
    const nameMatch = match(row.name) || match(row.english)
    if (!nameMatch && !symptoms.length) return []
    const categories = db.knowledge_category.filter(link => link.knowledge_id === row.id)
      .map(link => db.category.find(category => category.id === link.category_id)?.name).filter(Boolean)
    return [{ id: row.id, name: row.name, english: row.english, kind: row.kind, summary: getBriefSummary(row.description), description: row.description, matchedSymptoms: symptoms, categories, nameMatch }]
  }).sort((a, b) => Number(b.nameMatch) - Number(a.nameMatch))
}