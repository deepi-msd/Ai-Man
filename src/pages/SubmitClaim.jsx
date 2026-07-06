import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import KnowledgeForm from '../components/KnowledgeForm'
import { addClaim, generateId } from '../utils/storage'
import { evaluateClaim } from '../utils/scoring'
import { useToast } from '../hooks/useToast'

export default function SubmitClaim() {
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const { showToast } = useToast()

  function handleSubmit(form) {
    setSubmitting(true)
    try {
      const evaluated = evaluateClaim(form)
      const claim = {
        id: generateId(),
        ...form,
        ...evaluated,
        reviewerScore: null,
        reviewerFeedback: '',
        createdAt: new Date().toISOString(),
      }
      addClaim(claim)
      showToast(`Submitted! Knowledge score: ${evaluated.knowledgeScore}/100`, 'success')
      navigate(`/claim/${claim.id}`)
    } catch (err) {
      console.error(err)
      showToast('Something went wrong while submitting. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Submit Knowledge</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Share something you know. We'll calculate a Knowledge Value Score instantly and route it
          for human review.
        </p>
      </div>
      <KnowledgeForm onSubmit={handleSubmit} submitting={submitting} />
    </div>
  )
}
