import { api } from "@/lib/api"

const DEFAULT_CLEAR_SECONDS = 60

/** Configured clipboard auto-clear delay in ms; 0 disables it. */
async function clearMs() {
  try {
    const seconds = Number(
      await api.settings?.get?.("credentialsClipboardClearSeconds", DEFAULT_CLEAR_SECONDS)
    )
    return Number.isFinite(seconds) && seconds >= 0 ? seconds * 1000 : DEFAULT_CLEAR_SECONDS * 1000
  } catch {
    return DEFAULT_CLEAR_SECONDS * 1000
  }
}

/** Copy a secret natively, then wipe it after a delay if it is still on the clipboard. */
export async function copySecret(text) {
  const value = String(text ?? "")
  await api.clipboard.writeSecret(value)
  const ms = await clearMs()
  if (ms <= 0) return
  setTimeout(async () => {
    try {
      if ((await api.clipboard.readText()) === value) {
        await api.clipboard.clear()
      }
    } catch {
      // A blocked clipboard read means we cannot prove this is still our value,
      // so leave the user's clipboard untouched.
    }
  }, ms)
}
