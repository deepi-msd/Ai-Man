import React from 'react'

export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
      <div className="w-9 h-9 rounded-full border-[3px] border-slate-200 dark:border-slate-700 border-t-primary-500 animate-spin" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
