import { Navigate, Outlet } from "react-router-dom";
import { PhysioDashboardProvider } from "../../../shared/providers/PhysioDashboardProvider/PhysioDashboardProvider";
import { useAuth } from "../../../shared/hooks/Auth/useAuth";
import { PATHS } from "../../../shared/constants/routes";

export default function PhysioDashboardLayout() {
  const { user } = useAuth();

  const isPhysio = user?.roles.includes("physio");
  const isAdmin = user?.roles.includes("admin");

  if (!isPhysio && !isAdmin) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />;
  }

  return (
    <PhysioDashboardProvider>
      <Outlet />
    </PhysioDashboardProvider>
  );
}