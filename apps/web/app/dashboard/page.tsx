import { AppShell } from "@/components/app-shell";
import { DashboardView } from "@/modules/dashboard/dashboard-view";

export default function DashboardPage() {
  return (
    <AppShell>
      <DashboardView />
    </AppShell>
  );
}
