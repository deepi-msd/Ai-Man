import React from 'react'
import { CATEGORIES } from '../utils/scoring'

const STATUSES = ['Needs Review', 'Submitted', 'Needs More Evidence', 'Approved', 'Rejected']

export default function FilterPanel({
  category,
  onCategoryChange,
  status,
  onStatusChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="input w-auto text-sm py-2"
      >
        <option value="All">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="input w-auto text-sm py-2"
      >
        <option value="All">All Statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="input w-auto text-sm py-2"
      >
        <option value="newest">Sort: Newest First</option>
        <option value="oldest">Sort: Oldest First</option>
        <option value="score-high">Sort: Highest Score</option>
        <option value="score-low">Sort: Lowest Score</option>
      </select>
    </div>
  )
}
