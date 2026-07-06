import React from 'react'
import { Link } from 'react-router-dom'
import { FiCompass } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center flex flex-col items-center">
      <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6">
        <FiCompass size={28} />
      </div>
      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">404</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-2">
        This page does not exist, or the knowledge you're looking for hasn't been submitted yet.
      </p>
      <Link to="/" className="btn-primary mt-6">Back to Home</Link>
    </div>
  )
}
