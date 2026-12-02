/** A panel that lives in its own JavaScript chunk, loaded only when first shown. */
export default function LazyStatsPanel() {
  return (
    <div className="space-y-2 rounded-lg border border-neutral-700 p-4 text-sm">
      <dl className="grid grid-cols-2 gap-2">
        <dt className="text-neutral-400">Orders today</dt>
        <dd className="text-right tabular-nums">128</dd>
        <dt className="text-neutral-400">Revenue</dt>
        <dd className="text-right tabular-nums">$4,210</dd>
      </dl>
      <p className="text-xs text-neutral-500">
        Sample numbers. This component was downloaded only when you asked for it; the second time it
        appears instantly because the chunk is cached.
      </p>
    </div>
  )
}
