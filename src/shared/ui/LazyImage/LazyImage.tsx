import { useEffect, useRef, useState } from 'react'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
}

export function LazyImage({ src, alt, className, wrapperClassName }: LazyImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  // Пустой массив зависимостей намеренен: observer создаётся один раз после mount.
  // Смена src при shouldLoad=true работает автоматически — React обновит src на <img>.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`overflow-hidden ${wrapperClassName ?? ''}`}>
      {shouldLoad
        ? <img src={src} alt={alt} className={className} />
        : <div className="h-full w-full rounded-lg border border-input-border bg-image-placeholder" />
      }
    </div>
  )
}
