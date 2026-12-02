import {
  mutationOptions,
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { type FormEvent, useState } from "react"

/** A task stored on the fake server. */
type Task = { id: number; title: string; done: boolean }

/** The fake server's database. Module scope, so it survives re-renders like a real server. */
const serverTasks: Task[] = [
  { id: 1, title: "Reply to the supplier", done: false },
  { id: 2, title: "Prepare the weekly report", done: true },
]

/** Settings the user can flip to see failure handling. */
const serverSettings = { failNextRequest: false }

/**
 * Simulate network latency and an optional failure.
 *
 * @param milliseconds - Delay before answering.
 */
async function respond(milliseconds: number) {
  await new Promise((resolve) => setTimeout(resolve, milliseconds))
  if (serverSettings.failNextRequest) {
    serverSettings.failNextRequest = false
    throw new Error("Server error 500: please try again")
  }
}

/** Fake API, shaped like `src/features/example/services/api.ts`. */
const taskApi = {
  /** GET /tasks */
  list: async (): Promise<Task[]> => {
    await respond(700)
    return serverTasks.map((task) => ({ ...task }))
  },
  /** POST /tasks */
  create: async (title: string): Promise<Task> => {
    await respond(700)
    const task = { id: Date.now(), title, done: false }
    serverTasks.push(task)
    return { ...task }
  },
  /** PATCH /tasks/:id */
  toggle: async (id: number): Promise<Task> => {
    await respond(700)
    const task = serverTasks.find((item) => item.id === id)
    if (!task) throw new Error("Task not found")
    task.done = !task.done
    return { ...task }
  },
}

/** Query and mutation factories, the pattern this project uses. */
const taskQueries = {
  all: () => ["learn-demo", "tasks"] as const,
  list: () => queryOptions({ queryKey: [...taskQueries.all(), "list"], queryFn: taskApi.list }),
}
const taskMutations = {
  create: () => mutationOptions({ mutationFn: taskApi.create }),
  toggle: () => mutationOptions({ mutationFn: taskApi.toggle }),
}

/**
 * A task list built with TanStack Query: `useQuery` to read, `useMutation` to write,
 * invalidation after creating, and an optimistic toggle with rollback on error.
 */
export default function QueryMutationDemo() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState("")
  const [failNext, setFailNext] = useState(false)
  const tasksQuery = useQuery(taskQueries.list())

  const createTask = useMutation({
    ...taskMutations.create(),
    // Simple strategy: after success, refetch every task query.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskQueries.all() }),
  })

  const toggleTask = useMutation({
    ...taskMutations.toggle(),
    // Optimistic strategy: update the cache now, roll back if the server fails.
    onMutate: async (id) => {
      const listKey = taskQueries.list().queryKey
      await queryClient.cancelQueries({ queryKey: listKey })
      const previous = queryClient.getQueryData(listKey)
      queryClient.setQueryData(listKey, (tasks = []) =>
        tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
      )
      return { previous }
    },
    onError: (_error, _id, context) => {
      queryClient.setQueryData(taskQueries.list().queryKey, context?.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskQueries.all() }),
  })

  /** Arm the fake server to fail the next request. */
  const armFailure = (value: boolean) => {
    serverSettings.failNextRequest = value
    setFailNext(value)
  }

  /** Create a task from the input. */
  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    createTask.mutate(trimmed, { onSuccess: () => setTitle("") })
    armFailure(false)
  }

  const mutationError = createTask.error ?? toggleTask.error

  return (
    <div className="space-y-4">
      <form onSubmit={handleCreate} className="flex flex-wrap items-end gap-2">
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm text-neutral-400">
          New task
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-neutral-100 focus-visible:border-sky-500 focus-visible:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={createTask.isPending}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-60"
        >
          {createTask.isPending ? "Saving..." : "Add task"}
        </button>
      </form>

      <label className="flex items-center gap-2 text-sm text-neutral-300">
        <input
          type="checkbox"
          checked={failNext}
          onChange={(event) => armFailure(event.target.checked)}
          className="size-4 accent-rose-500"
        />
        Make the next request fail
      </label>

      <div aria-live="polite" className="space-y-2 text-sm">
        {tasksQuery.isPending && <p className="text-neutral-400">Loading tasks...</p>}
        {tasksQuery.isError && <p className="text-rose-400">{tasksQuery.error.message}</p>}
        {tasksQuery.data && (
          <ul className="divide-y divide-neutral-800 rounded-lg border border-neutral-700">
            {tasksQuery.data.map((task) => (
              <li key={task.id} className="flex items-center gap-2 px-3 py-2">
                <input
                  type="checkbox"
                  id={`task-${task.id}`}
                  checked={task.done}
                  onChange={() => {
                    toggleTask.mutate(task.id)
                    setFailNext(false)
                  }}
                  className="size-4 accent-sky-500"
                />
                <label
                  htmlFor={`task-${task.id}`}
                  className={task.done ? "text-neutral-500 line-through" : ""}
                >
                  {task.title}
                </label>
              </li>
            ))}
          </ul>
        )}
        {tasksQuery.isFetching && !tasksQuery.isPending && (
          <p className="text-xs text-neutral-500">Syncing with the server...</p>
        )}
        {mutationError && <p className="text-rose-400">{mutationError.message}. Rolled back.</p>}
      </div>
    </div>
  )
}
