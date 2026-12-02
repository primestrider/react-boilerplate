import { create } from "zustand"
import { persist } from "zustand/middleware"

type LearnProgressState = {
  /** Slugs of the lessons the reader marked as done, in the order they were marked. */
  completed: string[]

  /** Mark a lesson as done, or as not done when it already is. */
  toggleCompleted: (slug: string) => void
  /** Forget every completed lesson. */
  reset: () => void
}

/**
 * Course progress, saved in localStorage so it survives reloads.
 * Only slugs are stored; a slug that no longer exists is simply ignored by the UI.
 */
export const useLearnProgressStore = create<LearnProgressState>()(
  persist(
    (set) => ({
      completed: [],

      toggleCompleted: (slug) =>
        set((state) => ({
          completed: state.completed.includes(slug)
            ? state.completed.filter((item) => item !== slug)
            : [...state.completed, slug],
        })),
      reset: () => set({ completed: [] }),
    }),
    { name: "learn-progress", version: 1 },
  ),
)

/* =========================================================
 * SELECTORS
 * ======================================================= */

/**
 * Build a selector that tells whether one lesson is done.
 *
 * @param slug - The lesson slug.
 * @returns A selector for `useLearnProgressStore`.
 */
export const selectIsCompleted = (slug: string) => (state: LearnProgressState) =>
  state.completed.includes(slug)

export const selectCompleted = (state: LearnProgressState) => state.completed
