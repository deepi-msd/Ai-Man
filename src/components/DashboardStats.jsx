import React from 'react'
import { FiLayers, FiCheckCircle, FiClock, FiXCircle, FiAlertTriangle } from 'react-icons/fi'

const CARD_META = [
  { key: 'total', label: 'Total Claims', icon: FiLayers, color: 'text-primary-500 bg-primary-50 dark:bg-primary-500/10' },
  { key: 'approved', label: 'Verified', icon: FiCheckCircle, color: 'text-secondary-500 bg-secondary-50 dark:bg-secondary-500/10' },
  { key: 'pending', label: 'Pending Review', icon: FiClock, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
  { key: 'rejected', label: 'Rejected', icon: FiXCircle, color: 'text-red-500 bg-red-50 dark:bg-red-500/10' },
  { key: 'needsEvidence', label: 'Needs More Evidence', icon: FiAlertTriangle, color: 'text-orange-500 bg-orange-50 dark:bg-orange-500/10' },
]

export default function DashboardStats({ stats }) {
  const total = stats.total || 1

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {CARD_META.map((meta) => (
          <div key={meta.key} className="card p-4 flex flex-col gap-2">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${meta.color}`}>
              <meta.icon size={16} />
            </div>
            <p className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100">
              {stats[meta.key] ?? 0}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{meta.label}</p>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Review Progress Breakdown</p>
        <div className="flex flex-col gap-3">
          {CARD_META.slice(1).map((meta) => {
            const value = stats[meta.key] ?? 0
            const pct = Math.round((value / total) * 100)
            return (
              <div key={meta.key}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">{meta.label}</span>
                  <span className="text-slate-500 dark:text-slate-400">{value} ({pct}%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${meta.color.split(' ')[0].replace('text-', 'bg-')}`}
                    style={{ width: `${pct}%`, transition: 'width 0.4s ease' }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
