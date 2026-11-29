// Search model for the settings window. The catalogue is prepared once; a
// query is one pass over normalized strings, never a DOM scan.

export function normalizeSearchText(value) {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

export function searchTokens(query) {
  const parts = normalizeSearchText(query).split(/[^a-z0-9]+/).filter(Boolean)
  const words = parts.filter((token) => token.length > 1)
  return words.length > 0 ? words : parts
}

export function buildSettingsSearchIndex(entries, pageLabels) {
  return entries.map((entry) => ({
    entry,
    title: normalizeSearchText(entry.title),
    description: normalizeSearchText(entry.description),
    keywords: entry.keywords
      .flatMap((word) => {
        const value = normalizeSearchText(word)
        return [value, value.replace(/[^a-z0-9]+/g, " ")]
      })
      .join(" "),
    pageLabel: normalizeSearchText(pageLabels[entry.page] ?? entry.page),
  }))
}

function tokenScore(item, token) {
  if (item.title === token) return 120
  if (item.title.split(/[^a-z0-9]+/).includes(token)) return 100
  if (item.title.startsWith(token)) return 90
  if (item.title.includes(token)) return 70
  if (item.keywords.includes(token)) return 50
  if (item.description.includes(token)) return 25
  if (item.pageLabel.includes(token)) return 12
  return 0
}

export function searchSettings(query, index, limit = 40) {
  const tokens = searchTokens(query)
  if (tokens.length === 0) return []

  const phrase = tokens.join(" ")
  const hits = []
  for (const item of index) {
    let score = 0
    let matched = true
    for (const token of tokens) {
      const value = tokenScore(item, token)
      if (value === 0) {
        matched = false
        break
      }
      score += value
    }
    if (!matched) continue
    if (item.title.includes(phrase)) score += 40
    else if (item.keywords.includes(phrase)) score += 25
    hits.push({ entry: item.entry, score })
  }

  hits.sort(
    (a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title)
  )
  return hits.slice(0, limit)
}

/** Group hits by page, numbering rows after sorting so arrows follow the view. */
export function groupSettingsHits(hits, pageLabels, pageOrder = []) {
  const groups = new Map()
  for (const hit of hits) {
    if (!groups.has(hit.entry.page)) {
      groups.set(hit.entry.page, {
        page: hit.entry.page,
        label: pageLabels[hit.entry.page] ?? hit.entry.page,
        hits: [],
      })
    }
    groups.get(hit.entry.page).hits.push(hit)
  }

  const order = new Map(pageOrder.map((page, i) => [page, i]))
  let index = 0
  return [...groups.values()]
    .sort(
      (a, b) =>
        (order.get(a.page) ?? Number.MAX_SAFE_INTEGER) -
        (order.get(b.page) ?? Number.MAX_SAFE_INTEGER)
    )
    .map((group) => ({
      ...group,
      hits: group.hits.map((hit) => ({ ...hit, index: index++ })),
    }))
}
