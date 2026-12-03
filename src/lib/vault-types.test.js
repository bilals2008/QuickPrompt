import { describe, expect, it } from "vitest"
import { generateSecret, matchesVaultQuery } from "./vault-types"

describe("vault search", () => {
  const item = {
    title: "Work email",
    notes: "backup codes",
    url: "https://mail.example.com",
    type: "password",
    tags: ["work", "mail"],
    meta: { username: "bilal@example.com", expires: "2026-12-31" },
  }

  it("finds credentials by meta, url, tag and type", () => {
    for (const query of ["bilal", "EXAMPLE.COM", "mail", "work", "password", "2026"]) {
      expect(matchesVaultQuery(item, query)).toBe(true)
    }
  })

  it("ignores empty queries and handles string tags", () => {
    expect(matchesVaultQuery(item, "")).toBe(true)
    expect(matchesVaultQuery({ ...item, tags: "work,mail" }, "mail")).toBe(true)
    expect(matchesVaultQuery({ ...item, meta: null }, "bilal")).toBe(false)
  })

  it("does not match unrelated text", () => {
    expect(matchesVaultQuery(item, "zzzzz")).toBe(false)
  })
})

describe("generateSecret", () => {
  it("makes a 24-character secret using only safe alphabet characters", () => {
    const secret = generateSecret()
    expect(secret).toHaveLength(24)
    expect(secret).toMatch(/^[A-HJ-NP-Za-km-z2-9!@#$%^&*]+$/)
    expect(generateSecret()).not.toBe(secret)
  })

  it("honors a custom length", () => {
    expect(generateSecret(8)).toHaveLength(8)
  })
})
