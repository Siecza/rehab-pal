import dayjs from 'dayjs'
import { lazy, useEffect, useMemo } from 'react'
import { Box, Grid, Loader, Stack, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import {
  getClientOptions,
  getCurrentPhysioOptions,
  getNextAppointment,
  getNextPatient,
  getRecoveryWeekLabel,
  getStatusBadgeClass,
  getStatusLabel,
  getTodaysAppointments,
  getTrendData,
  getNextPatientRehabValues,
} from './helpers/functions'
import { usePhysioDashboard } from '../../shared/hooks/PhysioDashboard/usePhysioDashboard'
import type { RehabFormValues } from '../../shared/types/rehab'
import GreetingSectionCard from '../../components/SectionComponents/GreetingSectionCard/GreetingSectionCard'
import RecoveryTrendsCard from '../../components/SectionComponents/RecoveryTrendsCard/RecoveryTrendsCard'
import SectionCard from '../../components/baseComponents/SectionCard/SectionCard'
import PageTransition from '../../components/baseComponents/PageTransition/PageTransition'
import NextPatientRehabCard from '../../components/SectionComponents/NextPatientRehabCard/NextPatientRehabCard'
import BaseSelect from '../../components/baseComponents/BaseSelect/BaseSelect'
import styles from './PhysioDashboardPage.module.scss'

export const EditRehabInfoModal = lazy(() => import("../../components/modals/EditRehabInfoModal/EditRehabInfoModal"));
export const InjuryHistoryModal = lazy(() => import("../../components/modals/InjuryHistoryModal/InjuryHistoryModal"));

export default function PhysioDashboardPage() {
  const {
    user,
    clients,
    appointments,
    selectedClientEntries,
    selectedClientId,
    setSelectedClientId,
    loading,
    error,
    saveRehabInfo,
    completePhysioAppointment,
  } = usePhysioDashboard()
  const [rehabOpened, { open: openRehab, close: closeRehab }] =
  useDisclosure(false)
  const [injuryHistoryOpened, { open: openInjuryHistory, close: closeInjuryHistory }] =
  useDisclosure(false)
  
  const clientOptions = useMemo(() => getClientOptions(clients), [clients])

  useEffect(() => {
    if (!selectedClientId && clientOptions.length > 0) {
      setSelectedClientId(clientOptions[0].value)
    }
  }, [clientOptions, selectedClientId, setSelectedClientId])

  const todaysAppointments = useMemo(
    () => getTodaysAppointments(appointments),
    [appointments]
  )

  const nextAppointment = useMemo(
    () => getNextAppointment(todaysAppointments),
    [todaysAppointments]
  )

  const nextPatient = useMemo(
    () => getNextPatient(clients, nextAppointment),
    [clients, nextAppointment]
  )

  const trendData = useMemo(
    () => getTrendData(selectedClientEntries),
    [selectedClientEntries]
  )

  const currentPhysioOptions = useMemo(
    () => getCurrentPhysioOptions(user),
    [user]
  )

  const nextPatientRehabValues = useMemo(
    () => getNextPatientRehabValues(nextPatient, user),
    [nextPatient, user]
  )

  const handleSaveRehabInfo = async (values: RehabFormValues) => {
    if (!nextPatient) return
    await saveRehabInfo(nextPatient._id, values)
    closeRehab()
  }

  const handleCompleteAppointment = async (id: string) => {
    await completePhysioAppointment(id)
  }

  if (loading) {
    return (
      <PageTransition routeKey="physio-dashboard">
        <Stack gap="lg" className={styles.wrapper}>
          <Loader size="sm" />
        </Stack>
      </PageTransition>
    )
  }

  if (error) {
    return (
      <PageTransition routeKey="physio-dashboard">
        <Stack gap="lg" className={styles.wrapper}>
          <Text c="red">{error}</Text>
        </Stack>
      </PageTransition>
    )
  }

  return (
    <PageTransition routeKey="physio-dashboard">
      <Stack gap="lg" className={styles.wrapper}>
        {nextPatientRehabValues && (
          <EditRehabInfoModal
            opened={rehabOpened}
            onClose={closeRehab}
            initialValues={nextPatientRehabValues}
            physiotherapistOptions={currentPhysioOptions}
            onSave={handleSaveRehabInfo}
          />
        )}

        {nextPatient && (
          <InjuryHistoryModal
            opened={injuryHistoryOpened}
            onClose={closeInjuryHistory}
            userId={nextPatient._id}
          />
        )}

        <GreetingSectionCard
          title={`Hi ${user?.firstName ?? 'there'} 👋`}
          subtitle="Here is your practice overview for today."
        />

        <Grid gutter="lg" align="stretch">
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <SectionCard title={`Today's Appointments (${todaysAppointments.length})`}>
              {todaysAppointments.length > 0 ? (
                <Box className={styles.appointmentsScrollArea}>
                  <Stack gap="sm">
                    {todaysAppointments.map((appointment) => {
                      const now = dayjs()
                      const start = dayjs(
                        `${appointment.date} ${appointment.time}`,
                        'YYYY-MM-DD HH:mm'
                      )
                      const end = start.add(
                        appointment.durationMinutes ?? 60,
                        'minute'
                      )

                      const isActive =
                        appointment.status === 'upcoming' ||
                        appointment.status === 'rescheduled'

                      const isCurrentAppointment =
                        isActive && now.isAfter(start) && now.isBefore(end)

                      const isCompletable = isActive && now.isAfter(start)
                      const isOverdue = isActive && now.isAfter(end)

                      return (
                        <Box
                          key={appointment._id}
                          className={[
                            styles.appointmentRow,
                            appointment.status === 'completed' && styles.rowCompleted,
                            appointment.status === 'rescheduled' && styles.rowRescheduled,
                            appointment.status === 'cancelled' && styles.rowCancelled,
                            appointment.status === 'upcoming' && styles.rowUpcoming,
                            isCurrentAppointment ? styles.rowCurrent : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          <Box className={styles.appointmentTopRow}>
                            <Text className={styles.appointmentTime}>
                              {appointment.time}
                            </Text>

                            <Box className={styles.badgeGroup}>
                              {isCurrentAppointment && (
                                <span className={styles.currentBadge}>Current</span>
                              )}

                              <span
                                className={[
                                  styles.statusBadge,
                                  getStatusBadgeClass(appointment.status, styles),
                                ]
                                  .filter(Boolean)
                                  .join(' ')}
                              >
                                {getStatusLabel(appointment.status)}
                              </span>
                            </Box>
                          </Box>

                          <Text className={styles.appointmentMeta}>
                            {appointment.patientName ?? 'Patient'}
                          </Text>

                          <Text className={styles.appointmentMeta}>
                            {appointment.type}
                          </Text>

                          {isCompletable && (
                            <button
                              type="button"
                              className={[
                                styles.completeButton,
                                isOverdue ? styles.completeButtonUrgent : '',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              onClick={() =>
                                void handleCompleteAppointment(appointment._id)
                              }
                            >
                              {isOverdue
                                ? 'Appointment completed?'
                                : 'Complete appointment'}
                            </button>
                          )}
                        </Box>
                      )
                    })}
                  </Stack>
                </Box>
              ) : (
                <Text c="dimmed">No appointments scheduled for today.</Text>
              )}
            </SectionCard>
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 8 }}>
            <RecoveryTrendsCard
              data={trendData}
              topContent={
                <BaseSelect
                  value={selectedClientId}
                  onChange={(value) => setSelectedClientId(value ?? '')}
                  data={clientOptions}
                  placeholder="Select a client"
                  classNames={{
                    input: styles.selectInput,
                    dropdown: styles.selectDropdown,
                    option: styles.selectOption,
                  }}
                />
              }
            />
          </Grid.Col>
        </Grid>

        {nextPatient && (
          <NextPatientRehabCard
            patientName={`${nextPatient.firstName} ${nextPatient.lastName}`}
            injury={nextPatient.injury ?? 'Not set'}
            injuryDate={
              nextPatient.injuryDate
                ? dayjs(nextPatient.injuryDate).format('DD MMMM YYYY')
                : 'Not set'
            }
            operationDate={
              nextPatient.operationDate
                ? dayjs(nextPatient.operationDate).format('DD MMMM YYYY')
                : 'Not applicable'
            }
            recoveryWeek={getRecoveryWeekLabel(
              nextPatient.injuryDate,
              nextPatient.operationDate
            )}
            physiotherapist={user?.fullName ?? 'Not set'}
            phase={nextPatient.phase ?? 'Not set'}
            affectedSide={nextPatient.affectedSide ?? 'Not applicable'}
            onViewInjuryHistory={openInjuryHistory}
            onEditRehab={openRehab}
          />
        )}
      </Stack>
    </PageTransition>
  )
}