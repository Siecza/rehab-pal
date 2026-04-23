import { Outlet } from "react-router-dom";
import { AppointmentsProvider } from "../../../shared/providers/AppointmentsProvider/AppointmentsProvider";

export default function AppointmentsLayout() {
  return (
    <AppointmentsProvider>
      <Outlet />
    </AppointmentsProvider>
  )
}