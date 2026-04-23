import dayjs from "dayjs";
import { Grid, Stack, Text } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";
import {
  getAverageMetric,
  getClientOptions,
  getRangedEntries,
  getSelectedClientLabel,
  getSummariesForSelectedDate,
  getSummaryCreatedDates,
  getSummaryEntries,
  handleSummaryPreset,
  mapEntriesToSummaryEntries,
} from "./helpers/functions";
import { showAppNotification } from "../../shared/functions/AppNotifications/functions";
import { downloadSummaryPdf } from "../../templates/SummaryPdfDocument/helpers/functions";
import { useSummaries } from "../../shared/hooks/Summaries/useSummaries";
import { useAuth } from "../../shared/hooks/Auth/useAuth";
import { getCalendarDayProps } from "../../shared/functions/CalendarFunctions/functions";
import DailySummariesListCard from "../../components/SectionComponents/DailySummariesListCard/DailySummariesListCard";
import GenerateSummaryBar from "../../components/SectionComponents/GenerateSummaryBar/GenerateSummaryBar";
import SmallCalendar from "../../components/SectionComponents/SmallCalendar/SmallCalendar";
import SummaryOutputCard from "../../components/SectionComponents/SummaryOutputCard/SummaryOutputCard";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import BaseSelect from "../../components/baseComponents/BaseSelect/BaseSelect";
import styles from "./SummariesPage.module.scss";
import calendarStyles from "../../components/SectionComponents/SmallCalendar/SmallCalendar.module.scss";

export default function SummariesPage() {
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const {
    isPhysio,
    clients,
    selectedClientId,
    setSelectedClientId,
    activePreset,
    setActivePreset,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    selectedHistoryDate,
    setSelectedHistoryDate,
    selectedSummary,
    setSelectedSummary,
    userEntries,
    previousSummaries,
    isGeneratingSummary,
    loading,
    error,
    generateNewSummary,
  } = useSummaries();
  const { user } = useAuth();
  const clientOptions = useMemo(() => getClientOptions(clients), [clients]);

  const effectiveSelectedClientId =
    selectedClientId ?? clientOptions[0]?.value ?? "";

  const handleExportPdf = async () => {
    if (!selectedSummary || isGeneratingSummary) {
      return;
    }

    const generatedBy =
      user?.firstName && user?.lastName
        ? `${user.firstName} ${user.lastName}`
        : undefined;

    try {
      setIsExportingPdf(true);

      const fileLabel =
        selectedSummary.title ??
        (isPhysio && selectedClientLabel
          ? `Summary - ${selectedClientLabel}`
          : "Summary Output");

      await downloadSummaryPdf({
        title:
          selectedSummary.title ??
          (isPhysio && selectedClientLabel
            ? `Summary Output — ${selectedClientLabel}`
            : "Summary Output"),
        dateLabel: `${selectedSummary.dateFrom} → ${selectedSummary.dateTo}`,
        overview: selectedSummary.overview ?? null,
        avgPain: averagePain,
        avgFatigue: averageFatigue,
        avgMobility: averageMobility,
        avgConfidence: averageConfidence,
        mainIssues: selectedSummary.mainIssues ?? null,
        functionalProgress: selectedSummary.functionalProgress ?? null,
        responseToActivity: selectedSummary.responseToActivity ?? null,
        exerciseAdherence: selectedSummary.exerciseAdherence ?? null,
        discussionPoints: selectedSummary.discussionPoints ?? null,
        generatedBy,
        fileName: `${fileLabel} ${selectedSummary.dateFrom} to ${selectedSummary.dateTo}.pdf`,
      });
    } catch (error) {
      showAppNotification({
        title: "PDF export failed",
        message:
          error instanceof Error
            ? error.message
            : "Could not generate the PDF.",
        color: "red",
      });
    } finally {
      setIsExportingPdf(false);
    }
  };

  useEffect(() => {
    if (isPhysio && !selectedClientId && clientOptions.length > 0) {
      setSelectedClientId(clientOptions[0].value);
    }
  }, [isPhysio, selectedClientId, clientOptions, setSelectedClientId]);

  const summaryEntriesData = useMemo(
    () => mapEntriesToSummaryEntries(userEntries),
    [userEntries]
  );

  const rangedEntries = useMemo(
    () => getRangedEntries(summaryEntriesData, fromDate, toDate),
    [summaryEntriesData, fromDate, toDate]
  );

  const summaryCreatedDates = useMemo(
    () => getSummaryCreatedDates(previousSummaries),
    [previousSummaries]
  );

  const summariesForSelectedDate = useMemo(
    () => getSummariesForSelectedDate(previousSummaries, selectedHistoryDate),
    [previousSummaries, selectedHistoryDate]
  );

  const summaryEntries = useMemo(
    () => getSummaryEntries(selectedSummary, summaryEntriesData),
    [selectedSummary, summaryEntriesData]
  );

  const averagePain = useMemo(
    () => getAverageMetric(summaryEntries, "painLevel"),
    [summaryEntries]
  );

  const averageFatigue = useMemo(
    () => getAverageMetric(summaryEntries, "fatigue"),
    [summaryEntries]
  );

  const averageMobility = useMemo(
    () => getAverageMetric(summaryEntries, "mobility"),
    [summaryEntries]
  );

  const averageConfidence = useMemo(
    () => getAverageMetric(summaryEntries, "confidence"),
    [summaryEntries]
  );

  const selectedClientLabel = useMemo(
    () => getSelectedClientLabel(clientOptions, effectiveSelectedClientId),
    [clientOptions, effectiveSelectedClientId]
  );

  if (loading) {
    return (
      <PageTransition routeKey="summaries">
        <Stack gap="lg" className={styles.wrapper}>
          <Text>Loading summaries...</Text>
        </Stack>
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition routeKey="summaries">
        <Stack gap="lg" className={styles.wrapper}>
          <Text c="red">{error}</Text>
        </Stack>
      </PageTransition>
    );
  }

  return (
    <PageTransition routeKey="summaries">
      <Stack gap="lg" className={styles.wrapper}>
        <GenerateSummaryBar
          activePreset={activePreset}
          fromDate={fromDate}
          toDate={toDate}
          entryCount={rangedEntries.length}
          onPresetSelect={(preset) =>
            handleSummaryPreset(preset, setActivePreset, setFromDate, setToDate)
          }
          onFromDateChange={setFromDate}
          onToDateChange={setToDate}
          onGenerate={generateNewSummary}
          isGenerating={isGeneratingSummary}
          topContent={
            isPhysio ? (
              <BaseSelect
                value={effectiveSelectedClientId || null}
                onChange={(value) => {
                  setSelectedClientId(value);
                  setSelectedSummary(null);
                  setSelectedHistoryDate(null);
                }}
                data={clientOptions}
                placeholder="Select a client"
                classNames={{
                  input: styles.clientSelectInput,
                  dropdown: styles.clientSelectDropdown,
                  option: styles.clientSelectOption,
                }}
              />
            ) : undefined
          }
        />

        <SummaryOutputCard
          title={
            selectedSummary?.title ??
            (isPhysio && selectedClientLabel
              ? `Summary Output — ${selectedClientLabel}`
              : "Summary Output")
          }
          dateLabel={
            selectedSummary
              ? `${selectedSummary.dateFrom} → ${selectedSummary.dateTo}`
              : "No summary selected"
          }
          overview={selectedSummary?.overview ?? null}
          avgPain={averagePain}
          avgFatigue={averageFatigue}
          avgMobility={averageMobility}
          avgConfidence={averageConfidence}
          mainIssues={selectedSummary?.mainIssues ?? null}
          functionalProgress={selectedSummary?.functionalProgress ?? null}
          responseToActivity={selectedSummary?.responseToActivity ?? null}
          exerciseAdherence={selectedSummary?.exerciseAdherence ?? null}
          discussionPoints={selectedSummary?.discussionPoints ?? null}
          isGenerating={isGeneratingSummary}
          isExportingPdf={isExportingPdf}
          onExportPdf={
            selectedSummary && !isGeneratingSummary
              ? handleExportPdf
              : undefined
          }
        />

        <Grid gutter="lg" align="stretch">
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <SmallCalendar
              value={selectedHistoryDate}
              onChange={setSelectedHistoryDate}
              getDayProps={(date) =>
                getCalendarDayProps({
                  date,
                  highlightDates: summaryCreatedDates,
                  disableUnhighlighted: true,
                  today: dayjs().format("YYYY-MM-DD"),
                  styles: calendarStyles,
                })
              }
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 8 }}>
            <DailySummariesListCard
              selectedDate={selectedHistoryDate}
              summaries={summariesForSelectedDate}
              activeSummaryId={selectedSummary?.id ?? null}
              onSelectSummary={setSelectedSummary}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </PageTransition>
  );
}
