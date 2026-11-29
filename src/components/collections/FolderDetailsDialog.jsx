import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FolderGlyph } from "@/components/folders/FolderGlyph"

function formatDate(value) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" })
}

function formatSize(bytes) {
  if (!bytes) return "0 B"
  const units = ["B", "KB", "MB"]
  let size = bytes
  let i = 0
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024
    i += 1
  }
  return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

export function FolderDetailsDialog({
  folder,
  prompts = [],
  childFolders = [],
  path = [],
  open,
  onOpenChange,
}) {
  if (!folder) return null

  const parts = []
  if (prompts.length > 0) parts.push(`${prompts.length} Prompt${prompts.length !== 1 ? "s" : ""}`)
  if (childFolders.length > 0) parts.push(`${childFolders.length} Folder${childFolders.length !== 1 ? "s" : ""}`)
  const contains = parts.length > 0 ? parts.join(", ") : "Empty"
  const encoder = new TextEncoder()
  const size = prompts.reduce(
    (sum, p) => sum + encoder.encode(p.content || "").length,
    0
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] gap-4 sm:max-w-xs">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-sm">
            <FolderGlyph folder={folder} size={18} />
            <span className="truncate">{folder.name}</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-xs">
          {path.length > 1 && (
            <div className="flex items-start gap-3 py-1">
              <span className="w-20 shrink-0 text-muted-foreground">Path:</span>
              <span className="min-w-0 truncate text-foreground">
                {path.map((p) => p.name).join(" / ")}
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 py-1">
            <span className="w-20 shrink-0 text-muted-foreground">Contains:</span>
            <span className="text-foreground">{contains}</span>
          </div>
          <div className="flex items-center gap-3 py-1">
            <span className="w-20 shrink-0 text-muted-foreground">Size:</span>
            <span className="text-foreground">{formatSize(size)}</span>
          </div>
          <div className="flex items-center gap-3 py-1">
            <span className="w-20 shrink-0 text-muted-foreground">Created:</span>
            <span className="text-foreground">{formatDate(folder.created_at)}</span>
          </div>
          <div className="flex items-center gap-3 py-1">
            <span className="w-20 shrink-0 text-muted-foreground">Modified:</span>
            <span className="text-foreground">{formatDate(folder.updated_at)}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default FolderDetailsDialog
