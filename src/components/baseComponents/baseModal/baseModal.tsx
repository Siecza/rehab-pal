import { Box, Group, Modal } from "@mantine/core";
import type { ReactNode } from "react";
import BaseButton from "../BaseButton/BaseButton";
import styles from "./baseModal.module.scss";

type BaseModalProps = {
  opened: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: string;
  hideFooter?: boolean;
  footerMode?: "actions" | "close-only";
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
};

export default function BaseModal({
  opened,
  onClose,
  title,
  children,
  size = "md",
  hideFooter = false,
  footerMode = "actions",
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
}: BaseModalProps) {
  const showFooter = !hideFooter;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={title}
      size={size}
      centered
      classNames={{
        content: styles.content,
        header: styles.header,
        title: styles.title,
        close: styles.close,
        body: styles.body,
      }}
    >
      <Box className={styles.inner}>
        <Box className={styles.contentArea}>{children}</Box>

        {showFooter && (
          <Group justify="flex-end" className={styles.footer}>
            {footerMode === "close-only" ? (
              <BaseButton variant="subtle" onClick={onClose}>
                Close
              </BaseButton>
            ) : (
              <>
                {secondaryActionLabel && (
                  <BaseButton variant="subtle" onClick={onSecondaryAction}>
                    {secondaryActionLabel}
                  </BaseButton>
                )}

                {primaryActionLabel && (
                  <BaseButton radius="xl" onClick={onPrimaryAction}>
                    {primaryActionLabel}
                  </BaseButton>
                )}
              </>
            )}
          </Group>
        )}
      </Box>
    </Modal>
  );
}
