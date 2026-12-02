/**
 * Represents a post resource from JSONPlaceholder.
 *
 * @see https://jsonplaceholder.typicode.com/posts
 */
export type JsonPlaceholderPost = {
  userId: number
  id: number
  title: string
  body: string
}

/**
 * Represents a comment resource from JSONPlaceholder.
 *
 * @see https://jsonplaceholder.typicode.com/comments
 */
export type JsonPlaceholderComment = {
  postId: number
  id: number
  name: string
  email: string
  body: string
}
