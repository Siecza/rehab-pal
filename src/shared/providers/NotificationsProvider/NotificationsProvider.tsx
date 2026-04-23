import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { showAppNotification } from '../../functions/AppNotifications/functions'
import { NotificationsContext } from '../../hooks/Notifications/NotificationsContext'
import {
  clearCurrentUserNotifications,
  getCurrentUserNotifications,
  getCurrentUserUnreadNotificationCount,
  markNotificationAsRead as markNotificationAsReadApi,
} from '../../api/notifications'
import type { ApiNotification } from '../../types/notifications'
import { useAuth } from '../../hooks/Auth/useAuth'
import { socket } from '../../utils/socket'

type Props = {
  children: ReactNode
}

const getNotificationColor = (type: ApiNotification['type']) => {
  switch (type) {
    case 'ai_reminder':
      return 'blue'
    case 'appointment_reminder':
      return 'yellow'
    case 'summary_generated':
    case 'client_summary_generated':
      return 'green'
    case 'appointment_cancelled':
      return 'red'
    case 'appointment_created':
    case 'appointment_updated':
      return 'cyan'
    case 'settings_updated':
      return 'grape'
    case 'system':
    default:
      return 'blue'
  }
}

export const NotificationsProvider = ({ children }: Props) => {
  const { user, isAuthenticated, status } = useAuth()

  const [notificationsState, setNotificationsState] = useState<
    ApiNotification[]
  >([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const refreshNotifications = useCallback(async () => {
    try {
      setError('')

      const [notificationsData, unreadCountData] = await Promise.all([
        getCurrentUserNotifications(),
        getCurrentUserUnreadNotificationCount(),
      ])

      setNotificationsState(notificationsData)
      setUnreadCount(unreadCountData)
    } catch (loadError) {
      console.error('Failed to load notifications:', loadError)
      setNotificationsState([])
      setUnreadCount(0)
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Failed to load notifications'
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  const markNotificationAsRead = useCallback(async (notificationId: string) => {
    try {
      const updatedNotification = await markNotificationAsReadApi(
        notificationId
      )

      setNotificationsState((current) =>
        current.map((notification) =>
          notification.id === notificationId
            ? updatedNotification
            : notification
        )
      )

      setUnreadCount((current) => Math.max(0, current - 1))
    } catch (markError) {
      console.error('Failed to mark notification as read:', markError)
    }
  }, [])

  const clearNotifications = useCallback(async () => {
    try {
      const clearedNotifications = await clearCurrentUserNotifications()
      setNotificationsState(clearedNotifications)
      setUnreadCount(0)
    } catch (clearError) {
      console.error('Failed to clear notifications:', clearError)
    }
  }, [])

  useEffect(() => {
    if (status === 'loading') {
      return
    }

    if (!isAuthenticated) {
      setNotificationsState([])
      setUnreadCount(0)
      setError('')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    void refreshNotifications()
  }, [isAuthenticated, status, refreshNotifications])

  useEffect(() => {
    if (!isAuthenticated) {
      return
    }

    const handleWindowFocus = () => {
      void refreshNotifications()
    }

    window.addEventListener('focus', handleWindowFocus)

    return () => {
      window.removeEventListener('focus', handleWindowFocus)
    }
  }, [isAuthenticated, refreshNotifications])

  useEffect(() => {
    if (!isAuthenticated || !user?.id) {
      socket.disconnect()
      return
    }

    socket.connect()

    const handleConnect = () => {
      socket.emit('notifications:register', user.id)
    }

    const handleNewNotification = (notification: ApiNotification) => {
      let wasAdded = false

      setNotificationsState((current) => {
        const alreadyExists = current.some(
          (existingNotification) => existingNotification.id === notification.id
        )

        if (alreadyExists) {
          return current
        }

        wasAdded = true
        return [notification, ...current]
      })

      if (!wasAdded) {
        return
      }

      setUnreadCount((current) => current + 1)
      
      showAppNotification({
        title: notification.title,
        message: notification.message,
        color: getNotificationColor(notification.type),
        withBorder: true,
        autoClose: 4000,
      })
    }

    socket.on('connect', handleConnect)
    socket.on('notifications:new', handleNewNotification)

    if (socket.connected) {
      handleConnect()
    }

    return () => {
      socket.off('connect', handleConnect)
      socket.off('notifications:new', handleNewNotification)
      socket.disconnect()
    }
  }, [isAuthenticated, user?.id])

  return (
    <NotificationsContext.Provider
      value={{
        notifications: notificationsState,
        unreadCount,
        isLoading,
        error,
        refreshNotifications,
        markNotificationAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}