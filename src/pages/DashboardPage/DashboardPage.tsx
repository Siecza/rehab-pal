import { lazy, useMemo } from "react";
import { Grid, Loader, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useAuth } from "../../shared/hooks/Auth/useAuth";
import { useDashboard } from "../../shared/hooks/Dashboard/useDashboard";
import dayjs from "dayjs";
import GreetingSectionCard from "../../components/SectionComponents/GreetingSectionCard/GreetingSectionCard";
import LastEntryCard from "../../components/SectionComponents/LastEntryCard/LastEntryCard";
import LatestSummaryCard from "../../components/SectionComponents/LatestSummaryCard/LatestSummaryCard";
import NextAppointmentCard from "../../components/SectionComponents/NextAppointmentCard/NextAppointmentCard";
import RecoveryTrendsCard from "../../components/SectionComponents/RecoveryTrendsCard/RecoveryTrendsCard";
import StartEntryCard from "../../components/SectionComponents/StartEntryCard/StartEntryCard";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import {
  getDashboardTrendData,
  getLatestMeaningfulEntry,
  getLatestSummary,
  getNextAppointment,
  getSortedEntries,
  getSummaryEntries,
} from "./helpers/functions";
import styles from "./DashboardPage.module.scss";

const AppointmentDetailsModal = lazy(
  () =>
    import(
      "../../components/modals/AppointmentDetailsModal/AppointmentDetailsModal"
    )
);
const StartDailyEntryModal = lazy(
  () =>
    import("../../components/modals/StartDailyEntryModal/StartDailyEntryModal")
);
const ViewSummaryModal = lazy(
  () => import("../../components/modals/ViewSummaryModal/ViewSummaryModal")
);

export default function DashboardPage() {
  const [
    appointmentOpened,
    { open: openAppointment, close: closeAppointment },
  ] = useDisclosure(false);
  const [startEntryOpened, { open: openStartEntry, close: closeStartEntry }] =
    useDisclosure(false);
  const [summaryOpened, { open: openSummary, close: closeSummary }] =
    useDisclosure(false);
  const { user } = useAuth();
  const {
    entries,
    summaries,
    appointments,
    loading,
    error,
    saveQuickEntry,
    savingQuickEntry,
  } = useDashboard();

  const userEntries = useMemo(() => getSortedEntries(entries), [entries]);

  const latestEntry = useMemo(
    () => getLatestMeaningfulEntry(entries),
    [entries]
  );

  const latestSummary = useMemo(() => getLatestSummary(summaries), [summaries]);

  const latestSummaryEntries = useMemo(
    () => getSummaryEntries(userEntries, latestSummary),
    [userEntries, latestSummary]
  );

  const nextAppointment = useMemo(
    () => getNextAppointment(appointments),
    [appointments]
  );

  const trendData = useMemo(
    () => getDashboardTrendData(userEntries),
    [userEntries]
  );

  if (loading) {
    return (
      <PageTransition routeKey="dashboard">
        <Stack gap="lg" className={styles.wrapper}>
          <Loader size="sm" />
        </Stack>
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition routeKey="dashboard">
        <Stack gap="lg" className={styles.wrapper}>
          <Text c="red">{error}</Text>
        </Stack>
      </PageTransition>
    );
  }

  return (
    <PageTransition routeKey="dashboard">
      <Stack gap="lg" className={styles.wrapper}>
        <GreetingSectionCard
          title={`Hi ${user?.firstName ?? "there"} 👋`}
          subtitle="How are you feeling today?"
        />

        {nextAppointment && (
          <AppointmentDetailsModal
            opened={appointmentOpened}
            onClose={closeAppointment}
            title="Appointment Details"
            date={dayjs(nextAppointment.date).format("D MMMM YYYY")}
            time={nextAppointment.time}
            withName={nextAppointment.physiotherapistName}
            appointmentType={nextAppointment.type}
            status={nextAppointment.status}
            notes={nextAppointment.notes ?? ""}
          />
        )}

        <StartDailyEntryModal
          opened={startEntryOpened}
          onClose={closeStartEntry}
          latestEntry={latestEntry}
          onSave={saveQuickEntry}
        />

        <ViewSummaryModal
          opened={summaryOpened}
          onClose={closeSummary}
          summary={latestSummary}
          entries={latestSummaryEntries}
        />

        <Grid gutter="lg" align="stretch">
          <Grid.Col span={{ base: 12, md: 12, lg: 4 }}>
            <Stack gap="lg">
              <StartEntryCard
                label={savingQuickEntry ? "Saving..." : "Start Daily Entry"}
                compact
                onClick={openStartEntry}
              />

              {nextAppointment && (
                <NextAppointmentCard
                  title="Next Appointment"
                  date={dayjs(nextAppointment.date).format("D MMMM YYYY")}
                  time={nextAppointment.time}
                  notes={nextAppointment.notes ?? undefined}
                  buttonLabel="View Details"
                  onViewDetails={openAppointment}
                  status={nextAppointment.status}
                  compact
                />
              )}
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 12, lg: 8 }}>
            <LastEntryCard entry={latestEntry} />
          </Grid.Col>
        </Grid>

        <Grid gutter="lg" align="stretch">
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <LatestSummaryCard
              summary={latestSummary}
              onViewSummary={openSummary}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 12, lg: 8 }}>
            <RecoveryTrendsCard data={trendData} />
          </Grid.Col>
        </Grid>
      </Stack>
    </PageTransition>
  );
}
