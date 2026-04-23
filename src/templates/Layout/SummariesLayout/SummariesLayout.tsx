import { Outlet } from "react-router-dom";
import { SummariesProvider } from "../../../shared/providers/SummariesProvider/SummariesProvider";

export default function SummariesLayout() {
  return (
    <SummariesProvider>
      <Outlet />
    </SummariesProvider>
  )
}