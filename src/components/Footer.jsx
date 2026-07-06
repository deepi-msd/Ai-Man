import React from 'react'
import { Link } from 'react-router-dom'
import { FiGithub, FiFeather } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
          <FiFeather className="text-primary-500" />
          <span>AIMan Knowledge Commons &copy; {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <Link to="/" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition">Home</Link>
          <Link to="/submit" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition">Submit</Link>
          <Link to="/reviewer" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition">Reviewer</Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-primary-600 transition"
          >
            <FiGithub /> GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
