import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const { writeSecret, readText, clear, getSetting } = vi.hoisted(() => ({
  writeSecret: vi.fn(),
  readText: vi.fn(),
  clear: vi.fn(),
  getSetting: vi.fn(),
}))

vi.mock("@/lib/api", () => ({
  api: {
    clipboard: { writeSecret, readText, clear },
    settings: { get: getSetting },
  },
}))

const { copySecret } = await import("./clipboard")

describe("copySecret", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    writeSecret.mockResolvedValue(undefined)
    readText.mockResolvedValue("")
    clear.mockResolvedValue(undefined)
    getSetting.mockResolvedValue(60)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it("writes a string secret natively and wipes it after the delay if unchanged", async () => {
    readText.mockResolvedValue("s3cret")
    await copySecret("s3cret")
    expect(writeSecret).toHaveBeenCalledWith("s3cret")
    expect(clear).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(60_000)
    expect(clear).toHaveBeenCalledTimes(1)
  })

  it("does not wipe if the clipboard changed", async () => {
    readText.mockResolvedValue("something-else")
    await copySecret("s3cret")
    await vi.advanceTimersByTimeAsync(60_000)
    expect(clear).not.toHaveBeenCalled()
  })

  it("skips wiping when auto-clear is 0", async () => {
    getSetting.mockResolvedValue(0)
    readText.mockResolvedValue("s3cret")
    await copySecret("s3cret")
    await vi.advanceTimersByTimeAsync(120_000)
    expect(readText).not.toHaveBeenCalled()
    expect(clear).not.toHaveBeenCalled()
  })

  it("coerces nullish input to an empty string and uses default timing on bad settings", async () => {
    getSetting.mockRejectedValue(new Error("nope"))
    await copySecret(undefined)
    expect(writeSecret).toHaveBeenCalledWith("")
    await vi.advanceTimersByTimeAsync(60_000)
    expect(readText).toHaveBeenCalledTimes(1)
  })
})
