import { describe, expect, it } from "vitest"

import { demoRegistry } from "../components/demos/registry"
import type { Lesson } from "../models"
import { allLessons, curriculum, findLesson } from "./index"

/**
 * Collect the text of every block in a lesson, for content checks.
 *
 * @param lesson - The lesson.
 * @returns One string per text-bearing block.
 */
const blockTexts = (lesson: Lesson) =>
  lesson.blocks.flatMap((block) => {
    switch (block.type) {
      case "heading":
      case "text":
      case "callout":
        return [block.text]
      case "list":
        return block.items
      case "table":
        return [...block.headers, ...block.rows.flat()]
      default:
        return []
    }
  })

describe("curriculum content", () => {
  it("has seven chapters in reading order", () => {
    expect(curriculum.map((chapter) => chapter.id)).toEqual([
      "fundamentals",
      "hooks",
      "state",
      "router",
      "ecosystem",
      "testing",
      "rendering",
    ])
  })

  it("gives every lesson a unique kebab-case slug", () => {
    const slugs = allLessons.map((lesson) => lesson.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it("only references demos that exist, and uses every registered demo", () => {
    const used = new Set<string>(
      allLessons.flatMap((lesson) =>
        lesson.blocks.flatMap((block) => (block.type === "demo" ? [block.demo] : [])),
      ),
    )
    const registered = new Set(Object.keys(demoRegistry))

    expect([...used].filter((key) => !registered.has(key))).toEqual([])
    expect([...registered].filter((key) => !used.has(key))).toEqual([])
  })

  it.each(allLessons.map((lesson) => [lesson.slug, lesson] as const))(
    "%s has a summary, a reading time, a Vue comparison and a recap",
    (_slug, lesson) => {
      expect(lesson.summary.length).toBeGreaterThan(10)
      expect(lesson.minutes).toBeGreaterThanOrEqual(3)
      expect(lesson.minutes).toBeLessThanOrEqual(12)
      // The Vue cheat-sheet lesson is a Vue comparison from start to end.
      if (lesson.slug !== "react-for-vue-developers") {
        expect(
          lesson.blocks.some((block) => block.type === "callout" && block.tone === "vue"),
        ).toBe(true)
      }
      expect(
        lesson.blocks.some((block) => block.type === "heading" && /recap$/i.test(block.text)),
      ).toBe(true)
    },
  )

  it("keeps inline code marks balanced so no stray backtick is rendered", () => {
    for (const lesson of allLessons) {
      for (const text of blockTexts(lesson)) {
        const backticks = text.match(/`/g)?.length ?? 0
        expect({ slug: lesson.slug, text, even: backticks % 2 === 0 }).toMatchObject({
          even: true,
        })
      }
    }
  })
})

describe("findLesson", () => {
  it("returns the lesson with its chapter, position and neighbours", () => {
    const location = findLesson("jsx")

    expect(location?.lesson.title).toBe("JSX: HTML inside JavaScript")
    expect(location?.chapter.id).toBe("fundamentals")
    expect(location?.number).toBe(3)
    expect(location?.previous?.slug).toBe("react-for-vue-developers")
    expect(location?.next?.slug).toBe("components-and-props")
  })

  it("has no previous lesson at the start and no next lesson at the end", () => {
    expect(findLesson(allLessons[0]?.slug)?.previous).toBeUndefined()
    expect(findLesson(allLessons.at(-1)?.slug)?.next).toBeUndefined()
  })

  it("returns undefined for an unknown or missing slug", () => {
    expect(findLesson("does-not-exist")).toBeUndefined()
    expect(findLesson(undefined)).toBeUndefined()
  })
})
