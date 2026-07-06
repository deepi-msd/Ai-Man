import React from 'react'

function getScoreStyle(score) {
  if (score >= 80) return 'bg-secondary-50 text-secondary-700 dark:bg-secondary-500/10 dark:text-secondary-400'
  if (score >= 60) return 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400'
  return 'bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400'
}

export default function ScoreBadge({ score }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${getScoreStyle(score)}`}>
      {score}
      <span className="font-normal opacity-70">/100</span>
    </span>
  )
}
