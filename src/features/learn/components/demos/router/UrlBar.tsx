import { useLocation, useNavigate, useNavigation } from "react-router"

/** A fake browser address bar with back/forward buttons for in-memory demo routers. */
export default function UrlBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const navigation = useNavigation()

  const buttonClass =
    "rounded px-2 py-0.5 text-neutral-300 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-sky-400"

  return (
    <div className="mb-4 flex items-center gap-2 rounded-lg bg-neutral-950 px-3 py-2 text-xs">
      <button type="button" onClick={() => void navigate(-1)} className={buttonClass}>
        Back
      </button>
      <button type="button" onClick={() => void navigate(1)} className={buttonClass}>
        Forward
      </button>
      <code className="min-w-0 flex-1 truncate text-sky-300" aria-label="Current URL">
        shop.example{location.pathname}
        {location.search}
      </code>
      {navigation.state !== "idle" && <span className="text-amber-300">{navigation.state}...</span>}
    </div>
  )
}
