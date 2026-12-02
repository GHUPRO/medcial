import db from '../data/knowledge-db.json'

// The normalized JSON is a snapshot of the six SQLite tables.
// Replace these async functions with HTTP calls when a backend is introduced.
const featureMap = new Map(db.feature.map(row => [row.id, row]))
const sourceMap = new Map(db.source.map(row => [row.id, row]))

export async function getKnowledgeList(categoryId) {
  const ids = new Set(db.knowledge_category.filter(row => row.category_id === categoryId).map(row => row.knowledge_id))
  return db.knowledge.filter(row => ids.has(row.id)).map(({ id, name, english, kind, description }) => ({ id, name, english, kind, description }))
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
  ).map(({ id, name, english, kind, description }) => ({ id, name, english, kind, description }))
}
