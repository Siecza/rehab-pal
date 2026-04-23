import { lazy, useEffect, useRef, useState } from "react";
import { Box, Group, Loader, ScrollArea, Stack, Text } from "@mantine/core";
import {
  createRehabNoteByUserId,
  getRehabNotesByUserId,
} from "../../../shared/api/injuryHistory";
import { useAuth } from "../../../shared/hooks/Auth/useAuth";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { InjuryHistoryNote } from "../../../shared/types/injuryHistory";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";
import BaseTextarea from "../../baseComponents/BaseTextarea/BaseTextarea";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./InjuryHistoryModal.module.scss";

const ConfirmActionModal = lazy(() => import("../ConfirmationActionModal/ConfirmActionModal"));

type InjuryHistoryModalProps = {
  opened: boolean;
  onClose: () => void;
  userId: string;
};

const formatDisplayDate = (value: string) => {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export default function InjuryHistoryModal({
  opened,
  onClose,
  userId,
}: InjuryHistoryModalProps) {
  const [notes, setNotes] = useState<InjuryHistoryNote[]>([]);
  const [newNote, setNewNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { user } = useAuth();

  const canAddNotes =
    user?.roles.includes("physio") || user?.roles.includes("admin") || false;

  useEffect(() => {
    if (!opened) {
      return;
    }
    const loadNotes = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await getRehabNotesByUserId(userId);
        setNotes(data);
      } catch (err) {
        console.error("Failed to load rehab notes:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load rehab notes"
        );
        setNotes([]);
      } finally {
        setIsLoading(false);
      }
    };
    void loadNotes();
  }, [opened, userId]);

  useEffect(() => {
    if (!opened || !canAddNotes) {
      return;
    }

    const timer = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [opened, canAddNotes]);

  const isDirty = newNote.trim().length > 0;

  const handleRequestClose = () => {
    if (isDirty) {
      setConfirmCloseOpened(true);
      return;
    }
  
    setNewNote("");
    onClose();
  };
  
  const handleConfirmClose = () => {
    setConfirmCloseOpened(false);
    setNewNote("");
    onClose();
  };

  const handleAddNote = async () => {
    const trimmedNote = newNote.trim();

    if (!trimmedNote) {
      showAppNotification({
        title: "Empty note",
        message: "Write a note before adding it.",
        color: "yellow",
      });
      return;
    }

    try {
      setIsSaving(true);

      const createdNote = await createRehabNoteByUserId(userId, trimmedNote);
      setNotes((current) => [createdNote, ...current]);
      setNewNote("");

      showAppNotification({
        title: "Note added",
        message: "Rehab note was added successfully.",
        color: "green",
      });

      window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 0);
    } catch (err) {
      console.error("Failed to create rehab note:", err);

      showAppNotification({
        title: "Could not add note",
        message:
          err instanceof Error ? err.message : "Failed to add rehab note",
        color: "red",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <ConfirmActionModal
        opened={confirmCloseOpened}
        onClose={() => setConfirmCloseOpened(false)}
        onConfirm={handleConfirmClose}
        title="Discard note?"
        message="You have an unsaved rehab note. Are you sure you want to leave without saving it?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Rehab Notes"
        size="lg"
        primaryActionLabel="Done"
        onPrimaryAction={handleRequestClose}
        secondaryActionLabel="Close"
        onSecondaryAction={handleRequestClose}
      >
        <Stack gap="lg" className={styles.wrapper}>
          {canAddNotes && (
            <Box className={styles.addNoteCard}>
              <Stack gap="sm">
                <Text className={styles.sectionTitle}>Add Note</Text>
                <Text className={styles.helperText}>
                  Keep track of key updates, setbacks, observations, and
                  progress notes.
                </Text>

                <BaseTextarea
                  ref={textareaRef}
                  value={newNote}
                  onChange={(event) => setNewNote(event.currentTarget.value)}
                  placeholder="Write a note about the injury, progress, symptoms, or physio observations..."
                  minRows={4}
                  maxRows={6}
                  autosize
                  classNames={{
                    input: styles.textarea,
                  }}
                />

                <Group justify="flex-end">
                  <BaseButton
                    radius="xl"
                    variant="light"
                    onClick={handleAddNote}
                    loading={isSaving}
                  >
                    Add Note
                  </BaseButton>
                </Group>
              </Stack>
            </Box>
          )}

          <Box className={styles.historyCard}>
            <Stack gap="sm">
              <Text className={styles.sectionTitle}>History</Text>

              {isLoading ? (
                <Group justify="center" py="md">
                  <Loader size="sm" />
                </Group>
              ) : error ? (
                <Text c="red">{error}</Text>
              ) : notes.length === 0 ? (
                <Text className={styles.emptyState}>No rehab notes yet.</Text>
              ) : (
                <ScrollArea h={320} offsetScrollbars>
                  <Stack gap="sm">
                    {notes.map((note) => (
                      <Box key={note._id} className={styles.noteItem}>
                        <Group
                          justify="space-between"
                          align="flex-start"
                          gap="sm"
                        >
                          <Box className={styles.noteMeta}>
                            <Text className={styles.noteDate}>
                              {formatDisplayDate(note.createdAt)}
                            </Text>
                            <Text className={styles.noteAuthor}>
                              {note.authorName}
                            </Text>
                          </Box>
                        </Group>

                        <Text className={styles.noteText}>{note.note}</Text>
                      </Box>
                    ))}
                  </Stack>
                </ScrollArea>
              )}
            </Stack>
          </Box>
        </Stack>
      </BaseModal>
    </>
  );
}
