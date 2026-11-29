import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FolderGlyph } from "@/components/folders/FolderGlyph"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { IconCheck, IconChevronDown, IconFolderPlus } from "@tabler/icons-react"

/** Radix Select rejected empty-string values, so "no folder" keeps its sentinel. */
export const NO_FOLDER = "__none__"

/**
 * Searchable folder picker used by the credential, prompt and import dialogs.
 * Each row keeps the folder's custom icon, color and nested indentation.
 */
export function FolderSelect({
  value,
  onChange,
  folders = [],
  onCreate,
  placeholder = "No folder",
  className,
  triggerClassName,
  disabled = false,
}) {
  const [open, setOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState("")
  const [busy, setBusy] = useState(false)

  const selected = folders.find((f) => f.id === value) || null

  const depth = useMemo(() => {
    const byId = {}
    for (const f of folders) byId[f.id] = f
    const map = {}
    for (const f of folders) {
      let d = 0
      let current = f
      while (current?.parent_id && byId[current.parent_id]) {
        d += 1
        current = byId[current.parent_id]
      }
      map[f.id] = d
    }
    return map
  }, [folders])

  function choose(id) {
    onChange(id)
    setOpen(false)
  }

  const submit = async () => {
    const trimmed = name.trim()
    if (!trimmed || !onCreate) {
      setCreating(false)
      setName("")
      return
    }
    setBusy(true)
    try {
      const created = await onCreate(trimmed)
      const id = typeof created === "string" ? created : created?.id
      if (id) onChange(id)
      setCreating(false)
      setName("")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              disabled={disabled}
              className={cn(
                "flex h-8 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 text-sm whitespace-nowrap transition-colors outline-none hover:bg-accent/40 focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                triggerClassName
              )}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                {selected ? (
                  <>
                    <FolderGlyph folder={selected} size={13} />
                    <span className="truncate">{selected.name}</span>
                  </>
                ) : (
                  <span className="text-muted-foreground">{placeholder}</span>
                )}
              </span>
              <IconChevronDown size={14} className="shrink-0 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-[var(--radix-popover-trigger-width)] p-0"
          >
            <Command loop>
              <CommandInput placeholder="Search folders..." className="h-8 text-xs" />
              <CommandList className="max-h-64">
                <CommandEmpty className="py-6 text-xs text-muted-foreground">
                  No folders found.
                </CommandEmpty>
                <CommandItem
                  value={NO_FOLDER}
                  keywords={[placeholder]}
                  onSelect={() => choose(NO_FOLDER)}
                >
                  <span className="text-muted-foreground">{placeholder}</span>
                  {!selected && <IconCheck className="ml-auto size-3.5 shrink-0" />}
                </CommandItem>
                {folders.map((folder) => (
                  <CommandItem
                    key={folder.id}
                    value={folder.id}
                    keywords={[folder.name]}
                    onSelect={() => choose(folder.id)}
                    className="py-1.5"
                  >
                    <span
                      className="flex min-w-0 items-center gap-1.5"
                      style={{ paddingLeft: `${depth[folder.id] * 12}px` }}
                    >
                      <FolderGlyph folder={folder} size={13} />
                      <span className="truncate">{folder.name}</span>
                    </span>
                    {selected?.id === folder.id && (
                      <IconCheck className="ml-auto size-3.5 shrink-0 text-primary" />
                    )}
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {onCreate && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-8 shrink-0 cursor-pointer"
            title="New folder"
            aria-label="New folder"
            onClick={() => setCreating((c) => !c)}
          >
            <IconFolderPlus size={14} />
          </Button>
        )}
      </div>

      {creating && (
        <div className="flex items-center gap-2">
          <Input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                submit()
              }
              if (e.key === "Escape") {
                setCreating(false)
                setName("")
              }
            }}
            placeholder="New folder name"
            className="h-7 flex-1 text-xs"
          />
          <Button
            type="button"
            size="sm"
            className="h-7 cursor-pointer text-xs"
            disabled={busy || !name.trim()}
            onClick={submit}
          >
            {busy ? "Adding..." : "Add"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 cursor-pointer text-xs"
            onClick={() => {
              setCreating(false)
              setName("")
            }}
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  )
}

export default FolderSelect
