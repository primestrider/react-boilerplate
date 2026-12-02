import { describe, expect, it } from "vitest"

import { i18n } from "."
import { languageMessages } from "./locales"

describe("language plugin", () => {
  it("keeps <html lang> in sync with the active language", async () => {
    await i18n.changeLanguage("id")
    expect(document.documentElement.lang).toBe("id")

    await i18n.changeLanguage("en")
    expect(document.documentElement.lang).toBe("en")
  })

  it.each([
    ["en", 1, "loaded 1 post"],
    ["en", 3, "loaded 3 posts"],
    ["id", 1, "1 post dimuat"],
    ["id", 3, "3 post dimuat"],
  ])("pluralizes with count (%s, %i)", async (lng, count, expected) => {
    await i18n.changeLanguage(lng)
    expect(i18n.t("features.example.tanstack.loaded_posts", { count })).toBe(expected)
  })

  it("has the same keys in every language", () => {
    const keysOf = (value: unknown, prefix = ""): string[] =>
      typeof value === "object" && value !== null
        ? Object.entries(value).flatMap(([key, child]) => keysOf(child, `${prefix}${key}.`))
        : [prefix.slice(0, -1)]

    const [en, ...others] = Object.values(languageMessages).map((messages) =>
      keysOf(messages).sort(),
    )
    for (const keys of others) expect(keys).toEqual(en)
  })
})
