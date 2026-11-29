import { describe, expect, it } from "vitest"
import { searchSettings, searchTokens } from "./settings-search"
import {
  groupSettingsCatalogHits,
  searchSettingsCatalog,
} from "@/features/settings-search/settings-catalog"

describe("settings search", () => {
  it("keeps meaningful words and drops one-letter noise", () => {
    expect(searchTokens("Speed Limit")).toEqual(["speed", "limit"])
    expect(searchTokens("c")).toEqual(["c"])
  })

  it("scores a title above a synonym and a synonym above a page name", () => {
    expect(searchSettingsCatalog("backup")[0].entry.id).toBe("setting-auto-backup")
    expect(searchSettingsCatalog("theme")[0].entry.id).toBe("setting-theme")
    expect(searchSettingsCatalog("zzzzz")).toEqual([])
  })

  it("numbers grouped hits so arrows follow the displayed order", () => {
    const groups = groupSettingsCatalogHits(searchSettingsCatalog("show"))
    const indexes = groups.flatMap((group) => group.hits.map((hit) => hit.index))
    expect(indexes).toEqual(indexes.map((_, i) => i))
  })

  it("requires every query word to match", () => {
    const hits = searchSettings("backup theme", [
      {
        entry: { id: "a", page: "backup", title: "Auto-backup", keywords: [], description: "" },
        title: "auto backup",
        keywords: "",
        description: "",
        pageLabel: "backup",
      },
    ])
    expect(hits).toEqual([])
  })
})
