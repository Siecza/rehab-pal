import dayjs from "dayjs";
import { Box, Grid, Stack } from "@mantine/core";
import { Navigate } from "react-router-dom";
import { useMemo } from "react";
import { useEntries } from "../../shared/hooks/Entries/useEntries";
import { PATHS } from "../../shared/constants/routes";
import {
  getCanViewConversation,
  getConversationDates,
  getEntryEmptyStateHelperText,
  getHasSavedConversationForSelectedDate,
  getSelectedDateLabel,
  mapEntryMessagesToChatMessages,
} from "./helpers/functions";
import { getCalendarDayProps } from "../../shared/functions/CalendarFunctions/functions";
import SmallCalendar from "../../components/SectionComponents/SmallCalendar/SmallCalendar";
import EntryEmptyStateCard from "../../components/SectionComponents/EntryEmptyStateCard/EntryEmptyStateCard";
import EntryChatCard from "../../components/SectionComponents/EntryChatCard/EntryChatCard";
import QuickEntryCard from "../../components/SectionComponents/QuickEntryCard/QuickEntryCard";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import calendarStyles from "../../components/SectionComponents/SmallCalendar/SmallCalendar.module.scss";
import styles from "./EntriesPage.module.scss";

export default function EntriesPage() {
  const {
    user,
    entryHistory,
    currentEntrySession,
    selectedDate,
    setSelectedDate,
    loading,
    isAiTyping,
    sendMessage,
    saveQuickEntry,
    viewConversationByDate,
    goToToday,
  } = useEntries();

  const isPatient = user?.roles.includes("patient") ?? false;
  const today = dayjs().format("YYYY-MM-DD");

  const selectedDateLabel = useMemo(
    () => getSelectedDateLabel(selectedDate),
    [selectedDate]
  );

  const messages = useMemo(
    () => mapEntryMessagesToChatMessages(currentEntrySession),
    [currentEntrySession]
  );

  const conversationDates = useMemo(
    () => getConversationDates(entryHistory),
    [entryHistory]
  );

  const hasSavedConversationForSelectedDate = useMemo(
    () =>
      getHasSavedConversationForSelectedDate(selectedDate, conversationDates),
    [selectedDate, conversationDates]
  );

  const canViewConversation = useMemo(
    () =>
      getCanViewConversation(
        selectedDate,
        today,
        hasSavedConversationForSelectedDate
      ),
    [selectedDate, today, hasSavedConversationForSelectedDate]
  );

  const isTodaySelected = selectedDate === today;

  const isViewingPastConversation = useMemo(() => {
    if (!currentEntrySession?.entryDate) {
      return false
    }
  
    return dayjs(currentEntrySession.entryDate).isBefore(today, "day")
  }, [currentEntrySession, today])

  const helperText = useMemo(
    () =>
      getEntryEmptyStateHelperText(
        selectedDate,
        today,
        hasSavedConversationForSelectedDate
      ),
    [selectedDate, today, hasSavedConversationForSelectedDate]
  );

  const handleViewConversation = async () => {
    if (!selectedDate || !canViewConversation) return;
    await viewConversationByDate(selectedDate);
  };

  const getDayProps = (date: string) =>
    getCalendarDayProps({
      date,
      highlightDates: conversationDates,
      disableFuture: true,
      disableUnhighlighted: true,
      allowToday: true,
      today,
      styles: calendarStyles,
    });

  if (!isPatient) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />;
  }

  return (
    <PageTransition routeKey="entries">
      <Stack gap="lg" className={styles.wrapper}>
        <QuickEntryCard
          onSave={saveQuickEntry}
          disabled={
            isViewingPastConversation ||
            loading ||
            !currentEntrySession ||
            isAiTyping
          }
        />

        <Grid gutter="lg" align="stretch">
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Box className={styles.leftColumn}>
                <SmallCalendar
                  value={selectedDate}
                  onChange={setSelectedDate}
                  getDayProps={getDayProps}
                  className={styles.calendar}
                />

              <EntryEmptyStateCard
                selectedDateLabel={selectedDateLabel}
                hasEntry={hasSavedConversationForSelectedDate}
                className={styles.selectedDayCard}
                onViewConversation={handleViewConversation}
                onGoToToday={goToToday}
                isTodaySelected={isTodaySelected}
                canViewConversation={canViewConversation}
                helperText={helperText}
              />
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 8 }}>
            <EntryChatCard
              title="Daily Entries"
              messages={messages}
              onSendMessage={sendMessage}
              isInputDisabled={
                isViewingPastConversation ||
                loading ||
                !currentEntrySession ||
                isAiTyping
              }
              isAiTyping={isAiTyping}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </PageTransition>
  );
}
