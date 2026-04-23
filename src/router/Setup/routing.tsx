import { Box } from '@mantine/core'
import { Navigate } from 'react-router-dom'
import { PATHS } from '../../shared/constants/routes'
import {
  DashboardPage,
  ProfilePage,
  AppointmentPage,
  SettingsPage,
  LoginPage,
  UserManagementPage,
  PatientDetailsPage,
  EntriesPage,
  SummariesPage,
  ClientManagementPage,
  RoleLandingPage,
  PhysioDashboardPage,
  DashboardLayout,
  PhysioDashboardLayout,
  EntriesLayout,
  SummariesLayout,
  AppointmentsLayout,
  UserLayout,
  UserManagementLayout,
  PracticeCalendarLayout,
  AuthenticatedUserTemplate,
  AnonymousUserTemplate,
} from './lazyExports'
import { NotificationsProvider } from '../../shared/providers/NotificationsProvider/NotificationsProvider'
import { ThemeProvider } from '../../shared/providers/ThemeProvider/ThemeProvider'
import MainLayout from '../../templates/Layout/MainLayout/MainLayout'

export default [
  {
    element: <AnonymousUserTemplate />,
    children: [
      {
        path: PATHS.LOGIN,
        element: <LoginPage />,
      },
    ],
  },
  {
    element: <AuthenticatedUserTemplate />,
    children: [
      {
        element: (
        <ThemeProvider>
        <NotificationsProvider>
          <MainLayout />
        </NotificationsProvider>
        </ThemeProvider>
        ),
        children: [
          {
            path: PATHS.HOME,
            element: <RoleLandingPage />,
          },
          {
            path: PATHS.DASHBOARD,
            element: <DashboardLayout />,
            children: [
              {
                index: true,
                element: <DashboardPage />,
              },
            ],
          },
          {
            path: PATHS.PHYSIO_DASHBOARD,
            element: <PhysioDashboardLayout />,
            children: [
              {
                index: true,
                element: <PhysioDashboardPage />,
              },
            ],
          },
          {
            element: <EntriesLayout />,
            children: [
              {
                path: PATHS.ENTRIES,
                element: <EntriesPage />,
              },
            ],
          },
          {
            element: <SummariesLayout />,
            children: [
              {
                path: PATHS.SUMMARIES,
                element: <SummariesPage />,
              },
            ],
          },
          {
            element: <AppointmentsLayout />,
            children: [
              {
                path: PATHS.APPOINTMENTS,
                element: <AppointmentPage />,
              },
            ],
          },

          {
            element: <UserLayout />,
            children: [
              {
                path: PATHS.PROFILE,
                element: <ProfilePage />,
              },
              {
                path: PATHS.SETTINGS,
                element: <SettingsPage />,
              },
            ],
          },

          {
            element: <UserManagementLayout />,
            children: [
              {
                path: PATHS.USER_MANAGEMENT,
                element: <UserManagementPage />,
              },
              {
                path: PATHS.PATIENT_DETAILS,
                element: <PatientDetailsPage />,
              },
              {
                path: PATHS.CLIENT_MANAGEMENT,
                element: <ClientManagementPage />,
              },
              {
                path: PATHS.CLIENT_DETAILS,
                element: <PatientDetailsPage />,
              },
              {
                path: PATHS.PRACTICE_CALENDAR,
                element: <PracticeCalendarLayout />,
              },
            ],
          },

          {
            path: PATHS.ACCESS_DENIED ?? '/access-denied',
            element: <Box>You can’t access this page.</Box>,
          },
          {
            path: '*',
            element: <Navigate to={PATHS.HOME} replace />,
          },
        ],
      },
    ],
  },
]