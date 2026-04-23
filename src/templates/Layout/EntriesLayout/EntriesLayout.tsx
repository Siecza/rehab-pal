import { EntriesProvider } from "../../../shared/providers/EntriesProvider/EntriesProvider";
import { Outlet } from "react-router-dom";

export default function EntriesLayout() {
  return (
    <EntriesProvider>
      <Outlet />
    </EntriesProvider>
  )
}