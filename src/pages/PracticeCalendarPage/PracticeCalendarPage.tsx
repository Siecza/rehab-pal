import { Grid, Group, Loader, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { lazy, useEffect, useMemo, useState } from "react";
import {
  getAllPhysioOptions,
  getCanManageAppointment,
  getEditInitialValues,
  getFilteredAppointments,
  getMappedAppointments,
  getPatientOptions,
  getRescheduleInitialValues,
  getSelectedAppointment,
  getSelectedDayAppointments,
  getStatusOptions,
} from "./helpers/functions";
import { useAuth } from "../../shared/hooks/Auth/useAuth";
import { useUserManagement } from "../../shared/hooks/UserManagement/useUserManagement";
import { usePracticeCalendar } from "../../shared/hooks/PracticeCalendar/usePracticeCalendar";
import dayjs from "dayjs";
import AppointmentCalendar from "../../components/SectionComponents/AppointmentCalendar/AppointmentCalendar";
import SelectedAppointmentCard from "../../components/SectionComponents/SelectedAppointmentCard/SelectedAppointmentCard";
import SelectedAppointmentDetailsCard from "../../components/SectionComponents/SelectedAppointmentDetailsCard/SelectedAppointmentDetailsCard";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import BaseButton from "../../components/baseComponents/BaseButton/BaseButton";
import BaseSelect from "../../components/baseComponents/BaseSelect/BaseSelect";
import styles from "./PracticeCalendarPage.module.scss";
import type {
  EditAppointmentFormValues,
  RescheduleAppointmentFormValues,
} from "../../shared/types/appointment";

export const CreateAppointmentModal = lazy(
  () =>
    import(
      "../../components/modals/CreateAppointmentModal/CreateAppointmentModal"
    )
);
export const EditAppointmentModal = lazy(
  () =>
    import("../../components/modals/EditAppointmentModal/EditAppointmentModal")
);
export const RescheduleAppointmentModal = lazy(
  () =>
    import(
      "../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal"
    )
);

export default function PracticeCalendarPage() {
  const { user } = useAuth();
  const {
    appointments,
    loading,
    error,
    createNewAppointment,
    editExistingAppointment,
    rescheduleExistingAppointment,
    cancelExistingAppointment,
  } = usePracticeCalendar();

  const {
    users,
    physiotherapistOptions,
    refreshUsers,
    refreshPhysiotherapists,
  } = useUserManagement();

  const isAdmin = user?.roles.includes("admin") ?? false;
  const isPhysio = user?.roles.includes("physio") ?? false;
  const canManageAppointments = isAdmin;

  const [selectedDate, setSelectedDate] = useState<string>(
    dayjs().format("YYYY-MM-DD")
  );
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<
    string | null
  >(null);
  const [selectedPhysioId, setSelectedPhysioId] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const [createOpened, { open: openCreate, close: closeCreate }] =
    useDisclosure(false);
  const [editOpened, { open: openEdit, close: closeEdit }] =
    useDisclosure(false);
  const [rescheduleOpened, { open: openReschedule, close: closeReschedule }] =
    useDisclosure(false);

  useEffect(() => {
    void refreshUsers();
    void refreshPhysiotherapists();
  }, [refreshUsers, refreshPhysiotherapists]);

  const patientOptions = useMemo(() => getPatientOptions(users), [users]);

  const allPhysioOptions = useMemo(
    () => getAllPhysioOptions(physiotherapistOptions),
    [physiotherapistOptions]
  );

  const statusOptions = useMemo(() => getStatusOptions(), []);

  const mappedAppointments = useMemo(
    () => getMappedAppointments(appointments),
    [appointments]
  );

  const filteredAppointments = useMemo(
    () =>
      getFilteredAppointments(
        mappedAppointments,
        selectedPhysioId,
        selectedStatus
      ),
    [mappedAppointments, selectedPhysioId, selectedStatus]
  );

  const selectedDayAppointments = useMemo(
    () => getSelectedDayAppointments(filteredAppointments, selectedDate),
    [filteredAppointments, selectedDate]
  );

  const selectedAppointment = useMemo(
    () =>
      getSelectedAppointment(
        filteredAppointments,
        selectedDayAppointments,
        selectedAppointmentId
      ),
    [filteredAppointments, selectedDayAppointments, selectedAppointmentId]
  );

  const canManageSelectedAppointment = useMemo(
    () => getCanManageAppointment(canManageAppointments, selectedAppointment),
    [canManageAppointments, selectedAppointment]
  );

  const editInitialValues: EditAppointmentFormValues = useMemo(
    () => getEditInitialValues(selectedAppointment),
    [selectedAppointment]
  );

  const rescheduleInitialValues: RescheduleAppointmentFormValues = useMemo(
    () => getRescheduleInitialValues(selectedAppointment),
    [selectedAppointment]
  );

  const handleSelectAppointment = (appointmentId: string) => {
    setSelectedAppointmentId(appointmentId);
  };

  const handleCreateAppointment = async (values: {
    patientId: string;
    physiotherapistId: string;
    date: Date | null;
    time: string;
    durationMinutes: number;
    type: string;
    notes: string;
  }) => {
    await createNewAppointment(values);
    closeCreate();
  };

  const handleEditAppointment = async (values: EditAppointmentFormValues) => {
    if (!selectedAppointment) {
      throw new Error("No appointment selected");
    }

    await editExistingAppointment(selectedAppointment.id, values);
    closeEdit();
  };

  const handleRescheduleAppointment = async (
    values: RescheduleAppointmentFormValues
  ) => {
    if (!selectedAppointment) {
      throw new Error("No appointment selected");
    }

    await rescheduleExistingAppointment(
      selectedAppointment.id,
      selectedAppointment.type,
      selectedAppointment.notes,
      values
    );

    closeReschedule();
  };

  const handleCancelAppointment = async (appointmentId: string) => {
    await cancelExistingAppointment(appointmentId);
  };

  if (!isAdmin && !isPhysio) {
    return <Text>Access denied.</Text>;
  }

  if (loading) {
    return (
      <PageTransition routeKey="practice-calendar">
        <Stack gap="lg" className={styles.wrapper}>
          <Loader size="sm" />
        </Stack>
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition routeKey="practice-calendar">
        <Stack gap="lg" className={styles.wrapper}>
          <Text c="red">{error}</Text>
        </Stack>
      </PageTransition>
    );
  }

  return (
    <PageTransition routeKey="practice-calendar">
      <Stack gap="lg" className={styles.wrapper}>
        {isAdmin && (
          <CreateAppointmentModal
            opened={createOpened}
            onClose={closeCreate}
            patientOptions={patientOptions}
            physiotherapistOptions={physiotherapistOptions}
            onSave={handleCreateAppointment}
          />
        )}

        {selectedAppointment && isAdmin && (
          <EditAppointmentModal
            opened={editOpened}
            onClose={closeEdit}
            initialValues={editInitialValues}
            onSave={handleEditAppointment}
          />
        )}

        {selectedAppointment && isAdmin && (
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
                <Group gap="md" className={styles.filtersRow}>
                  <BaseSelect
                    value={selectedPhysioId}
                    onChange={(value) => setSelectedPhysioId(value ?? "all")}
                    data={allPhysioOptions}
                    className={styles.filterSelect}
                    placeholder="Filter by physio"
                    classNames={{
                      input: styles.filterInput,
                      dropdown: styles.filterDropdown,
                      option: styles.filterOption,
                    }}
                  />

                  <BaseSelect
                    value={selectedStatus}
                    onChange={(value) => setSelectedStatus(value ?? "all")}
                    data={statusOptions}
                    className={styles.filterSelect}
                    placeholder="Filter by status"
                    classNames={{
                      input: styles.filterInput,
                      dropdown: styles.filterDropdown,
                      option: styles.filterOption,
                    }}
                  />
                </Group>

                {isAdmin && (
                  <BaseButton onClick={openCreate}>
                    Create Appointment
                  </BaseButton>
                )}
              </Group>

              <AppointmentCalendar
                appointments={filteredAppointments}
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
                        await handleCancelAppointment(selectedAppointment.id);
                      }
                    : undefined
                }
              />
            </Stack>
          </Grid.Col>
        </Grid>
      </Stack>
    </PageTransition>
  );
}
