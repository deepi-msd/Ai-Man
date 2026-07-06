import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiEye, FiCheck, FiX, FiAlertTriangle } from 'react-icons/fi'
import Sidebar from '../components/Sidebar'
import StatusBadge from '../components/StatusBadge'
import ScoreBadge from '../components/ScoreBadge'
import DashboardStats from '../components/DashboardStats'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import { getClaims, updateClaim } from '../utils/storage'
import { useToast } from '../hooks/useToast'

export default function ReviewerDashboard() {
  const [claims, setClaims] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const { showToast } = useToast()

  useEffect(() => {
    setClaims(getClaims())
  }, [])

  const stats = useMemo(() => {
    if (!claims) return { total: 0, approved: 0, pending: 0, rejected: 0, needsEvidence: 0 }
    return {
      total: claims.length,
      approved: claims.filter((c) => c.status === 'Approved').length,
      pending: claims.filter((c) => c.status === 'Needs Review' || c.status === 'Submitted').length,
      rejected: claims.filter((c) => c.status === 'Rejected').length,
      needsEvidence: claims.filter((c) => c.status === 'Needs More Evidence').length,
    }
  }, [claims])

  const filtered = useMemo(() => {
    if (!claims) return []
    let list = [...claims]
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter((c) => c.title.toLowerCase().includes(q))
    }
    if (category !== 'All') list = list.filter((c) => c.category === category)
    if (status !== 'All') list = list.filter((c) => c.status === status)

    list.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
      if (sortBy === 'score-high') return b.knowledgeScore - a.knowledgeScore
      if (sortBy === 'score-low') return a.knowledgeScore - b.knowledgeScore
      return 0
    })
    return list
  }, [claims, search, category, status, sortBy])

  function decide(claim, newStatus) {
    const updated = updateClaim(claim.id, { status: newStatus })
    setClaims(updated)
    showToast(`"${claim.title.slice(0, 40)}${claim.title.length > 40 ? '...' : ''}" marked as ${newStatus}.`, 'success')
  }

  if (claims === null) {
    return <LoadingSpinner label="Loading reviewer queue..." />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-8">
      <Sidebar title="Reviewer Panel" />

      <div className="flex-1 min-w-0">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Reviewer Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Review, score, and validate incoming knowledge submissions.
          </p>
        </div>

        <div className="mb-8">
          <DashboardStats stats={stats} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <SearchBar value={search} onChange={setSearch} />
          <FilterPanel
            category={category}
            onCategoryChange={setCategory}
            status={status}
            onStatusChange={setStatus}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No claims in the queue"
            description="Once contributors submit knowledge, it will show up here for review."
          />
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-700 text-left text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-5 py-3 font-semibold">Title</th>
                    <th className="px-5 py-3 font-semibold">Category</th>
                    <th className="px-5 py-3 font-semibold">Score</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((claim) => (
                    <tr key={claim.id} className="border-b last:border-0 border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/60 dark:hover:bg-slate-700/20">
                      <td className="px-5 py-3.5 font-medium text-slate-700 dark:text-slate-200 max-w-xs truncate">
                        {claim.title}
                      </td>
                      <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">{claim.category}</td>
                      <td className="px-5 py-3.5"><ScoreBadge score={claim.knowledgeScore} /></td>
                      <td className="px-5 py-3.5"><StatusBadge status={claim.status} /></td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/claim/${claim.id}`}
                            title="View"
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
                          >
                            <FiEye size={15} />
                          </Link>
                          <button
                            title="Approve"
                            onClick={() => decide(claim, 'Approved')}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-secondary-600 hover:bg-secondary-50 dark:hover:bg-secondary-500/10"
                          >
                            <FiCheck size={15} />
                          </button>
                          <button
                            title="Reject"
                            onClick={() => decide(claim, 'Rejected')}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                          >
                            <FiX size={15} />
                          </button>
                          <button
                            title="Needs More Evidence"
                            onClick={() => decide(claim, 'Needs More Evidence')}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-500/10"
                          >
                            <FiAlertTriangle size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
