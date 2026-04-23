import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { Badge, Box, Group, Text } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { WEEK_DAYS } from "../../../shared/constants/calendarConstants";
import SectionCard from "../../baseComponents/SectionCard/SectionCard";
import styles from "./AppointmentCalendar.module.scss";

type AppointmentStatus =
  | "completed"
  | "upcoming"
  | "cancelled"
  | "canceled"
  | "rescheduled";

type AppointmentItem = {
  id: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  type?: string;
  with?: string;
  notes?: string;
  userId?: string;
};

type AppointmentCalendarProps = {
  appointments: AppointmentItem[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

function getIndicatorClass(status: AppointmentStatus) {
  if (status === "canceled") return "Cancelled";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function getUniqueStatuses(statuses: AppointmentStatus[]) {
  const ordered: AppointmentStatus[] = [];

  if (statuses.includes("upcoming")) ordered.push("upcoming");
  if (statuses.includes("rescheduled")) ordered.push("rescheduled");
  if (statuses.includes("completed")) ordered.push("completed");
  if (statuses.includes("cancelled") || statuses.includes("canceled")) {
    ordered.push("cancelled");
  }

  return ordered;
}

export default function AppointmentCalendar({
  appointments,
  selectedDate,
  onSelectDate,
}: AppointmentCalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(
    dayjs(selectedDate).startOf("month")
  );

  const calendarDays = useMemo(() => {
    const startOfMonth = visibleMonth.startOf("month");
    const endOfMonth = visibleMonth.endOf("month");
    const startDate = startOfMonth.startOf("week").add(1, "day");
    const endDate = endOfMonth.endOf("week").add(1, "day");

    const days: dayjs.Dayjs[] = [];
    let current = startDate;

    while (current.isBefore(endDate) || current.isSame(endDate, "day")) {
      days.push(current);
      current = current.add(1, "day");
    }

    return days;
  }, [visibleMonth]);

  const appointmentsByDate = useMemo(() => {
    return appointments.reduce<Record<string, AppointmentItem[]>>(
      (acc, appointment) => {
        if (!acc[appointment.date]) acc[appointment.date] = [];
        acc[appointment.date].push(appointment);
        return acc;
      },
      {}
    );
  }, [appointments]);

  return (
    <SectionCard title="Calendar View" className={styles.card}>
      <Box className={styles.wrapper}>
        <Group justify="center" className={styles.header}>
          <button
            type="button"
            className={styles.navButton}
            onClick={() =>
              setVisibleMonth((current) => current.subtract(1, "month"))
            }
          >
            <IconChevronLeft size={18} />
          </button>

          <Text className={styles.monthTitle}>
            {visibleMonth.format("MMMM YYYY")}
          </Text>

          <button
            type="button"
            className={styles.navButton}
            onClick={() =>
              setVisibleMonth((current) => current.add(1, "month"))
            }
          >
            <IconChevronRight size={18} />
          </button>
        </Group>

        <Box className={styles.weekdays}>
          {WEEK_DAYS.map((day) => {
            const isWeekend = day === "Sa" || day === "Su";

            return (
              <Text
                key={day}
                className={[
                  styles.weekday,
                  isWeekend ? styles.weekdayWeekend : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {day}
              </Text>
            );
          })}
        </Box>

        <Box className={styles.grid}>
          {calendarDays.map((day) => {
            const dateKey = day.format("YYYY-MM-DD");
            const dayAppointments = appointmentsByDate[dateKey] ?? [];
            const statuses = dayAppointments.map(
              (appointment) => appointment.status
            );
            const uniqueStatuses = getUniqueStatuses(statuses);
            const isCurrentMonth = day.month() === visibleMonth.month();
            const isWeekend = day.day() === 0 || day.day() === 6;
            const isSelected = dateKey === selectedDate;

            return (
              <button
                key={dateKey}
                type="button"
                className={[
                  styles.dayCell,
                  !isCurrentMonth ? styles.dayCellOutside : "",
                  isWeekend ? styles.dayCellWeekend : "",
                  isSelected ? styles.dayCellSelected : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => onSelectDate(dateKey)}
              >
                {dayAppointments.length > 0 && (
                  <Badge
                    size="xs"
                    radius="xl"
                    variant="light"
                    className={styles.countBadge}
                  >
                    {dayAppointments.length}
                  </Badge>
                )}

                <Box className={styles.dayTop}>
                  <Text className={styles.dayNumber}>{day.date()}</Text>
                </Box>

                {dayAppointments.length > 0 && (
                  <Box className={styles.dayIndicators}>
                    {uniqueStatuses.map((status) => (
                      <span
                        key={status}
                        className={[
                          styles.indicator,
                          styles[`indicator${getIndicatorClass(status)}`],
                        ].join(" ")}
                      />
                    ))}
                  </Box>
                )}
              </button>
            );
          })}
        </Box>

        <Box className={styles.legend}>
          <Group gap="lg">
            <Group gap="xs">
              <span
                className={`${styles.legendDot} ${styles.indicatorCompleted}`}
              />
              <Text className={styles.legendLabel}>Completed</Text>
            </Group>

            <Group gap="xs">
              <span
                className={`${styles.legendDot} ${styles.indicatorUpcoming}`}
              />
              <Text className={styles.legendLabel}>Upcoming</Text>
            </Group>

            <Group gap="xs">
              <span
                className={`${styles.legendDot} ${styles.indicatorCancelled}`}
              />
              <Text className={styles.legendLabel}>Cancelled</Text>
            </Group>

            <Group gap="xs">
              <span
                className={`${styles.legendDot} ${styles.indicatorRescheduled}`}
              />
              <Text className={styles.legendLabel}>Rescheduled</Text>
            </Group>
          </Group>
        </Box>
      </Box>
    </SectionCard>
  );
}
