import { useNavigate } from 'react-router-dom'
import { LoginForm } from '@/features/auth-by-credentials'

export default function LoginPage() {
  const navigate = useNavigate()
  return (
    <div className="font-inter bg-page-bg flex min-h-screen items-center justify-center px-4">
      <LoginForm onSuccess={() => navigate('/')} />
    </div>
  )
}
