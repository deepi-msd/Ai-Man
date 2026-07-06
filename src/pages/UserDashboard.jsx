import React, { useEffect, useMemo, useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import ClaimCard from '../components/ClaimCard'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import { getClaims, deleteClaim } from '../utils/storage'
import { useToast } from '../hooks/useToast'

export default function UserDashboard() {
  const [claims, setClaims] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [pendingDelete, setPendingDelete] = useState(null)
  const { showToast } = useToast()

  useEffect(() => {
    setClaims(getClaims())
  }, [])

  const filtered = useMemo(() => {
    if (!claims) return []
    let list = [...claims]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter((c) => c.title.toLowerCase().includes(q))
    }
    if (category !== 'All') {
      list = list.filter((c) => c.category === category)
    }
    if (status !== 'All') {
      list = list.filter((c) => c.status === status)
    }

    list.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
      if (sortBy === 'score-high') return b.knowledgeScore - a.knowledgeScore
      if (sortBy === 'score-low') return a.knowledgeScore - b.knowledgeScore
      return 0
    })

    return list
  }, [claims, search, category, status, sortBy])

  function confirmDelete() {
    if (!pendingDelete) return
    const updated = deleteClaim(pendingDelete.id)
    setClaims(updated)
    showToast('Claim deleted.', 'info')
    setPendingDelete(null)
  }

  if (claims === null) {
    return <LoadingSpinner label="Loading your claims..." />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-8">
      <Sidebar
        title="My Dashboard"
        stats={[
          { label: 'Total Claims', value: claims.length },
          { label: 'Avg. Score', value: claims.length ? Math.round(claims.reduce((a, c) => a + c.knowledgeScore, 0) / claims.length) : 0 },
        ]}
      />

      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">My Claims</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Everything you have submitted so far.
            </p>
          </div>
          <Link to="/submit" className="btn-primary shrink-0">
            <FiPlus size={16} /> New Submission
          </Link>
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
            title={claims.length === 0 ? 'No submissions yet' : 'No claims match your filters'}
            description={
              claims.length === 0
                ? 'Submit your first piece of knowledge to see it appear here.'
                : 'Try adjusting your search or filters.'
            }
            actionLabel={claims.length === 0 ? 'Submit Knowledge' : undefined}
            actionTo={claims.length === 0 ? '/submit' : undefined}
          />
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((claim) => (
              <ClaimCard key={claim.id} claim={claim} onDelete={setPendingDelete} />
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={!!pendingDelete}
        onClose={() => setPendingDelete(null)}
        title="Delete this claim?"
        footer={(
          <>
            <button className="btn-outline" onClick={() => setPendingDelete(null)}>Cancel</button>
            <button className="btn-danger" onClick={confirmDelete}>Delete</button>
          </>
        )}
      >
        This will permanently remove "{pendingDelete?.title}" from your submissions. This action cannot be undone.
      </Modal>
    </div>
  )
}
