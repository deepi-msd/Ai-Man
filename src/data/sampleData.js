import { evaluateClaim } from '../utils/scoring'

// A handful of realistic seed claims so the dashboards are never empty on
// first run. These are only written to Local Storage if no data exists yet.
const rawSamples = [
  {
    title: 'Flooded underpass on Anna Salai after heavy rain',
    category: 'Infrastructure Issue',
    description:
      'The underpass near Anna Salai gets waterlogged within 20 minutes of moderate rainfall, making it impassable for two-wheelers. This has been observed consistently over the last three monsoons and is not reflected in any public traffic advisory.',
    whyUseful:
      'Helps AI-based traffic and civic assistants warn commuters proactively during rainfall instead of relying only on official reports.',
    evidenceLink: 'https://maps.example.com/anna-salai-underpass',
    location: 'Chennai, Tamil Nadu',
    date: '2026-06-14',
    contributorName: 'Ramesh Kumar',
    consent: true,
    fileName: 'underpass_photo.jpg',
  },
  {
    title: 'AI model incorrectly labels tamarind leaves as neem',
    category: 'AI Correction',
    description:
      'A publicly available plant identification model consistently misclassifies young tamarind leaves as neem leaves due to similar leaflet shape. Verified this across 12 separate photos taken in different lighting conditions with a local botanist.',
    whyUseful:
      'Direct correction data like this can be used as fine-tuning feedback to reduce a known misclassification pattern in vision models.',
    evidenceLink: 'https://example.com/botanist-verification',
    location: 'Vandalur, Chennai',
    date: '2026-05-02',
    contributorName: 'Deepika S',
    consent: true,
    fileName: 'tamarind_vs_neem.zip',
  },
  {
    title: 'Traditional method for testing soil moisture before sowing',
    category: 'Local Knowledge',
    description:
      'Farmers in this region roll a handful of soil into a ball; if it holds shape without crumbling but does not stick to the palm, it is considered ready for sowing groundnut. This heuristic has been passed down for generations and correlates closely with lab moisture readings.',
    whyUseful:
      'Encodes decades of practical agricultural know-how that is rarely documented and could improve AI farming assistants for smallholder farmers.',
    evidenceLink: '',
    location: 'Tiruvannamalai District',
    date: '2026-04-18',
    contributorName: 'Anonymous Farmer',
    consent: true,
    fileName: '',
  },
  {
    title: 'A gentler onboarding metaphor for financial literacy apps',
    category: 'Creative Idea',
    description:
      'Instead of framing savings goals as a countdown/deadline (which increases anxiety), frame them as a growing plant that the user waters weekly. Early informal testing with 6 first-time savers suggested lower drop-off.',
    whyUseful:
      'Offers an alternative UX pattern AI-assisted product design tools could suggest for financial wellness applications.',
    evidenceLink: '',
    location: '',
    date: '2026-03-30',
    contributorName: '',
    consent: false,
    fileName: '',
  },
]

export function getSeedClaims() {
  return rawSamples.map((sample, index) => {
    const evaluated = evaluateClaim(sample)
    return {
      id: `seed_claim_${index + 1}`,
      ...sample,
      ...evaluated,
      reviewerScore: null,
      reviewerFeedback: '',
      createdAt: new Date(sample.date || Date.now()).toISOString(),
    }
  })
}
