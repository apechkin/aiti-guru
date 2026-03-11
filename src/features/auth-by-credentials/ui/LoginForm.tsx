import { useState } from 'react'
import { User, Lock, Eye, EyeOff, X, Loader2 } from 'lucide-react'
import { FormField } from '@/shared/ui/FormField'
import { FieldError } from '@/shared/ui/FieldError'
import { Checkbox } from '@/shared/ui/Checkbox'
import { useLogin } from '../model/useLogin'

interface FormErrors {
  login?: string
  password?: string
}

interface LoginFormProps {
  onSuccess: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const { login: submitLogin, isLoading, apiError } = useLogin(onSuccess)

  function handleChange(field: keyof FormErrors, setter: (val: string) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value)
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const newErrors: FormErrors = {}
    if (!login.trim()) newErrors.login = 'Введите логин'
    if (!password.trim()) newErrors.password = 'Введите пароль'
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    await submitLogin(login, password, rememberMe)
  }

  return (
    <div className="shadow-card rounded-card w-full max-w-[515px] bg-linear-to-b from-[rgba(0,0,0,0.04)] to-transparent p-px">
      <div className="from-form-bg-start to-page-bg rounded-card-inner min-h-0 bg-linear-to-b px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-10 lg:p-12">
        <div className="relative flex flex-col items-center justify-start gap-8 overflow-hidden">
          {/* Logo */}
          <div className="flex h-13 w-13 flex-col items-center justify-center rounded-full bg-white">
            <img src="/logo.svg" alt="AitiGuru" className="h-8.5 w-auto" />
          </div>

          {/* Header */}
          <div className="flex flex-col gap-3 text-center">
            <h1 className="text-2xl font-semibold md:text-3xl lg:text-[40px]">Добро пожаловать!</h1>
            <p className="text-text-muted text-lg font-medium">Пожалуйста, авторизируйтесь</p>
          </div>

          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-y-4">
            {/* Login field */}
            <FormField
              id="login"
              label="Логин"
              value={login}
              onChange={handleChange('login', setLogin)}
              error={errors.login}
              leftIcon={<User size={24} />}
              rightSlot={
                login && (
                  <button
                    title="Очистить"
                    type="button"
                    onClick={() => setLogin('')}
                    className="input-icon-right"
                  >
                    <X size={24} />
                  </button>
                )
              }
            />

            {/* Password field */}
            <FormField
              id="password"
              label="Пароль"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={handleChange('password', setPassword)}
              error={errors.password}
              leftIcon={<Lock size={24} />}
              rightSlot={
                <button
                  type="button"
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                  onClick={() => setShowPassword((v) => !v)}
                  className="input-icon-right"
                >
                  {showPassword ? <Eye size={24} aria-hidden="true" /> : <EyeOff size={24} aria-hidden="true" />}
                </button>
              }
            />

            {/* Remember me */}
            <Checkbox
              id="remember-me"
              checked={rememberMe}
              onChange={setRememberMe}
              label="Запомнить данные"
            />

            {/* API error */}
            <FieldError msg={apiError} />

            {/* Submit button */}
            <button type="submit" disabled={isLoading} className="btn btn-primary">
              {isLoading && <Loader2 size={16} className="animate-spin" />}
              Войти
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="form-divider-line" />
              <span className="font-inter text-text-muted text-base leading-6 font-medium">или</span>
              <div className="form-divider-line" />
            </div>
          </form>

          {/* Register link */}
          <p className="text-text-muted text-center text-lg leading-7">
            Нет аккаунта?{' '}
            <a href="#" className="text-primary hover:text-primary-hover font-semibold underline">
              Создать
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
