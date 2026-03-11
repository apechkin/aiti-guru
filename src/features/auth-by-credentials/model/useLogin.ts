import { useState } from 'react'
import { saveToken } from '@/shared/lib/auth'
import { API_BASE_URL } from '@/shared/config'

export function useLogin(onSuccess: () => void) {
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState<string | undefined>()

  async function login(username: string, password: string, rememberMe: boolean) {
    setApiError(undefined)
    setIsLoading(true)
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, expiresInMins: 30 }),
      })
      const data = await response.json()
      if (!response.ok) {
        setApiError(data.message ?? 'Ошибка авторизации')
        return
      }
      saveToken(data.accessToken, rememberMe)
      onSuccess()
    } catch {
      setApiError('Не удалось подключиться к серверу')
    } finally {
      setIsLoading(false)
    }
  }

  return { login, isLoading, apiError }
}
