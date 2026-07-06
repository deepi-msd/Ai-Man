import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FiArrowLeft, FiMapPin, FiCalendar, FiUser, FiLink, FiFile } from 'react-icons/fi'
import StatusBadge from '../components/StatusBadge'
import ScoreBadge from '../components/ScoreBadge'
import ReviewerForm from '../components/ReviewerForm'
import LoadingSpinner from '../components/LoadingSpinner'
import EmptyState from '../components/EmptyState'
import { getClaimById, updateClaim } from '../utils/storage'
import { useToast } from '../hooks/useToast'

export default function ClaimDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [claim, setClaim] = useState(undefined)
  const { showToast } = useToast()

  useEffect(() => {
    setClaim(getClaimById(id))
  }, [id])

  function handleSaveReview(patch) {
    updateClaim(id, patch)
    setClaim(getClaimById(id))
    showToast('Review saved.', 'success')
  }

  if (claim === undefined) {
    return <LoadingSpinner label="Loading claim..." />
  }

  if (claim === null) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Claim not found"
          description="This submission may have been deleted or the link is incorrect."
          actionLabel="Back to Dashboard"
          actionTo="/dashboard"
        />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 mb-6"
      >
        <FiArrowLeft size={15} /> Back
      </button>

      <div className="card p-6 sm:p-8 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              {claim.category}
            </span>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-3">
              {claim.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <ScoreBadge score={claim.knowledgeScore} />
            <StatusBadge status={claim.status} />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400 mb-6 pb-6 border-b border-slate-100 dark:border-slate-700">
          {claim.contributorName && (
            <span className="flex items-center gap-1.5"><FiUser size={14} /> {claim.contributorName}</span>
          )}
          {claim.date && (
            <span className="flex items-center gap-1.5"><FiCalendar size={14} /> {claim.date}</span>
          )}
          {claim.location && (
            <span className="flex items-center gap-1.5"><FiMapPin size={14} /> {claim.location}</span>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Description</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{claim.description}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Why Useful</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{claim.whyUseful}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Evidence Link</h3>
            {claim.evidenceLink ? (
              <a
                href={claim.evidenceLink}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-primary-600 hover:underline flex items-center gap-1.5 break-all"
              >
                <FiLink size={14} className="shrink-0" /> {claim.evidenceLink}
              </a>
            ) : (
              <p className="text-sm text-slate-400 italic">Not provided</p>
            )}
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Uploaded File</h3>
            {claim.fileName ? (
              <p className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <FiFile size={14} /> {claim.fileName}
              </p>
            ) : (
              <p className="text-sm text-slate-400 italic">No file uploaded</p>
            )}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Suggested AI Use</h3>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{claim.suggestedAIUse}</p>
        </div>

        {(claim.reviewerScore !== null && claim.reviewerScore !== undefined) || claim.reviewerFeedback ? (
          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Existing Reviewer Notes</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {claim.reviewerScore !== null && claim.reviewerScore !== undefined && (
                <span className="font-medium">Score: {claim.reviewerScore}/100. </span>
              )}
              {claim.reviewerFeedback}
            </p>
          </div>
        ) : null}
      </div>

      <ReviewerForm claim={claim} onSave={handleSaveReview} />
    </div>
  )
}
