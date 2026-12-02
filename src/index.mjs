/**
 * @fileoverview Standalone Client-Side Site Search indexer and #hashtag query
 * engine for `@getlikha/likha-plugin-search` (v0.1.0).
 */
// Likha Web — Copyright (c) 2026 Likha / Asensado. AGPL-3.0-only.

export const PLUGIN_MANIFEST = {
  id: 'search-connector',
  name: 'Client-Side Site Search',
  version: '0.1.0',
  category: 'site-feature',
  repoUrl: 'https://github.com/GetLikha/likha-plugin-search',
}

const HEX_COLOR_RE = /^[0-9a-f]{3}(?:[0-9a-f]{3})?$/i

/** Extracts normalized lowercase #hashtag slugs (ignoring CSS hex colors). */
export function parseHashtags(raw, requireHashPrefix = true) {
  if (!raw || typeof raw !== 'string') return []
  const found = new Set()
  const pattern = requireHashPrefix
    ? /(?:^|[\s,;(])#([a-z][a-z0-9-]{1,31})\b/gi
    : /(?:^|[\s,;])#?([a-z][a-z0-9-]{1,31})\b/gi
  let match
  while ((match = pattern.exec(raw)) !== null) {
    const slug = match[1].toLowerCase()
    if (!HEX_COLOR_RE.test(slug)) found.add(slug)
  }
  return [...found]
}

/** Executes a weighted hashtag + text query against a static search index. */
export function querySearchIndex(index, rawQuery, limit = 12) {
  const trimmed = String(rawQuery || '').trim().toLowerCase()
  if (!trimmed) return []
  const reqTags = parseHashtags(trimmed, true)
  const clean = trimmed.replace(/#[a-z0-9-]+/gi, ' ').replace(/\s+/g, ' ').trim()
  const terms = clean ? clean.split(' ') : []
  const hits = []

  for (const doc of index.documents || []) {
    const dtags = Array.isArray(doc.tags) ? doc.tags : []
    let score = 0
    let ok = true
    for (const req of reqTags) {
      if (dtags.includes(req)) score += 50
      else if (dtags.some(t => t.startsWith(req))) score += 25
      else { ok = false; break }
    }
    if (!ok) continue
    if (terms.length) {
      const title = (doc.title || '').toLowerCase()
      const excerpt = (doc.excerpt || '').toLowerCase()
      let any = false
      for (const term of terms) {
        if (title.includes(term)) { score += 25; any = true }
        if (excerpt.includes(term)) { score += 10; any = true }
      }
      if (!any) continue
    }
    if (score > 0) hits.push({ document: doc, score })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}
