import { describe, expect, it } from "vitest"
import { fillTemplate, findTemplateVariables } from "./prompt-copy"

describe("prompt templates", () => {
  it("finds each variable once, ignoring surrounding spaces", () => {
    expect(findTemplateVariables("Hi {{ name }}, {{topic}} and {{name}}")).toEqual([
      "name",
      "topic",
    ])
    expect(findTemplateVariables("no variables here")).toEqual([])
  })

  it("fills every occurrence and leaves blank or unknown ones intact", () => {
    expect(fillTemplate("{{name}} + {{name}}", { name: "A" })).toBe("A + A")
    expect(fillTemplate("{{name}} + {{topic}}", { name: "" })).toBe("{{name}} + {{topic}}")
  })
})
