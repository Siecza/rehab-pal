import dayjs from 'dayjs'
import { Box, Grid, Group, Loader, Stack, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useMemo, useState } from 'react'
import { useAuth } from '../../shared/hooks/Auth/useAuth'
import { useAppointments } from '../../shared/hooks/Appointments/useAppointments'
import {
  getCanManageAppointment,
  getEditInitialValues,
  getModalAppointment,
  getNextAppointment,
  getPatientOptions,
  getPhysiotherapistOptions,
  getRescheduleInitialValues,
  getSelectedAppointment,
  getSelectedDayAppointments,
  getUserAppointments,
} from './helpers/functions'
import type { EditAppointmentFormValues } from '../../components/modals/EditAppointmentModal/EditAppointmentModal'
import type { RescheduleAppointmentFormValues } from '../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'
import AppointmentCalendar from '../../components/SectionComponents/AppointmentCalendar/AppointmentCalendar'
import SelectedAppointmentCard from '../../components/SectionComponents/SelectedAppointmentCard/SelectedAppointmentCard'
import SelectedAppointmentDetailsCard from '../../components/SectionComponents/SelectedAppointmentDetailsCard/SelectedAppointmentDetailsCard'
import AppointmentDetailsModal from '../../components/modals/AppointmentDetailsModal/AppointmentDetailsModal'
import CreateAppointmentModal from '../../components/modals/CreateAppointmentModal/CreateAppointmentModal'
import EditAppointmentModal from '../../components/modals/EditAppointmentModal/EditAppointmentModal'
import RescheduleAppointmentModal from '../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'
import PageTransition from '../../components/baseComponents/PageTransition/PageTransition'
import BaseButton from '../../components/baseComponents/BaseButton/BaseButton'
import NextAppointmentSummaryCard from '../../components/SectionComponents/NextAppointmentSummaryCard/NextAppointmentSummaryCard'
import styles from './AppointmentPage.module.scss'

export default function AppointmentPage() {
  const { user } = useAuth()
  const {
    appointments,
    clients,
    loading,
    error,
    createNewAppointment,
    editExistingAppointment,
    rescheduleExistingAppointment,
    cancelExistingAppointment,
    completeExistingAppointment,
  } = useAppointments()

  const isPhysio = user?.roles.includes('physio') ?? false

  const [selectedDate, setSelectedDate] = useState<string>(
    dayjs().format('YYYY-MM-DD')
  )
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(
    null
  )
  const [modalAppointmentId, setModalAppointmentId] = useState<string | null>(null)

  const [opened, { open, close }] = useDisclosure(false)
  const [createOpened, { open: openCreate, close: closeCreate }] =
    useDisclosure(false)
  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false)
  const [rescheduleOpened, { open: openReschedule, close: closeReschedule }] =
    useDisclosure(false)

  const patientOptions = useMemo(() => getPatientOptions(clients), [clients])

  const physiotherapistOptions = useMemo(
    () => getPhysiotherapistOptions(user),
    [user]
  )

  const userAppointments = useMemo(
    () => getUserAppointments(appointments, isPhysio),
    [appointments, isPhysio]
  )

  const selectedDayAppointments = useMemo(
    () => getSelectedDayAppointments(userAppointments, selectedDate),
    [userAppointments, selectedDate]
  )

  const nextAppointment = useMemo(
    () => getNextAppointment(userAppointments),
    [userAppointments]
  )

  const selectedAppointment = useMemo(
    () =>
      getSelectedAppointment(
        userAppointments,
        selectedDayAppointments,
        selectedAppointmentId
      ),
    [userAppointments, selectedDayAppointments, selectedAppointmentId]
  )

  const modalAppointment = useMemo(
    () => getModalAppointment(userAppointments, modalAppointmentId),
    [userAppointments, modalAppointmentId]
  )

  const canManageSelectedAppointment = useMemo(
    () => getCanManageAppointment(isPhysio, selectedAppointment),
    [isPhysio, selectedAppointment]
  )

  const canManageModalAppointment = useMemo(
    () => getCanManageAppointment(isPhysio, modalAppointment),
    [isPhysio, modalAppointment]
  )

  const editInitialValues: EditAppointmentFormValues = useMemo(
    () => getEditInitialValues(selectedAppointment),
    [selectedAppointment]
  )

  const rescheduleInitialValues: RescheduleAppointmentFormValues = useMemo(
    () => getRescheduleInitialValues(selectedAppointment),
    [selectedAppointment]
  )

  const handleSelectAppointment = (appointmentId: string) => {
    setSelectedAppointmentId(appointmentId)
  }

  const handleOpenDetails = (appointmentId?: string) => {
    const targetId = appointmentId ?? selectedAppointment?.id

    if (!targetId) return

    setModalAppointmentId(targetId)
    open()
  }

  const handleCloseModal = () => {
    close()

    window.setTimeout(() => {
      setModalAppointmentId(null)
    }, 200)
  }

  const handleCompleteAppointment = async (appointmentId: string) => {
    await completeExistingAppointment(appointmentId)
  }

  const handleCreateAppointment = async (values: {
    patientId: string
    physiotherapistId: string
    date: Date | null
    time: string
    durationMinutes: number
    type: string
    notes: string
  }) => {
    await createNewAppointment(values)
    closeCreate()
  }

  const handleCancelAppointment = async (appointmentId: string) => {
    await cancelExistingAppointment(appointmentId)
    handleCloseModal()
  }

  const handleEditAppointment = async (values: EditAppointmentFormValues) => {
    if (!selectedAppointment) {
      throw new Error('No appointment selected')
    }

    await editExistingAppointment(selectedAppointment.id, values)
    closeEdit()
  }

  const handleRescheduleAppointment = async (
    values: RescheduleAppointmentFormValues
  ) => {
    if (!selectedAppointment) {
      throw new Error('No appointment selected')
    }

    await rescheduleExistingAppointment(
      selectedAppointment.id,
      selectedAppointment.type,
      selectedAppointment.notes,
      values
    )

    closeReschedule()
  }

  if (loading) {
    return (
      <PageTransition routeKey="appointments">
        <Stack gap="lg" className={styles.wrapper}>
          <Loader size="sm" />
        </Stack>
      </PageTransition>
    )
  }

  if (error) {
    return (
      <PageTransition routeKey="appointments">
        <Stack gap="lg" className={styles.wrapper}>
          <Text c="red">{error}</Text>
        </Stack>
      </PageTransition>
    )
  }

  return (
    <PageTransition routeKey="appointments">
      <Stack gap="lg" className={styles.wrapper}>
        <AppointmentDetailsModal
          opened={opened}
          onClose={handleCloseModal}
          title="Appointment Details"
          date={
            modalAppointment
              ? dayjs(modalAppointment.date).format('DD MMMM YYYY')
              : ''
          }
          time={modalAppointment?.time ?? ''}
          withName={modalAppointment?.with ?? ''}
          appointmentType={modalAppointment?.type ?? ''}
          status={modalAppointment?.status ?? 'upcoming'}
          notes={modalAppointment?.notes ?? ''}
          onCancelAppointment={
            canManageModalAppointment && modalAppointment
              ? () => handleCancelAppointment(modalAppointment.id)
              : undefined
          }
          onRescheduleAppointment={
            canManageModalAppointment && modalAppointment
              ? openReschedule
              : undefined
          }
        />

        {isPhysio && (
          <CreateAppointmentModal
            opened={createOpened}
            onClose={closeCreate}
            patientOptions={patientOptions}
            physiotherapistOptions={physiotherapistOptions}
            lockedPhysiotherapistId={user?.id}
            onSave={handleCreateAppointment}
          />
        )}

        {selectedAppointment && (
          <EditAppointmentModal
            opened={editOpened}
            onClose={closeEdit}
            initialValues={editInitialValues}
            onSave={handleEditAppointment}
          />
        )}

        {selectedAppointment && (
          <RescheduleAppointmentModal
            opened={rescheduleOpened}
            onClose={closeReschedule}
            initialValues={rescheduleInitialValues}
            onSave={handleRescheduleAppointment}
          />
        )}

        <Grid gutter="lg" align="stretch">
          <Grid.Col span={{ base: 12, lg: 8 }}>
            <Stack gap="md">
              <Group
                justify="space-between"
                align="center"
                className={styles.calendarTopRow}
              >
                {nextAppointment ? (
                  <NextAppointmentSummaryCard
                    date={dayjs(nextAppointment.date).format('DD MMMM YYYY')}
                    time={nextAppointment.time}
                    withName={nextAppointment.with}
                    status={nextAppointment.status}
                    onViewDetails={() => handleOpenDetails(nextAppointment.id)}
                  />
                ) : (
                  <Box />
                )}

                {isPhysio && (
                  <BaseButton onClick={openCreate}>Create Appointment</BaseButton>
                )}
              </Group>

              <AppointmentCalendar
                appointments={userAppointments}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Stack gap="md" className={styles.sideColumn}>
              <SelectedAppointmentCard
                selectedDate={selectedDate}
                appointments={selectedDayAppointments}
                selectedAppointmentId={selectedAppointment?.id ?? null}
                onSelectAppointment={handleSelectAppointment}
                onCompleteAppointment={
                  isPhysio ? handleCompleteAppointment : undefined
                }
              />

              <SelectedAppointmentDetailsCard
                appointment={selectedAppointment}
                onEdit={
                  canManageSelectedAppointment && selectedAppointment
                    ? openEdit
                    : undefined
                }
                onReschedule={
                  canManageSelectedAppointment && selectedAppointment
                    ? openReschedule
                    : undefined
                }
                onCancel={
                  canManageSelectedAppointment && selectedAppointment
                    ? async () => {
                        await handleCancelAppointment(selectedAppointment.id)
                      }
                    : undefined
                }
              />
            </Stack>
          </Grid.Col>
        </Grid>
      </Stack>
    </PageTransition>
  )
}