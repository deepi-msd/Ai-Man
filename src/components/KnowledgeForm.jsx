import React, { useState } from 'react'
import { FiUploadCloud, FiCheckCircle } from 'react-icons/fi'
import { CATEGORIES } from '../utils/scoring'

const EMPTY_FORM = {
  title: '',
  category: '',
  description: '',
  whyUseful: '',
  evidenceLink: '',
  fileName: '',
  location: '',
  date: '',
  contributorName: '',
  consent: false,
}

export default function KnowledgeForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (!form.title.trim()) next.title = 'Title is required.'
    if (!form.category) next.category = 'Please choose a category.'
    if (!form.description.trim()) next.description = 'Description is required.'
    if (form.description.trim().length < 20) next.description = 'Please add a bit more detail (20+ characters).'
    if (!form.whyUseful.trim()) next.whyUseful = 'Please explain why this is useful.'
    if (!form.consent) next.consent = 'Consent is required before submitting.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(form)
    setForm(EMPTY_FORM)
  }

  function handleFile(e) {
    const file = e.target.files?.[0]
    update('fileName', file ? file.name : '')
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 flex flex-col gap-5" noValidate>
      <div>
        <label className="label" htmlFor="title">Title</label>
        <input
          id="title"
          className="input"
          placeholder="e.g. Flooded underpass after rain near my street"
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
        />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="category">Category</label>
          <select
            id="category"
            className="input"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
        </div>

        <div>
          <label className="label" htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            className="input"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={4}
          className="input resize-none"
          placeholder="Describe what you observed or learned in as much detail as possible..."
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
        />
        <p className="text-xs text-slate-400 mt-1">{form.description.trim().length} characters (100+ improves your score)</p>
        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
      </div>

      <div>
        <label className="label" htmlFor="whyUseful">Why is this useful?</label>
        <textarea
          id="whyUseful"
          rows={3}
          className="input resize-none"
          placeholder="Explain how this could help correct, teach, or improve an AI system..."
          value={form.whyUseful}
          onChange={(e) => update('whyUseful', e.target.value)}
        />
        {errors.whyUseful && <p className="text-xs text-red-500 mt-1">{errors.whyUseful}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="evidenceLink">Evidence Link (optional)</label>
          <input
            id="evidenceLink"
            className="input"
            placeholder="https://..."
            value={form.evidenceLink}
            onChange={(e) => update('evidenceLink', e.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="file">Optional File Upload</label>
          <label
            htmlFor="file"
            className="input flex items-center gap-2 cursor-pointer text-slate-400"
          >
            <FiUploadCloud size={16} />
            {form.fileName || 'Choose a file...'}
          </label>
          <input id="file" type="file" className="hidden" onChange={handleFile} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="label" htmlFor="location">Location</label>
          <input
            id="location"
            className="input"
            placeholder="City, area, or coordinates"
            value={form.location}
            onChange={(e) => update('location', e.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="contributorName">Contributor Name</label>
          <input
            id="contributorName"
            className="input"
            placeholder="Your name (or leave blank to stay anonymous)"
            value={form.contributorName}
            onChange={(e) => update('contributorName', e.target.value)}
          />
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          className="mt-0.5 w-4 h-4 rounded border-slate-300 text-primary-500 focus:ring-primary-500"
          checked={form.consent}
          onChange={(e) => update('consent', e.target.checked)}
        />
        <span>
          I consent to this submission being reviewed and, if approved, used to improve AI systems.
        </span>
      </label>
      {errors.consent && <p className="text-xs text-red-500 -mt-3">{errors.consent}</p>}

      <button type="submit" className="btn-primary w-full sm:w-auto self-start" disabled={submitting}>
        <FiCheckCircle size={16} />
        {submitting ? 'Submitting...' : 'Submit Knowledge'}
      </button>
    </form>
  )
}
