import { useEffect, useState } from 'react'

interface ProgressBarProps {
  loading: boolean
}

export default function ProgressBar({ loading }: ProgressBarProps) {
  const [width, setWidth] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (loading) {
      setVisible(true)
      setWidth(0)
      const timer = setTimeout(() => setWidth(80), 50)
      return () => clearTimeout(timer)
    } else {
      setWidth(100)
      const timer = setTimeout(() => {
        setVisible(false)
        setWidth(0)
      }, 400)
      return () => clearTimeout(timer)
    }
  }, [loading])

  if (!visible) return null

  return (
    <div className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-transparent">
      <div
        className="h-full bg-indigo-600 transition-all ease-out"
        style={{
          width: `${width}%`,
          transitionDuration: loading ? '2000ms' : '300ms',
        }}
      />
    </div>
  )
}
