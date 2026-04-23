import { Navigate, Outlet } from "react-router-dom";
import { DashboardProvider } from "../../../shared/providers/DashboardProvider/DashboardProvider";
import { useAuth } from "../../../shared/hooks/Auth/useAuth";
import { PATHS } from "../../../shared/constants/routes";

export default function DashboardLayout() {
  const { user } = useAuth();

  const isPatient = user?.roles.includes("patient");

  if (!isPatient) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />;
  }

  return (
    <DashboardProvider>
      <Outlet />
    </DashboardProvider>
  );
}