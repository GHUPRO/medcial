-- Respiratory knowledge associated with cough; use bound parameters in production.
SELECT DISTINCT k.id,k.name FROM knowledge k
JOIN knowledge_category kc ON kc.knowledge_id=k.id
JOIN knowledge_feature kf ON kf.knowledge_id=k.id
JOIN feature f ON f.id=kf.feature_id
WHERE kc.category_id='d2' AND f.type='symptom' AND f.label='咳嗽';
-- Full details with evidence source.
SELECT f.type,f.label,kf.context,s.publisher,s.url FROM knowledge_feature kf
JOIN feature f ON f.id=kf.feature_id JOIN source s ON s.id=kf.source_id
WHERE kf.knowledge_id='hypertension' ORDER BY kf.sort_order;

-- Global symptom or knowledge name search; bind :keyword to a nonempty string.
SELECT DISTINCT k.id, k.name FROM knowledge k
LEFT JOIN knowledge_feature kf ON kf.knowledge_id=k.id
LEFT JOIN feature f ON f.id=kf.feature_id AND f.type='symptom'
WHERE instr(k.name, :keyword)>0 OR instr(lower(k.english),lower(:keyword))>0 OR instr(f.label,:keyword)>0;
