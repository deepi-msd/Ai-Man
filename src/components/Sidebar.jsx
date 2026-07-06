import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiGrid, FiUpload, FiUser, FiShield } from 'react-icons/fi'

const ITEMS = [
  { to: '/dashboard', label: 'My Claims', icon: FiUser },
  { to: '/reviewer', label: 'Reviewer Panel', icon: FiShield },
  { to: '/submit', label: 'New Submission', icon: FiUpload },
]

export default function Sidebar({ title = 'Navigate', stats }) {
  return (
    <aside className="hidden lg:flex flex-col gap-4 w-60 shrink-0">
      <div className="card p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3 flex items-center gap-1.5">
          <FiGrid size={14} /> {title}
        </p>
        <nav className="flex flex-col gap-1">
          {ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                }`
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {stats && (
        <div className="card p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">Quick Stats</p>
          <div className="flex flex-col gap-2.5 text-sm">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">{s.label}</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
