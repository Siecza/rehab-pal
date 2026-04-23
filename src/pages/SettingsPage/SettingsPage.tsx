import { lazy, useEffect, useMemo, useState } from "react";
import { useBlocker } from "react-router-dom";
import { Box, Grid, SegmentedControl, Stack, Text } from "@mantine/core";
import {
  applySettingsToDocument,
  buildSettingsFromUser,
  getIsDirtySettings,
} from "./helpers/functions";
import { useUser } from "../../shared/hooks/User/useUser";
import { useThemeProvider } from "../../shared/hooks/Theme/useTheme";
import { showAppNotification } from "../../shared/functions/AppNotifications/functions";
import type { ApiCurrentUser } from "../../shared/types/user";
import type { ThemeMode } from "../../../server/src/constants/userConstants";
import type { UserSettingsFormValues } from "../../shared/types/userPreferences";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import SectionCard from "../../components/baseComponents/SectionCard/SectionCard";
import BaseButton from "../../components/baseComponents/BaseButton/BaseButton";
import BaseSwitch from "../../components/baseComponents/BaseSwitch/BaseSwitch";
import styles from "./SettingsPage.module.scss";

const ConfirmActionModal = lazy(
  () =>
    import("../../components/modals/ConfirmationActionModal/ConfirmActionModal")
);

function SettingsPageContent({
  user,
  updateSettings,
}: {
  user: ApiCurrentUser;
  updateSettings: (values: UserSettingsFormValues) => Promise<ApiCurrentUser>;
}) {
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<
    null | (() => void)
  >(null);
  const { refreshSettings } = useThemeProvider();

  const savedSettings = useMemo(() => buildSettingsFromUser(user), [user]);
  const [settings, setSettings] =
    useState<UserSettingsFormValues>(savedSettings);

  useEffect(() => {
    setSettings(savedSettings);
  }, [savedSettings]);

  const isDirty = useMemo(() => {
    return getIsDirtySettings(settings, savedSettings);
  }, [settings, savedSettings]);

  const blocker = useBlocker(isDirty);

  useEffect(() => {
    if (blocker.state === "blocked") {
      setPendingNavigation(() => blocker.proceed);
      setConfirmCloseOpened(true);
    }
  }, [blocker]);

  useEffect(() => {
    applySettingsToDocument(settings);
  }, [settings]);

  const handleConfirmLeave = () => {
    setConfirmCloseOpened(false);
    setSettings(savedSettings);

    if (pendingNavigation) {
      pendingNavigation();
      setPendingNavigation(null);
    }
  };

  const handleStay = () => {
    setConfirmCloseOpened(false);
    setPendingNavigation(null);
    blocker.reset?.();
  };

  const handleSave = async () => {
    try {
      await updateSettings(settings);
      await refreshSettings();

      showAppNotification({
        title: "Settings updated",
        message: "Your settings were saved successfully.",
        color: "green",
      });
    } catch (error) {
      showAppNotification({
        title: "Update failed",
        message:
          error instanceof Error ? error.message : "Failed to save settings.",
        color: "red",
      });
    }
  };

  return (
    <>
      <ConfirmActionModal
        opened={confirmCloseOpened}
        onClose={handleStay}
        onConfirm={handleConfirmLeave}
        title="Discard changes?"
        message="You have unsaved settings. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <PageTransition routeKey="settings">
        <Stack gap="lg" className={styles.wrapper}>
          <Grid gutter="lg">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <SectionCard title="Appearance">
                <Stack gap="md">
                  <Box className={styles.settingBlock}>
                    <Text className={styles.settingLabel}>Theme Mode</Text>
                    <Text className={styles.settingHint}>
                      Choose how the application looks.
                    </Text>

                    <SegmentedControl
                      fullWidth
                      radius="xl"
                      value={settings.themeMode}
                      onChange={(value) =>
                        setSettings((current) => ({
                          ...current,
                          themeMode: value as ThemeMode,
                        }))
                      }
                      classNames={{
                        root: styles.segmentedRoot,
                        control: styles.segmentedControl,
                        indicator: styles.segmentedIndicator,
                        label: styles.segmentedLabel,
                        innerLabel: styles.segmentedInnerLabel,
                      }}
                      data={[
                        { label: "Light", value: "light" },
                        { label: "Dark", value: "dark" },
                        { label: "System", value: "system" },
                      ]}
                    />
                  </Box>

                  <BaseSwitch
                    checked={settings.reduceMotion}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked;

                      setSettings((current) => ({
                        ...current,
                        reduceMotion: checked,
                      }));
                    }}
                    label="Reduce motion"
                    description="Lower animation and transition effects across the app."
                  />

                  <BaseSwitch
                    checked={settings.largerText}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked;

                      setSettings((current) => ({
                        ...current,
                        largerText: checked,
                      }));
                    }}
                    label="Larger text"
                    description="Increase text size for easier reading."
                  />
                </Stack>
              </SectionCard>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <SectionCard title="Accessibility">
                <Stack gap="md">
                  <BaseSwitch
                    checked={settings.highContrastMode}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked;

                      setSettings((current) => ({
                        ...current,
                        highContrastMode: checked,
                      }));
                    }}
                    label="High contrast mode"
                    description="Increase contrast to improve readability."
                  />

                  <BaseSwitch
                    checked={settings.largerTapTargets}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked;

                      setSettings((current) => ({
                        ...current,
                        largerTapTargets: checked,
                      }));
                    }}
                    label="Larger tap targets"
                    description="Make buttons and controls easier to press."
                  />
                </Stack>
              </SectionCard>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <SectionCard title="Notifications">
                <Stack gap="md">
                  <BaseSwitch
                    checked={settings.doNotDisturb}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked;

                      setSettings((current) => ({
                        ...current,
                        doNotDisturb: checked,
                      }));
                    }}
                    label="Do Not Disturb"
                    description="Silence in-app interruptions while using the app."
                  />
                </Stack>
              </SectionCard>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <SectionCard title="Save Settings">
                <Stack gap="md">
                  <Text className={styles.settingHint}>
                    Your settings will be saved to your account and applied
                    automatically when you log in.
                  </Text>

                  <BaseButton onClick={handleSave} disabled={!isDirty}>
                    Save Settings
                  </BaseButton>
                </Stack>
              </SectionCard>
            </Grid.Col>
          </Grid>
        </Stack>
      </PageTransition>
    </>
  );
}

export default function SettingsPage() {
  const { user, updateSettings } = useUser();

  if (!user) {
    return <Text>Loading settings...</Text>;
  }

  return (
    <SettingsPageContent
      key={user._id}
      user={user}
      updateSettings={updateSettings}
    />
  );
}
