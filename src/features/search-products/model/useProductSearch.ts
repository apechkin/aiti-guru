import { useEffect, useRef, useState } from 'react'

export function useProductSearch(onReset?: () => void) {
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const onResetRef = useRef(onReset)
  onResetRef.current = onReset

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput)
      onResetRef.current?.()
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput])

  return { searchInput, setSearchInput, search }
}
