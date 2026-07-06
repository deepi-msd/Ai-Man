import React, { useState } from 'react'
import { FiSave } from 'react-icons/fi'
import { SUGGESTED_USE } from '../utils/scoring'

const DECISIONS = ['Approved', 'Rejected', 'Needs More Evidence']
const AI_USES = Object.values(SUGGESTED_USE).concat('Not Useful')

export default function ReviewerForm({ claim, onSave }) {
  const [reviewerScore, setReviewerScore] = useState(claim.reviewerScore ?? '')
  const [feedback, setFeedback] = useState(claim.reviewerFeedback ?? '')
  const [decision, setDecision] = useState(claim.status || 'Needs More Evidence')
  const [aiUse, setAiUse] = useState(claim.suggestedAIUse || AI_USES[0])

  function handleSubmit(e) {
    e.preventDefault()
    onSave({
      reviewerScore: reviewerScore === '' ? null : Number(reviewerScore),
      reviewerFeedback: feedback,
      status: decision,
      suggestedAIUse: aiUse,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
      <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">Reviewer Section</h3>

      <div>
        <label className="label" htmlFor="reviewerScore">Reviewer Score (0-100)</label>
        <input
          id="reviewerScore"
          type="number"
          min={0}
          max={100}
          className="input"
          value={reviewerScore}
          onChange={(e) => setReviewerScore(e.target.value)}
          placeholder="e.g. 85"
        />
      </div>

      <div>
        <label className="label" htmlFor="feedback">Feedback</label>
        <textarea
          id="feedback"
          rows={3}
          className="input resize-none"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Notes for the contributor..."
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label" htmlFor="decision">Decision</label>
          <select id="decision" className="input" value={decision} onChange={(e) => setDecision(e.target.value)}>
            {DECISIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="aiUse">Suggested AI Usage</label>
          <select id="aiUse" className="input" value={aiUse} onChange={(e) => setAiUse(e.target.value)}>
            {AI_USES.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn-secondary self-start">
        <FiSave size={16} /> Save Review
      </button>
    </form>
  )
}
