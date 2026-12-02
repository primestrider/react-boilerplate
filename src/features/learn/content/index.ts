import type { Chapter, Lesson } from "../models"
import { ecosystemChapter } from "./ecosystem"
import { fundamentalsChapter } from "./fundamentals"
import { hooksChapter } from "./hooks"
import { renderingChapter } from "./rendering"
import { routerChapter } from "./router"
import { stateChapter } from "./state"
import { testingChapter } from "./testing"

/** The whole curriculum, in reading order. */
export const curriculum: Chapter[] = [
  fundamentalsChapter,
  hooksChapter,
  stateChapter,
  routerChapter,
  ecosystemChapter,
  testingChapter,
  renderingChapter,
]

/** A lesson with where it sits in the curriculum. */
export type LessonLocation = {
  lesson: Lesson
  chapter: Chapter
  /** 1-based position across the whole curriculum. */
  number: number
  previous?: Lesson
  next?: Lesson
}

/** Every lesson, flattened in reading order. */
export const allLessons: Lesson[] = curriculum.flatMap((chapter) => chapter.lessons)

/**
 * Find a lesson by slug, with its chapter and neighbours.
 *
 * @param slug - The lesson slug from the URL.
 * @returns The location, or `undefined` when no lesson has that slug.
 */
export function findLesson(slug: string | undefined): LessonLocation | undefined {
  const index = allLessons.findIndex((lesson) => lesson.slug === slug)
  const lesson = allLessons[index]
  if (!lesson) return undefined

  const chapter = curriculum.find((item) => item.lessons.includes(lesson))
  if (!chapter) return undefined

  return {
    lesson,
    chapter,
    number: index + 1,
    previous: allLessons[index - 1],
    next: allLessons[index + 1],
  }
}
