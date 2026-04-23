import dayjs from "dayjs";

type GetCalendarDayPropsArgs = {
  date: string;
  highlightDates?: string[] | Set<string>;
  disableFuture?: boolean;
  disablePast?: boolean;
  disableUnhighlighted?: boolean;
  allowToday?: boolean;
  today: string;
  styles: Record<string, string>;
};

export const getCalendarDayProps = ({
  date,
  highlightDates = [],
  disableFuture = false,
  disablePast = false,
  disableUnhighlighted = false,
  allowToday = false,
  today,
  styles,
}: GetCalendarDayPropsArgs) => {
  const isHighlighted = Array.isArray(highlightDates)
    ? highlightDates.includes(date)
    : highlightDates.has(date);

  const isFuture = dayjs(date).isAfter(today, "day");
  const isPast = dayjs(date).isBefore(today, "day");
  const isToday = dayjs(date).isSame(today, "day");

  const isDisabledByRange =
    (disableFuture && isFuture) || (disablePast && isPast);

  const isDisabledByMissingHistory =
    disableUnhighlighted && !isHighlighted && !(allowToday && isToday);

  const isDisabled = isDisabledByRange || isDisabledByMissingHistory;

  return {
    disabled: isDisabled,
    className: [
      isHighlighted ? styles.calendarDayHighlight : "",
      isDisabled ? styles.calendarDayDisabled : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
};