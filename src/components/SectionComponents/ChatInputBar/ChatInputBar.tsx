import { Box } from "@mantine/core";
import { useState } from "react";
import styles from "./ChatInputBar.module.scss";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";

type ChatInputBarProps = {
  onSend: (value: string) => void;
  disabled?: boolean;
};

export default function ChatInputBar({
  onSend,
  disabled = false,
}: ChatInputBarProps) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue("");
  };

  return (
    <Box className={styles.wrapper}>
      <BaseInputField
        placeholder={
          disabled ? "Past conversations are read-only" : "Type a message..."
        }
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            handleSend();
          }
        }}
        className={styles.input}
        disabled={disabled}
      />

      <BaseButton
        radius="md"
        onClick={handleSend}
        className={styles.sendButton}
        disabled={disabled}
      >
        Send
      </BaseButton>
    </Box>
  );
}
