import db from '../data/knowledge-db.json'
import { getKnowledgeResources } from '../data/knowledge-resources.js'

// The normalized JSON is a snapshot of the six SQLite tables.
// Replace these async functions with HTTP calls when a backend is introduced.
const featureMap = new Map(db.feature.map(row => [row.id, row]))

export async function getKnowledgeList(categoryId) {
  const ids = new Set(db.knowledge_category.filter(row => row.category_id === categoryId).map(row => row.knowledge_id))
  return db.knowledge.filter(row => ids.has(row.id)).map(({ id, name, english, kind, description }) => ({ id, name, english, kind, description }))
}

export async function getKnowledgeDetail(id) {
  const record = db.knowledge.find(row => row.id === id)
  if (!record) return null
  const features = db.knowledge_feature.filter(row => row.knowledge_id === id)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(row => ({ ...featureMap.get(row.feature_id), context: row.context }))
  const categoryIds = db.knowledge_category.filter(row => row.knowledge_id === id).map(row => row.category_id)
  const resources = getKnowledgeResources(id, categoryIds)
  // 参考资料统一使用已整理的中国境内中文资源，不直接展示旧数据中的外文来源链接。
  const sources = resources.map((resource, index) => ({
    id: `reference-${index + 1}`,
    publisher: resource.referencePublisher || resource.publisher,
    title: resource.referenceTitle || resource.title,
    url: resource.url
  }))
  return {
    ...record,
    categoryIds,
    features,
    sources,
    resources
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
