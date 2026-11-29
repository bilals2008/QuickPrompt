const SECRET_CLEAR_MS = 60_000

/** Copy a secret, then wipe it after a minute if it is still on the clipboard. */
export async function copySecret(text) {
  await navigator.clipboard.writeText(text)
  setTimeout(async () => {
    try {
      if ((await navigator.clipboard.readText()) === text) {
        await navigator.clipboard.writeText("")
      }
    } catch {
      // A blocked clipboard read means we cannot prove this is still our value,
      // so leave the user's clipboard untouched.
    }
  }, SECRET_CLEAR_MS)
}
