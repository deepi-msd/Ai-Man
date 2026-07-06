import React from 'react'
import { Link } from 'react-router-dom'
import { FiTrash2, FiEye, FiMapPin, FiCalendar, FiUser } from 'react-icons/fi'
import StatusBadge from './StatusBadge'
import ScoreBadge from './ScoreBadge'

export default function ClaimCard({ claim, onDelete }) {
  return (
    <div className="card p-5 flex flex-col gap-3 hover:shadow-card transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 leading-snug">
          {claim.title}
        </h3>
        <ScoreBadge score={claim.knowledgeScore} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
          {claim.category}
        </span>
        <StatusBadge status={claim.status} />
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
        {claim.description}
      </p>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
        {claim.contributorName && (
          <span className="flex items-center gap-1"><FiUser size={12} /> {claim.contributorName}</span>
        )}
        {claim.date && (
          <span className="flex items-center gap-1"><FiCalendar size={12} /> {claim.date}</span>
        )}
        {claim.location && (
          <span className="flex items-center gap-1"><FiMapPin size={12} /> {claim.location}</span>
        )}
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-600 dark:text-slate-300">Suggested AI Use:</span> {claim.suggestedAIUse}
      </div>

      <div className="flex items-center gap-2 pt-2 mt-auto border-t border-slate-100 dark:border-slate-700">
        <Link to={`/claim/${claim.id}`} className="btn-outline flex-1 !py-2 text-xs">
          <FiEye size={14} /> View Details
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(claim)}
            aria-label="Delete claim"
            className="btn-outline !py-2 !px-3 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <FiTrash2 size={14} />
          </button>
        )}
      </div>
    </div>
  )
}
