import { useEffect, useMemo, useRef, useState } from "react"
import { IconSearch, IconX, IconSettings } from "@tabler/icons-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { searchTokens } from "@/lib/settings-search"
import {
  groupSettingsCatalogHits,
  searchSettingsCatalog,
} from "@/features/settings-search/settings-catalog"

const REGEX_SPECIAL = /[.*+?^${}()|[\]\\]/g

function Highlighted({ text, tokens }) {
  if (tokens.length === 0) return text
  const pattern = new RegExp(
    `(${tokens.map((token) => token.replace(REGEX_SPECIAL, "\\$&")).join("|")})`,
    "gi"
  )
  const words = new Set(tokens)
  return text.split(pattern).map((part, index) =>
    words.has(part.toLocaleLowerCase()) ? (
      <mark key={`${part}-${index}`} className="bg-transparent font-semibold text-primary">
        {part}
      </mark>
    ) : (
      part
    )
  )
}

/** Global settings search: one field, grouped hits, keyboard-first navigation. */
export function SettingsSearch({ onChoose, onEscape, children }) {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const inputRef = useRef(null)

  const hits = useMemo(() => searchSettingsCatalog(query), [query])
  const groups = useMemo(() => groupSettingsCatalogHits(hits), [hits])
  const flat = useMemo(() => groups.flatMap((group) => group.hits), [groups])
  const tokens = useMemo(() => searchTokens(query), [query])
  const searching = query.trim().length > 0
  const activeIndex = flat.length === 0 ? -1 : Math.min(active, flat.length - 1)

  useEffect(() => {
    function onKey(event) {
      const tag = (event.target?.tagName || "").toLowerCase()
      const editable =
        tag === "input" || tag === "textarea" || event.target?.isContentEditable
      if (event.key === "/" && !editable) {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function move(index) {
    activeRef.current = index
    setActive(index)
  }

  function clear() {
    setQuery("")
    move(0)
    inputRef.current?.focus()
  }

  function choose(entry) {
    onChoose(entry)
    setQuery("")
    move(0)
  }

  function moveActive(delta) {
    if (flat.length === 0) return
    const next = (Math.min(activeRef.current, flat.length - 1) + delta + flat.length) % flat.length
    move(next)
    window.requestAnimationFrame(() => {
      document.getElementById(`settings-result-${next}`)?.scrollIntoView?.({ block: "nearest" })
    })
  }

  function onKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault()
      if (searching) clear()
      else onEscape?.()
      return
    }
    if (!searching) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      moveActive(1)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      moveActive(-1)
    } else if (event.key === "Enter") {
      const hit = flat[Math.min(activeRef.current, flat.length - 1)]
      if (hit) {
        event.preventDefault()
        choose(hit.entry)
      }
    }
  }

  return (
    <>
      <div className="relative mb-4">
        <IconSearch
          size={14}
          className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            move(0)
          }}
          onKeyDown={onKeyDown}
          placeholder="Search all settings"
          aria-label="Search all settings"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={searching}
          aria-controls={searching && flat.length > 0 ? "settings-search-results" : undefined}
          aria-activedescendant={
            searching && activeIndex >= 0 ? `settings-result-${activeIndex}` : undefined
          }
          autoComplete="off"
          spellCheck={false}
          className="h-9 pl-8 pr-9 text-xs [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={clear}
            className="absolute right-1.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground"
          >
            <IconX size={12} />
          </button>
        )}
      </div>

      {searching ? (
        <div className="pb-6">
          {flat.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-xs font-medium text-foreground">No setting matches “{query.trim()}”.</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try a shorter word, or a synonym like theme, folder or backup.
              </p>
            </div>
          ) : (
            <>
              <p role="status" className="pb-2 text-[11px] text-muted-foreground">
                {flat.length} {flat.length === 1 ? "result" : "results"}
              </p>
              <div id="settings-search-results" role="listbox" aria-label="Settings results" className="flex flex-col gap-3">
                {groups.map((group) => (
                  <div key={group.page} role="group" aria-label={group.label}>
                    <p className="flex items-center gap-1.5 px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <IconSettings size={12} />
                      {group.label}
                    </p>
                    {group.hits.map((hit) => (
                      <button
                        key={hit.entry.id}
                        id={`settings-result-${hit.index}`}
                        type="button"
                        role="option"
                        tabIndex={-1}
                        aria-selected={hit.index === activeIndex}
                        onMouseEnter={() => move(hit.index)}
                        onClick={() => choose(hit.entry)}
                        className={cn(
                          "flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors",
                          hit.index === activeIndex ? "bg-accent" : "hover:bg-accent/60"
                        )}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-medium text-foreground">
                            <Highlighted text={hit.entry.title} tokens={tokens} />
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {hit.entry.description}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        children
      )}
    </>
  )
}
