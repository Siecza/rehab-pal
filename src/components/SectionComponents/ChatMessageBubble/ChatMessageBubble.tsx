import { Box, Image, Text } from "@mantine/core";
import { IconUser } from "@tabler/icons-react";
import styles from "./ChatMessageBubble.module.scss";

type ChatMessageBubbleProps = {
  sender: "assistant" | "user";
  text: string;
  time?: string;
  assistantAvatar?: string;
  isTyping?: boolean;
};

export default function ChatMessageBubble({
  sender,
  text,
  time,
  assistantAvatar,
  isTyping = false,
}: ChatMessageBubbleProps) {
  const isUser = sender === "user";

  return (
    <Box
      className={`${styles.row} ${
        isUser ? styles.userRow : styles.assistantRow
      }`}
    >
      {!isUser && (
        <Box className={styles.avatar}>
          {assistantAvatar ? (
            <Image
              src={assistantAvatar}
              alt="Assistant"
              className={styles.avatarImage}
            />
          ) : (
            <IconUser size={16} className={styles.avatarIcon} />
          )}
        </Box>
      )}

      <Box className={styles.messageBlock}>
        <Box
          className={`${styles.messageGroup} ${
            isUser ? styles.userMessageGroup : styles.assistantMessageGroup
          }`}
        >
          {!isUser && time && !isTyping && (
            <Text className={styles.time}>{time}</Text>
          )}

          <Box
            className={`${styles.bubble} ${
              isUser ? styles.userBubble : styles.assistantBubble
            } ${isTyping ? styles.typingBubble : ""}`}
          >
            {isTyping ? (
              <Box className={styles.typingContent}>
                <Box className={styles.typingDots}>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </Box>
                <Text className={styles.typingLabel}>Typing...</Text>
              </Box>
            ) : (
              <Text className={styles.messageText}>{text}</Text>
            )}
          </Box>

          {isUser && time && !isTyping && (
            <Text className={styles.time}>{time}</Text>
          )}
        </Box>
      </Box>

      {isUser && (
        <Box className={styles.avatar}>
          <IconUser size={16} className={styles.avatarIcon} />
        </Box>
      )}
    </Box>
  );
}
