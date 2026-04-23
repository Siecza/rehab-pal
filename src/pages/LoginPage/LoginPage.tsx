import {
  Box,
  Paper,
  PasswordInput,
  Stack,
  Text,
  Title,
  Image,
} from '@mantine/core'
import { useState } from 'react'
import styles from './LoginPage.module.scss'
import PageTransition from '../../components/baseComponents/PageTransition/PageTransition'
import { useAuth } from '../../shared/hooks/Auth/useAuth'
import BaseButton from '../../components/baseComponents/BaseButton/BaseButton'
import BaseInputField from '../../components/baseComponents/BaseInputField/BaseInputField'
import { showAppNotification } from '../../shared/functions/AppNotifications/functions'
import { validateLoginForm, type LoginFormErrors } from './helpers/functions'
import logo from '../../Assets/RehabSmall.png'

export default function LoginPage() {
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleLogin = async () => {
    const nextErrors = validateLoginForm({ email, password })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)

      showAppNotification({
        title: 'Check your details',
        message: 'Please correct the highlighted fields.',
        color: 'red',
      })

      return
    }

    try {
      setIsSubmitting(true)
      setErrors({})

      await login({
        email: email.trim(),
        password,
      })
    } catch (err) {
      console.error('Login failed:', err)

      setErrors({
        email: 'Invalid email or password.',
        password: 'Invalid email or password.',
      })

      showAppNotification({
        title: 'Login failed',
        message: 'Invalid email or password.',
        color: 'red',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleKeyDown = async (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'Enter' && !isSubmitting) {
      await handleLogin()
    }
  }

  return (
    <PageTransition routeKey="login">
      <Box className={styles.page}>
        <Box className={styles.backgroundGlow} />

        <Paper className={styles.card} shadow="sm" radius="xl" withBorder>
          <Box className={styles.brandHeader}>
            <Box className={styles.logoWrap}>
              <Image src={logo} alt="Rehab Pal logo" className={styles.logo} />
            </Box>

            <Stack gap={4} className={styles.brandText}>
              <Text className={styles.kicker}>Hello!</Text>
              <Title order={1} className={styles.title}>
                Sign in to Rehab Pal
              </Title>
            </Stack>
          </Box>

          <Box className={styles.formPanel}>
            <Stack gap="md">
              <BaseInputField
                label="Email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.currentTarget.value)

                  if (errors.email) {
                    setErrors((current) => ({ ...current, email: undefined }))
                  }
                }}
                onKeyDown={handleKeyDown}
                autoComplete="email"
                disabled={isSubmitting}
                error={errors.email}
              />

              <PasswordInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.currentTarget.value)

                  if (errors.password) {
                    setErrors((current) => ({
                      ...current,
                      password: undefined,
                    }))
                  }
                }}
                onKeyDown={handleKeyDown}
                autoComplete="current-password"
                disabled={isSubmitting}
                error={errors.password}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                  innerInput: styles.innerInput,
                  error: styles.inputError,
                }}
              />

              <BaseButton
                loading={isSubmitting}
                onClick={handleLogin}
                className={styles.signInButton}
              >
                Sign in
              </BaseButton>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </PageTransition>
  )
}