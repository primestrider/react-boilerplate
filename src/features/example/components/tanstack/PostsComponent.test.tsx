import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { i18n } from "@/plugins/language"

import type { JsonPlaceholderPost } from "../../models/api.model"
import * as api from "../../services/api"
import PostsComponent from "./PostsComponent"

vi.mock("../../services/api", () => ({
  fetchPosts: vi.fn(),
  fetchPostById: vi.fn(),
  fetchCommentsByPostId: vi.fn(),
  createPost: vi.fn(),
}))

const POSTS: JsonPlaceholderPost[] = [
  { id: 1, userId: 1, title: "First", body: "" },
  { id: 2, userId: 1, title: "Second", body: "" },
]

/**
 * Render PostsComponent with a fresh query client.
 *
 * @returns The query client, to inspect the cache.
 */
function renderPosts() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={queryClient}>
      <PostsComponent />
    </QueryClientProvider>,
  )
  return queryClient
}

describe("PostsComponent", () => {
  beforeAll(async () => {
    await i18n.changeLanguage("en")
  })

  beforeEach(() => {
    vi.mocked(api.fetchPostById).mockResolvedValue({ id: 1, userId: 1, title: "", body: "" })
    vi.mocked(api.fetchCommentsByPostId).mockResolvedValue([])
    // JSONPlaceholder answers every create with id 101.
    vi.mocked(api.createPost).mockImplementation((payload) =>
      Promise.resolve({ ...payload, id: 101 }),
    )
  })

  it("gives each created post a unique id in the cached list", async () => {
    vi.mocked(api.fetchPosts).mockResolvedValue(POSTS)
    const user = userEvent.setup()
    const queryClient = renderPosts()
    await screen.findByText("First")

    await user.click(screen.getByRole("button", { name: "Create Sample Post" }))
    await screen.findByText("Last created post (fake):")
    await user.click(screen.getByRole("button", { name: "Create Sample Post" }))

    await vi.waitFor(() => {
      const ids = queryClient
        .getQueryData<JsonPlaceholderPost[]>(["jsonplaceholder", "posts", "list"])
        ?.map((post) => post.id)
      expect(ids).toEqual([4, 3, 1, 2])
    })
    // Each post row renders its id as "#<id>"; unique ids mean four distinct rows.
    expect(screen.getAllByText(/^#\d+$/).map((cell) => cell.textContent)).toEqual([
      "#4",
      "#3",
      "#1",
      "#2",
    ])
  })

  it("does not seed the list cache when a post is created before the list loads", async () => {
    vi.mocked(api.fetchPosts).mockReturnValue(new Promise(() => {}))
    const user = userEvent.setup()
    const queryClient = renderPosts()

    await user.click(screen.getByRole("button", { name: "Create Sample Post" }))
    await screen.findByText("Last created post (fake):")

    expect(queryClient.getQueryData(["jsonplaceholder", "posts", "list"])).toBeUndefined()
  })
})
