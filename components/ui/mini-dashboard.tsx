'use client'

import type { MiniDashboard } from "@/lib/types"

interface MiniDashboardProps {
  data?: MiniDashboard
}

const statusColors = {
  complete: 'bg-emerald-500/90',
  current: 'bg-amber-400/90',
  upcoming: 'bg-slate-500/50'
}

export function MiniDashboard({ data }: MiniDashboardProps) {
  if (!data) return null

  return (
    <div className="space-y-3">
      {data.metrics && data.metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-3 text-white">
          {data.metrics.map(metric => (
            <div key={metric.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">{metric.label}</p>
              <p className="mt-1 text-xl font-semibold">{metric.value}</p>
              {metric.delta && (
                <p className="text-xs text-emerald-300">{metric.delta}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {data.timeline && data.timeline.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Timeline</p>
          <ul className="mt-2 space-y-2 text-sm">
            {data.timeline.map(point => (
              <li key={point.id} className="flex items-center gap-3">
                <span className={`h-2 w-2 rounded-full ${statusColors[point.status] ?? 'bg-white/40'}`} aria-hidden="true" />
                <div>
                  <p className="font-medium">{point.label}</p>
                  <p className="text-xs text-white/60">{point.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.actions && data.actions.length > 0 && (
        <div className="flex flex-wrap gap-2 text-sm">
          {data.actions.map(action => (
            <a
              key={action.id}
              href={action.href}
              className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-white/80 hover:border-white hover:text-white"
            >
              {action.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

