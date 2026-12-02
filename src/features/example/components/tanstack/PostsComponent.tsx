import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"

import { postMutations, postQueries } from "../../services/queries"

/**
 * Example post ID used to demonstrate detail and comments fetching.
 */
const EXAMPLE_POST_ID = 1

export default function PostsComponent() {
  const { t } = useTranslation()

  /** Status line for a query: loading, error, or the given text once loaded. */
  const statusText = (isLoading: boolean, isError: boolean, loadedText: string) =>
    isLoading
      ? t("features.example.tanstack.loading")
      : isError
        ? t("features.example.tanstack.error")
        : loadedText

  /**
   * TanStack Query client instance.
   * Used for cache updates and manual invalidations.
   */
  const queryClient = useQueryClient()

  /**
   * Posts list query.
   *
   * @see https://jsonplaceholder.typicode.com/posts
   */
  const posts = useQuery(postQueries.list())

  /**
   * Single post detail query.
   *
   * @see https://jsonplaceholder.typicode.com/posts/{id}
   */
  const postDetail = useQuery(postQueries.detail(EXAMPLE_POST_ID))

  /**
   * Comments for a specific post query (shares cache with CommentsComponent).
   *
   * @see https://jsonplaceholder.typicode.com/posts/{id}/comments
   */
  const comments = useQuery(postQueries.comments(EXAMPLE_POST_ID))

  /**
   * Mutation to create a new post.
   *
   * JSONPlaceholder does not persist the created resource, so on success
   * the new post is prepended to the cached posts list. It also answers every create
   * with `id: 101`, so the post gets the next free id to keep list keys unique.
   * If the list has not loaded yet, the cache is left alone: seeding it with one post
   * would show a one-item list until the data goes stale.
   */
  const createPost = useMutation({
    ...postMutations.create(),
    onSuccess: (newPost) => {
      queryClient.setQueryData(postQueries.list().queryKey, (old) => {
        if (!old) return old

        const nextId = Math.max(0, ...old.map((post) => post.id)) + 1
        return [{ ...newPost, id: nextId }, ...old]
      })
    },
  })

  const handleCreatePost = () => {
    createPost.mutate({
      userId: 1,
      title: t("features.example.tanstack.sample_post.title"),
      body: t("features.example.tanstack.sample_post.body"),
    })
  }

  return (
    <div className="space-y-4">
      {/* POSTS + CREATE POST */}
      <div className="space-y-3 rounded-xl border border-neutral-700 bg-neutral-800 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{t("features.example.tanstack.posts_title")}</h3>

          <button
            type="button"
            className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500 disabled:opacity-60"
            disabled={createPost.isPending}
            onClick={handleCreatePost}
          >
            {createPost.isPending
              ? t("features.example.tanstack.creating")
              : t("features.example.tanstack.create_post")}
          </button>
        </div>

        <p className="text-xs text-neutral-400">
          {t("features.example.tanstack.status")}{" "}
          {statusText(
            posts.isLoading,
            posts.isError,
            t("features.example.tanstack.loaded_posts", { count: posts.data?.length ?? 0 }),
          )}
        </p>

        {posts.data && !posts.isError && (
          <ul className="max-h-40 space-y-1 overflow-auto text-sm">
            {posts.data.map((post) => (
              <li key={post.id} className="truncate">
                <span className="text-xs text-neutral-500">#{post.id}</span>
                <span className="ml-2 font-medium">{post.title}</span>
              </li>
            ))}
          </ul>
        )}

        {createPost.isSuccess && (
          <div className="mt-2 rounded-md border border-emerald-600 bg-emerald-900/40 p-2 text-xs">
            <p className="font-semibold">{t("features.example.tanstack.last_created")}</p>
            <p className="mt-1">
              <span className="font-medium">{createPost.data.title}</span> — {createPost.data.body}
            </p>
          </div>
        )}
      </div>

      {/* DETAIL + COMMENTS */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* SINGLE POST */}
        <div className="space-y-2 rounded-xl border border-neutral-700 bg-neutral-800 p-4">
          <h3 className="font-semibold">
            {t("features.example.tanstack.single_post_title", { id: EXAMPLE_POST_ID })}
          </h3>
          <p className="text-xs text-neutral-400">
            {t("features.example.tanstack.status")}{" "}
            {statusText(
              postDetail.isLoading,
              postDetail.isError,
              t("features.example.tanstack.success"),
            )}
          </p>

          {postDetail.data && !postDetail.isError && (
            <div className="space-y-1 text-sm">
              <p className="font-semibold">{postDetail.data.title}</p>
              <p className="text-neutral-300">{postDetail.data.body}</p>
            </div>
          )}
        </div>

        {/* COMMENTS */}
        <div className="space-y-2 rounded-xl border border-neutral-700 bg-neutral-800 p-4">
          <h3 className="font-semibold">
            {t("features.example.tanstack.comments_title", { id: EXAMPLE_POST_ID })}
          </h3>
          <p className="text-xs text-neutral-400">
            {t("features.example.tanstack.status")}{" "}
            {statusText(
              comments.isLoading,
              comments.isError,
              t("features.example.tanstack.loaded_comments", { count: comments.data?.length ?? 0 }),
            )}
          </p>

          {comments.data && !comments.isError && (
            <ul className="max-h-32 space-y-1 overflow-auto text-xs">
              {comments.data.map((comment) => (
                <li key={comment.id}>
                  <span className="font-semibold">{comment.email}</span>:{" "}
                  <span className="text-neutral-300">{comment.body}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
