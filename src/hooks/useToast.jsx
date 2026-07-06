import React, { createContext, useCallback, useContext, useState } from 'react'
import { FiCheckCircle, FiXCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi'

const ToastContext = createContext(null)

const ICONS = {
  success: <FiCheckCircle className="text-secondary-500" size={18} />,
  error: <FiXCircle className="text-red-500" size={18} />,
  info: <FiInfo className="text-primary-500" size={18} />,
  warning: <FiAlertTriangle className="text-amber-500" size={18} />,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback((message, type = 'info', duration = 3200) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, message, type }])
    window.setTimeout(() => removeToast(id), duration)
  }, [removeToast])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-xs w-full">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="card animate-slideIn flex items-start gap-2.5 px-4 py-3 text-sm font-medium"
          >
            {ICONS[t.type] || ICONS.info}
            <span className="text-slate-700 dark:text-slate-200">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}
