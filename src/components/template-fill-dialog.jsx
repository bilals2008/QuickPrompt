import { useEffect, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { fillTemplate, recordPromptUse } from "@/lib/prompt-copy"

export function TemplateFillDialog() {
  const [request, setRequest] = useState(null)
  const [values, setValues] = useState({})

  useEffect(() => {
    const onFill = (event) => {
      setRequest(event.detail)
      setValues(Object.fromEntries(event.detail.variables.map((name) => [name, ""])))
    }
    window.addEventListener("qp:template-fill", onFill)
    return () => window.removeEventListener("qp:template-fill", onFill)
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!request) return
    try {
      await navigator.clipboard.writeText(fillTemplate(request.content, values))
      recordPromptUse(request.id)
      toast.success("Copied to clipboard!")
      setRequest(null)
    } catch {
      toast.error("Could not copy prompt")
    }
  }

  if (!request) return null

  return (
    <Dialog open onOpenChange={(open) => { if (!open) setRequest(null) }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Fill in prompt variables</DialogTitle>
          <DialogDescription>Leave a field blank to keep its placeholder.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          {request.variables.map((name, index) => (
            <label key={name} className="block space-y-1 text-xs">
              <span className="font-medium">{name}</span>
              <Input
                autoFocus={index === 0}
                value={values[name] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
              />
            </label>
          ))}
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setRequest(null)}>
              Cancel
            </Button>
            <Button type="submit">Copy prompt</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
