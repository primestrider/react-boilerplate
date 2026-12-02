import { mutationOptions, queryOptions } from "@tanstack/react-query"

import type { JsonPlaceholderPost } from "../models/api.model"
import { createPost, fetchCommentsByPostId, fetchPostById, fetchPosts } from "./api"

/**
 * Query factory for JSONPlaceholder posts: one place for every key + fetcher pair.
 *
 * Keys go from generic to specific, so one call can invalidate a whole group:
 * - `queryClient.invalidateQueries({ queryKey: postQueries.all() })` -> every post query
 * - `queryClient.invalidateQueries({ queryKey: postQueries.detail(1).queryKey })` -> one post
 *
 * `queryOptions()` tags each key with its data type, so
 * `queryClient.getQueryData(postQueries.list().queryKey)` is inferred as `JsonPlaceholderPost[] | undefined`.
 *
 * @see https://tanstack.com/query/latest/docs/framework/react/guides/query-options
 */
export const postQueries = {
  all: () => ["jsonplaceholder", "posts"] as const,

  list: () =>
    queryOptions({
      queryKey: [...postQueries.all(), "list"],
      queryFn: fetchPosts,
    }),

  detail: (id: number) =>
    queryOptions({
      queryKey: [...postQueries.all(), "detail", id],
      queryFn: () => fetchPostById(id),
    }),

  comments: (postId: number) =>
    queryOptions({
      queryKey: [...postQueries.all(), "detail", postId, "comments"],
      queryFn: () => fetchCommentsByPostId(postId),
    }),
}

/**
 * Mutation options for creating a post.
 * Cache updates stay in the component (`onSuccess`) because they need `useQueryClient()`.
 */
export const postMutations = {
  create: () =>
    mutationOptions({
      mutationKey: [...postQueries.all(), "create"],
      mutationFn: (payload: Omit<JsonPlaceholderPost, "id">) => createPost(payload),
    }),
}
