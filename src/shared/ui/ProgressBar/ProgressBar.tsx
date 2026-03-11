import { useEffect, useState } from 'react'
import type React from 'react'

interface ProgressBarProps {
  loading: boolean
}

export function ProgressBar({ loading }: ProgressBarProps) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (loading) {
      const reset = setTimeout(() => setWidth(0), 0)
      const fill = setTimeout(() => setWidth(80), 50)
      return () => {
        clearTimeout(reset)
        clearTimeout(fill)
      }
    }
    const complete = setTimeout(() => setWidth(100), 0)
    const hide = setTimeout(() => setWidth(0), 400)
    return () => {
      clearTimeout(complete)
      clearTimeout(hide)
    }
  }, [loading])

  if (!loading && width === 0) return null

  return (
    <div className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-transparent">
      <div
        className={`h-full bg-indigo-600 transition-all ease-out ${loading ? 'progress-fill-loading' : 'progress-fill-done'}`}
        style={{ '--progress-w': `${width}%` } as React.CSSProperties}
      />
    </div>
  )
}
