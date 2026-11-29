import { api } from "@/lib/api"

const VARIABLE = /\{\{\s*([^{}]+?)\s*\}\}/g

export function findTemplateVariables(content) {
  return [...new Set([...String(content ?? "").matchAll(VARIABLE)].map((match) => match[1]))]
}

export function fillTemplate(content, values) {
  return String(content ?? "").replace(VARIABLE, (match, name) =>
    Object.hasOwn(values, name) && values[name] !== "" ? values[name] : match
  )
}

export function recordPromptUse(id) {
  if (id) api.prompts?.recordUse?.(id).catch(() => {})
}

/** Copy a prompt, or ask the shared dialog to fill its variables first. */
export async function copyPrompt(content, id) {
  const variables = findTemplateVariables(content)
  if (variables.length > 0) {
    window.dispatchEvent(
      new CustomEvent("qp:template-fill", { detail: { content, variables, id } })
    )
    return false
  }
  await navigator.clipboard.writeText(content)
  recordPromptUse(id)
  return true
}
