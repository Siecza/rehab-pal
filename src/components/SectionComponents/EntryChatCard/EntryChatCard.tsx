import { Box } from '@mantine/core'
import { useEffect, useRef } from 'react'
import ChatMessageBubble from '../ChatMessageBubble/ChatMessageBubble'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import RehabSmall from '../../../Assets/RehabSmall.png'
import styles from './EntryChatCard.module.scss'
import ChatInputBar from '../ChatInputBar/ChatInputBar'

type ChatMessage = {
  id: string
  sender: 'assistant' | 'user'
  text: string
  time: string
}

type EntryChatCardProps = {
  title: string
  messages: ChatMessage[]
  onSendMessage: (value: string) => void
  isInputDisabled?: boolean
  isAiTyping?: boolean
  reduceMotion?: boolean
}

export default function EntryChatCard({
  title,
  messages,
  onSendMessage,
  isInputDisabled = false,
  isAiTyping = false,
  reduceMotion = false,
}: EntryChatCardProps) {
  const messagesRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTo({
        top: messagesRef.current.scrollHeight,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }
  }, [messages, isAiTyping, reduceMotion])

  return (
    <SectionCard
      title={title}
      className={styles.card}
      wrapperClassName={styles.cardWrapper}
      contentClassName={styles.cardContent}
    >
      <Box className={styles.wrapper}>
        <Box ref={messagesRef} className={styles.messagesArea}>
          <Box className={styles.messages}>
            {messages.map((message) => (
              <ChatMessageBubble
                key={message.id}
                sender={message.sender}
                text={message.text}
                time={message.time}
                assistantAvatar={RehabSmall}
              />
            ))}

            {isAiTyping && (
              <ChatMessageBubble
                sender="assistant"
                text=""
                assistantAvatar={RehabSmall}
                isTyping
              />
            )}
          </Box>
        </Box>

        <Box className={styles.inputBar}>
          <ChatInputBar onSend={onSendMessage} disabled={isInputDisabled} />
        </Box>
      </Box>
    </SectionCard>
  )
}