// Rule-based Knowledge Value Score engine.
// This intentionally avoids any ML/AI call - it is a transparent, auditable
// scoring formula so contributors and reviewers can see exactly why a
// submission received the score it did.

export const CATEGORIES = [
  'Field Observation',
  'Local Knowledge',
  'AI Correction',
  'Expert Knowledge',
  'Creative Idea',
  'Infrastructure Issue',
  'Environment / Climate Observation',
  'Other',
]

export const STATUS = {
  NEEDS_REVIEW: 'Needs Review',
  SUBMITTED: 'Submitted',
  NEEDS_MORE_EVIDENCE: 'Needs More Evidence',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
}

export const SUGGESTED_USE = {
  KNOWLEDGE_BASE: 'Knowledge Base',
  CORRECTION_FEEDBACK: 'Correction Feedback',
  MODEL_TRAINING: 'Model Training',
  AI_EVALUATION: 'AI Evaluation',
  GENERAL_KNOWLEDGE: 'General Knowledge',
}

/**
 * Calculate the Knowledge Value Score (0-100) for a submitted claim.
 * Base score of 40, with points added for completeness signals.
 */
export function calculateKnowledgeScore(claim) {
  let score = 40

  if (claim.description && claim.description.trim().length > 100) {
    score += 15
  }
  if (claim.evidenceLink && claim.evidenceLink.trim().length > 0) {
    score += 15
  }
  if (claim.location && claim.location.trim().length > 0) {
    score += 5
  }
  if (claim.date && claim.date.trim().length > 0) {
    score += 5
  }
  if (claim.consent === true) {
    score += 10
  }
  if (claim.contributorName && claim.contributorName.trim().length > 0) {
    score += 5
  }

  return Math.min(score, 100)
}

/** Determine the review status bucket based on the score. */
export function getStatusFromScore(score) {
  if (score >= 80) return STATUS.NEEDS_REVIEW
  if (score >= 60) return STATUS.SUBMITTED
  return STATUS.NEEDS_MORE_EVIDENCE
}

/** Suggest how the AI system could make use of this category of knowledge. */
export function getSuggestedAIUse(category) {
  switch (category) {
    case 'Field Observation':
    case 'Infrastructure Issue':
      return SUGGESTED_USE.KNOWLEDGE_BASE
    case 'AI Correction':
      return SUGGESTED_USE.CORRECTION_FEEDBACK
    case 'Expert Knowledge':
      return SUGGESTED_USE.MODEL_TRAINING
    case 'Creative Idea':
      return SUGGESTED_USE.AI_EVALUATION
    case 'Local Knowledge':
      return SUGGESTED_USE.KNOWLEDGE_BASE
    case 'Environment / Climate Observation':
      return SUGGESTED_USE.MODEL_TRAINING
    default:
      return SUGGESTED_USE.GENERAL_KNOWLEDGE
  }
}

/** Run the full scoring pipeline and return the derived fields for a claim. */
export function evaluateClaim(claim) {
  const knowledgeScore = calculateKnowledgeScore(claim)
  const status = getStatusFromScore(knowledgeScore)
  const suggestedAIUse = getSuggestedAIUse(claim.category)
  return { knowledgeScore, status, suggestedAIUse }
}
