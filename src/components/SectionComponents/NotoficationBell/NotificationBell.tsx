import { Box, Indicator, Portal, UnstyledButton } from '@mantine/core'
import { IconBell } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './NotificationBell.module.scss'
import NotificationsDropdown from '../NotificationDropdown/NotificationDropdown'
import type {
  ApiNotification,
  DropdownPosition,
} from '../../../shared/types/notifications'
import { useNotifications } from '../../../shared/hooks/Notifications/useNotifications'

export default function NotificationBell() {
  const [opened, setOpened] = useState(false)
  const [dropdownPosition, setDropdownPosition] =
    useState<DropdownPosition>(null)

  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const navigate = useNavigate()

  const {
    notifications,
    unreadCount,
    markNotificationAsRead,
    clearNotifications,
  } = useNotifications()

  const hasUnread = unreadCount > 0

  useEffect(() => {
    if (!opened) {
      return
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null

      const clickedButton =
        !!buttonRef.current && !!target && buttonRef.current.contains(target)

      const clickedDropdown =
        !!dropdownRef.current && !!target && dropdownRef.current.contains(target)

      if (clickedButton || clickedDropdown) {
        return
      }

      setOpened(false)
    }

    document.addEventListener('mousedown', handlePointerDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [opened])

  const openDropdown = () => {
    if (!buttonRef.current) {
      return
    }

    const rect = buttonRef.current.getBoundingClientRect()
    const width = 380
    const left = Math.max(12, rect.right - width)

    setDropdownPosition({
      top: rect.bottom + 14,
      left,
      width,
    })

    setOpened(true)
  }

  const handleClick = () => {
    if (opened) {
      setOpened(false)
      return
    }

    openDropdown()
  }

  const handleNotificationClick = async (notification: ApiNotification) => {
    if (!notification.isRead) {
      await markNotificationAsRead(notification.id)
    }

    navigate(notification.link)
    setOpened(false)
  }

  const handleClearAll = async () => {
    await clearNotifications()
    setOpened(false)
  }

  return (
    <Box className={styles.wrapper}>
      <UnstyledButton
        ref={buttonRef}
        className={`${styles.iconButton} ${
          hasUnread ? styles.iconButtonUnread : ''
        } ${opened ? styles.iconButtonOpened : ''}`}
        onClick={handleClick}
        aria-label="Open notifications"
      >
        <Indicator
          inline
          size={18}
          offset={6}
          label={unreadCount > 9 ? '9+' : unreadCount}
          disabled={!hasUnread}
        >
          <IconBell size={20} stroke={1.9} className={styles.bellIcon} />
        </Indicator>
      </UnstyledButton>

      {opened && dropdownPosition && (
        <Portal>
          <Box
            ref={dropdownRef}
            className={styles.portalDropdown}
            style={{
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
            }}
          >
            <NotificationsDropdown
              notifications={notifications}
              onNotificationClick={handleNotificationClick}
              onClearAll={handleClearAll}
            />
          </Box>
        </Portal>
      )}
    </Box>
  )
}