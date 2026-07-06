import React from 'react'
import { Link } from 'react-router-dom'
import { FiInbox } from 'react-icons/fi'

export default function EmptyState({
  title = 'Nothing here yet',
  description = 'There is no data to show right now.',
  actionLabel,
  actionTo,
}) {
  return (
    <div className="card flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 mb-4">
        <FiInbox size={24} />
      </div>
      <h3 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-sm">{description}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary mt-5">
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
