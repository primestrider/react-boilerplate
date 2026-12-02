import axiosInstance from "@/plugins/axios"

import type { JsonPlaceholderComment, JsonPlaceholderPost } from "../models/api.model"

/**
 * JSONPlaceholder is a third-party API, so it is called with an absolute URL.
 * The interceptor sends the auth cookie and CSRF header only to our own API (`VITE_API_BASE_URL`).
 */
const JSONPLACEHOLDER_URL = "https://jsonplaceholder.typicode.com"

/* =========================================================
 * POSTS API
 * ======================================================= */

/**
 * Fetch all posts.
 *
 * Endpoint:
 * GET /posts
 *
 * @returns {Promise<JsonPlaceholderPost[]>} Array of post objects
 */
export const fetchPosts = async (): Promise<JsonPlaceholderPost[]> => {
  const { data } = await axiosInstance.get<JsonPlaceholderPost[]>(`${JSONPLACEHOLDER_URL}/posts`)
  return data
}

/**
 * Fetch a single post by ID.
 *
 * Endpoint:
 * GET /posts/{id}
 *
 * @param {number} id - Unique identifier of the post
 * @returns {Promise<JsonPlaceholderPost>} Post detail object
 */
export const fetchPostById = async (id: number): Promise<JsonPlaceholderPost> => {
  const { data } = await axiosInstance.get<JsonPlaceholderPost>(
    `${JSONPLACEHOLDER_URL}/posts/${id}`,
  )
  return data
}

/**
 * Create a new post (simulated, not persisted in JSONPlaceholder).
 *
 * Endpoint:
 * POST /posts
 *
 * @param {Omit<JsonPlaceholderPost, "id">} payload - Post payload without ID
 * @returns {Promise<JsonPlaceholderPost>} Created post response
 */
export const createPost = async (
  payload: Omit<JsonPlaceholderPost, "id">,
): Promise<JsonPlaceholderPost> => {
  const { data } = await axiosInstance.post<JsonPlaceholderPost>(
    `${JSONPLACEHOLDER_URL}/posts`,
    payload,
  )
  return data
}

/* =========================================================
 * COMMENTS API
 * ======================================================= */

/**
 * Fetch all comments by post ID.
 *
 * Endpoint:
 * GET /posts/{postId}/comments
 *
 * @param {number} postId - ID of the related post
 * @returns {Promise<JsonPlaceholderComment[]>} List of comments
 */
export const fetchCommentsByPostId = async (postId: number): Promise<JsonPlaceholderComment[]> => {
  const { data } = await axiosInstance.get<JsonPlaceholderComment[]>(
    `${JSONPLACEHOLDER_URL}/posts/${postId}/comments`,
  )
  return data
}
