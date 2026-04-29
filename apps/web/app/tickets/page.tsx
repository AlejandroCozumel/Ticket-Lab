import { AppShell } from "@/components/app-shell";
import { TicketsView } from "@/modules/tickets/tickets-view";

export default function TicketsPage() {
  return (
    <AppShell>
      <TicketsView />
    </AppShell>
  );
}
