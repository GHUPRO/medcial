PRAGMA foreign_keys = ON;
CREATE TABLE category (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL UNIQUE, english TEXT NOT NULL);
CREATE TABLE source (id TEXT PRIMARY KEY NOT NULL, publisher TEXT NOT NULL, title TEXT NOT NULL, url TEXT NOT NULL UNIQUE);
CREATE TABLE knowledge (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL, english TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('disease','topic')), description TEXT NOT NULL, source_id TEXT NOT NULL REFERENCES source(id));
CREATE TABLE knowledge_category (knowledge_id TEXT NOT NULL REFERENCES knowledge(id), category_id TEXT NOT NULL REFERENCES category(id), PRIMARY KEY(knowledge_id, category_id));
CREATE TABLE feature (id TEXT PRIMARY KEY NOT NULL, type TEXT NOT NULL CHECK(type IN ('symptom','risk','prevention','alert','point','caution')), label TEXT NOT NULL, UNIQUE(type,label));
CREATE TABLE knowledge_feature (knowledge_id TEXT NOT NULL REFERENCES knowledge(id), feature_id TEXT NOT NULL REFERENCES feature(id), source_id TEXT NOT NULL REFERENCES source(id), context TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL CHECK(sort_order > 0), PRIMARY KEY(knowledge_id,feature_id), UNIQUE(knowledge_id,sort_order));
CREATE INDEX idx_category_knowledge ON knowledge_category(category_id,knowledge_id);
CREATE INDEX idx_feature_knowledge ON knowledge_feature(feature_id,knowledge_id);
