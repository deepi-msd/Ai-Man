import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiEye, FiTool, FiAward, FiAlertOctagon, FiMapPin, FiFeather,
  FiArrowRight, FiUploadCloud, FiShield,
} from 'react-icons/fi'

const FEATURES = [
  {
    icon: FiEye,
    title: 'Field Observations',
    description: 'Real-world sightings and situational reports from people who are actually there.',
  },
  {
    icon: FiTool,
    title: 'AI Corrections',
    description: 'Point out where an AI system got something wrong, with evidence to back it up.',
  },
  {
    icon: FiAward,
    title: 'Expert Knowledge',
    description: 'Domain expertise that rarely makes it into training data but shapes real decisions.',
  },
  {
    icon: FiAlertOctagon,
    title: 'Infrastructure Issues',
    description: 'Civic and infrastructure problems that public systems have not yet documented.',
  },
  {
    icon: FiMapPin,
    title: 'Local Knowledge',
    description: 'Community wisdom, customs, and heuristics passed down outside of any textbook.',
  },
  {
    icon: FiFeather,
    title: 'Creative Ideas',
    description: 'Novel approaches and concepts that could inspire better AI-assisted design.',
  },
]

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 text-xs font-semibold mb-6">
            <FiShield size={12} /> Human-verified knowledge, for better AI
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
            AIMan Knowledge Commons
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-medium">
            Collect, Validate and Improve Human Knowledge for AI.
          </p>
          <p className="mt-4 text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
            AI models don't know everything. They miss local context, recent events, and the kind
            of hands-on expertise that only comes from being on the ground. This platform lets
            real people contribute what they know, have it reviewed by human validators, and turn
            it into knowledge AI systems can actually trust and use.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/submit" className="btn-primary">
              <FiUploadCloud size={16} /> Submit Knowledge
            </Link>
            <Link to="/reviewer" className="btn-outline">
              <FiShield size={16} /> Reviewer Dashboard
              <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            What kind of knowledge counts?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5">
            Every category below feeds a different part of the review and scoring pipeline.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="card p-6 flex flex-col gap-3 hover:shadow-card hover:-translate-y-0.5 transition-all">
              <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                <f.icon size={20} />
              </div>
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="card p-8 sm:p-10 bg-gradient-to-br from-primary-500 to-primary-700 border-none text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold">Have something worth sharing?</h3>
            <p className="text-primary-50 mt-1.5 max-w-md">
              It takes a few minutes to submit, and every contribution is scored and reviewed transparently.
            </p>
          </div>
          <Link to="/submit" className="btn bg-white text-primary-700 hover:bg-primary-50 shrink-0">
            Get Started <FiArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
