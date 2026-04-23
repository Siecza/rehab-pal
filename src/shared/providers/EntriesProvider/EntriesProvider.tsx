import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useAuth } from "../../hooks/Auth/useAuth";
import {
  addEntryMessage,
  getCurrentEntrySession,
  getEntries,
  getEntryByDate,
  updateEntrySession,
} from "../../api/entries";
import { getEntryAiReply } from "../../api/ai";
import { EntriesContext } from "../../hooks/Entries/EntriesContext";
import type { ApiEntry } from "../../types/entry";
import type { QuickEntryValues } from "../../types/quickEntry";

export const EntriesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user } = useAuth();
  const today = dayjs().format("YYYY-MM-DD");

  const [selectedDate, setSelectedDate] = useState<string | null>(today);
  const [currentEntrySession, setCurrentEntrySession] =
    useState<ApiEntry | null>(null);
  const [entryHistory, setEntryHistory] = useState<ApiEntry[]>([]);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshEntries = async () => {
    const [currentEntry, allEntries] = await Promise.all([
      getCurrentEntrySession(),
      getEntries(),
    ]);

    if (selectedDate === today) {
      setCurrentEntrySession(currentEntry);
    }

    setEntryHistory(allEntries);
  };

  const loadEntriesData = async () => {
    try {
      setLoading(true);
      setError("");

      const [currentEntry, allEntries] = await Promise.all([
        getCurrentEntrySession(),
        getEntries(),
      ]);

      setCurrentEntrySession(currentEntry);
      setEntryHistory(allEntries);
    } catch (loadError) {
      console.error("Failed to load entries data:", loadError);
      setCurrentEntrySession(null);
      setEntryHistory([]);
      setError("Failed to load entries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user?.roles.includes("patient")) {
      setCurrentEntrySession(null);
      setEntryHistory([]);
      setLoading(false);
      return;
    }

    void loadEntriesData();
  }, [user]);

  const selectDate = async (date: string | null) => {
    setSelectedDate(date);
  
    if (!date) {
      return;
    }
  
    if (date === today) {
      const currentEntry = await getCurrentEntrySession();
      setCurrentEntrySession(currentEntry);
    }
  };

  const viewConversationByDate = async (date: string) => {
    if (date === today) {
      const currentEntry = await getCurrentEntrySession();
      setCurrentEntrySession(currentEntry);
      return;
    }

    const historicalEntry = await getEntryByDate(date);
    setCurrentEntrySession(historicalEntry);
  };

  const sendMessage = async (value: string) => {
    if (
      !value.trim() ||
      !user ||
      !currentEntrySession ||
      isAiTyping ||
      (selectedDate !== null && dayjs(selectedDate).isBefore(today, "day"))
    ) {
      return;
    }

    try {
      const updatedWithUserMessage = await addEntryMessage(
        currentEntrySession._id,
        "user",
        value.trim()
      );

      setCurrentEntrySession(updatedWithUserMessage);
      setIsAiTyping(true);

      const conversationForAi = updatedWithUserMessage.messages
        .slice(-10)
        .map((message) => {
          const speaker = message.sender === "assistant" ? "Assistant" : "User";
          return `${speaker}: ${message.text}`;
        });

      const aiResult = await getEntryAiReply(conversationForAi);

      await updateEntrySession(currentEntrySession._id, {
        ...(aiResult.extracted.painLevel !== null
          ? { painLevel: aiResult.extracted.painLevel }
          : {}),
        ...(aiResult.extracted.fatigue !== null
          ? { fatigue: aiResult.extracted.fatigue }
          : {}),
        ...(aiResult.extracted.mobility !== null
          ? { mobility: aiResult.extracted.mobility }
          : {}),
        ...(aiResult.extracted.confidence !== null
          ? { confidence: aiResult.extracted.confidence }
          : {}),
        ...(aiResult.extracted.notes !== null
          ? { notes: aiResult.extracted.notes }
          : {}),
      });

      await new Promise((resolve) => setTimeout(resolve, 700));

      const updatedWithAssistantMessage = await addEntryMessage(
        currentEntrySession._id,
        "assistant",
        aiResult.reply
      );

      setCurrentEntrySession(updatedWithAssistantMessage);
      await refreshEntries();
    } catch (sendError) {
      console.error("Failed to send entry message:", sendError);
    } finally {
      setIsAiTyping(false);
    }
  };

  const saveQuickEntry = async (values: QuickEntryValues) => {
    if (
      !user ||
      !currentEntrySession ||
      isAiTyping ||
      (selectedDate !== null && dayjs(selectedDate).isBefore(today, "day"))
    ) {
      return;
    }

    const responseToActivityLabel = {
      better: "better",
      same: "about the same",
      worse: "worse",
    }[values.responseToActivity];

    const exerciseCompletionLabel = {
      none: "none",
      some: "some",
      all: "all",
    }[values.exerciseCompletion];

    const summaryText = `Quick entry saved — Pain ${values.painLevel}/10, Fatigue ${values.fatigue}/10, Mobility ${values.mobility}/10, Confidence ${values.confidence}/10. Exercise completion: ${exerciseCompletionLabel}. Response to activity: ${responseToActivityLabel}.`;

    try {
      const updatedEntry = await updateEntrySession(currentEntrySession._id, {
        painLevel: values.painLevel,
        fatigue: values.fatigue,
        mobility: values.mobility,
        confidence: values.confidence,
        notes: summaryText,
      });

      setCurrentEntrySession(updatedEntry);

      await new Promise((resolve) => setTimeout(resolve, 300));

      const updatedWithAssistantMessage = await addEntryMessage(
        currentEntrySession._id,
        "assistant",
        summaryText
      );

      setCurrentEntrySession(updatedWithAssistantMessage);
      await refreshEntries();
    } catch (saveError) {
      console.error("Failed to save quick entry:", saveError);
    }
  };

  const goToToday = async () => {
    await selectDate(today)
  }

  return (
    <EntriesContext.Provider
      value={{
        user,
        entryHistory,
        currentEntrySession,
        selectedDate,
        setSelectedDate: selectDate,
        loading,
        error,
        isAiTyping,
        refreshEntries,
        sendMessage,
        saveQuickEntry,
        viewConversationByDate,
        goToToday,
      }}
    >
      {children}
    </EntriesContext.Provider>
  );
};
