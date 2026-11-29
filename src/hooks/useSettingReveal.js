import { useEffect } from "react"

/** Scroll to and briefly highlight the row a settings search result opened. */
export function useSettingReveal(target) {
  useEffect(() => {
    if (!target) return

    let frame = 0
    let attempts = 0
    let timer
    const reveal = () => {
      const element = document.getElementById(target.id)
      if (!element) {
        // The target page renders after the results panel gives way to it.
        if (attempts++ < 90) frame = requestAnimationFrame(reveal)
        return
      }
      element.scrollIntoView?.({ block: "center" })
      element.classList.add("setting-flash")
      element.focus?.({ preventScroll: true })
      timer = setTimeout(() => element.classList.remove("setting-flash"), 1600)
    }

    reveal()
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [target])
}
