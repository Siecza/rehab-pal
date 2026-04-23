import dayjs from "dayjs"
import type { ChatMessage } from "../../../shared/types/chatMessages"
import type { ApiEntry } from "../../../shared/types/entry"

export function mapEntryMessagesToChatMessages(entry: ApiEntry | null): ChatMessage[] {
  if (!entry || entry.messages.length === 0) {
    return []
  }

  return entry.messages.map((message, index) => ({
    id: `${message.sender}-${message.createdAt}-${index}`,
    sender: message.sender,
    text: message.text,
    time: dayjs(message.createdAt).format("HH:mm"),
  }))
}

export function getSelectedDateLabel(selectedDate: string | null) {
  return selectedDate
    ? dayjs(selectedDate).format("DD MMMM YYYY")
    : "No date selected"
}

export function getConversationDates(entryHistory: ApiEntry[]) {
  return new Set(entryHistory.map((entry) => entry.entryDate))
}

export function getHasSavedConversationForSelectedDate(
  selectedDate: string | null,
  conversationDates: Set<string>
) {
  return Boolean(selectedDate && conversationDates.has(selectedDate))
}

export function getCanViewConversation(
  selectedDate: string | null,
  today: string,
  hasSavedConversationForSelectedDate: boolean
) {
  return Boolean(
    selectedDate && (selectedDate === today || hasSavedConversationForSelectedDate)
  )
}

export function getEntryDayProps(
  date: string,
  today: string,
  conversationDates: Set<string>,
  styles: Record<string, string>
) {
  const hasConversationForDate = conversationDates.has(date)
  const isFuture = dayjs(date).isAfter(today, "day")
  const isPast = dayjs(date).isBefore(today, "day")
  const isDisabled = isFuture || (isPast && !hasConversationForDate)

  return {
    disabled: isDisabled,
    className: [
      hasConversationForDate ? styles.calendarConversationDay : "",
      isDisabled ? styles.calendarDisabledDay : "",
    ]
      .filter(Boolean)
      .join(" "),
  }
}

export function getEntryEmptyStateHelperText(
  selectedDate: string | null,
  today: string,
  hasSavedConversationForSelectedDate: boolean
) {
  if (hasSavedConversationForSelectedDate) {
    return "A saved conversation exists for this date. Press View Conversation to load it."
  }

  if (selectedDate === today) {
    return "Today's conversation is loaded from the backend and saved live as you chat."
  }

  return "No conversation exists for this date. You can jump back to today."
}