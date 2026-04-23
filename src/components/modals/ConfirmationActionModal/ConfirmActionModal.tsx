import { Box, Text } from "@mantine/core";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./ConfirmActionModal.module.scss";

type ConfirmActionModalProps = {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
};

export default function ConfirmActionModal({
  opened,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: ConfirmActionModalProps) {
  return (
    <BaseModal
      opened={opened}
      onClose={onClose}
      title={title}
      size="sm"
      primaryActionLabel={confirmLabel}
      onPrimaryAction={onConfirm}
      secondaryActionLabel={cancelLabel}
      onSecondaryAction={onClose}
    >
      <Box className={styles.content}>
        <Text className={styles.message}>{message}</Text>
      </Box>
    </BaseModal>
  );
}
