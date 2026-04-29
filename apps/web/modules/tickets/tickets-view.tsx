"use client";

import { api } from "@workspace/backend/convex/_generated/api";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Separator } from "@workspace/ui/components/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { cn } from "@workspace/ui/lib/utils";
import { PlusIcon, SearchIcon, TicketIcon, Trash2Icon } from "lucide-react";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import * as React from "react";

const statuses = ["open", "pending", "resolved"] as const;
const filters = ["all", ...statuses] as const;

type Status = (typeof statuses)[number];
type Filter = (typeof filters)[number];
type Priority = "low" | "medium" | "high";

function statusBadge(status: Status) {
  if (status === "open") {
    return {
      variant: "default" as const,
      className: "bg-primary text-primary-foreground",
    };
  }

  if (status === "pending") {
    return {
      variant: "secondary" as const,
      className: "bg-amber-50 text-amber-900",
    };
  }

  return {
    variant: "outline" as const,
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  };
}

function priorityBadge(priority: string) {
  if (priority === "high") {
    return "border-red-200 bg-red-50 text-red-700";
  }

  if (priority === "medium") {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }

  return "border-border bg-muted text-muted-foreground";
}

export function TicketsView() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const tickets = useQuery(api.tickets.list, isAuthenticated ? {} : "skip");
  const createTicket = useMutation(api.tickets.create);
  const removeTicket = useMutation(api.tickets.remove);
  const updateStatus = useMutation(api.tickets.updateStatus);
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("all");
  const [title, setTitle] = React.useState("");
  const [customerName, setCustomerName] = React.useState("");
  const [priority, setPriority] = React.useState<Priority>("medium");
  const [isCreating, setIsCreating] = React.useState(false);
  const isAuthPending = isLoading || !isAuthenticated;

  const filteredTickets = React.useMemo(() => {
    if (!tickets) return [];

    const normalizedQuery = query.trim().toLowerCase();

    return tickets.filter((ticket) => {
      const matchesStatus = filter === "all" || ticket.status === filter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        ticket.title.toLowerCase().includes(normalizedQuery) ||
        ticket.customerName.toLowerCase().includes(normalizedQuery);

      return matchesStatus && matchesQuery;
    });
  }, [filter, query, tickets]);

  async function handleCreateTicket(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedCustomerName = customerName.trim();

    if (!trimmedTitle || !trimmedCustomerName || isAuthPending) return;

    setIsCreating(true);

    try {
      await createTicket({
        title: trimmedTitle,
        customerName: trimmedCustomerName,
        priority,
      });
      setTitle("");
      setCustomerName("");
      setPriority("medium");
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <Badge variant="outline">Queue</Badge>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Customer requests
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Create tickets, search the support queue, and move customer
              requests through the workstream.
            </p>
          </div>
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>New ticket</CardTitle>
          <CardDescription>
            Add a customer request to this organization&apos;s queue.
          </CardDescription>
        </CardHeader>
        <Separator />
        <CardContent>
          <form
            className="grid gap-3 lg:grid-cols-[1fr_220px_160px_auto]"
            onSubmit={handleCreateTicket}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="ticket-title">
                Request
              </label>
              <Input
                id="ticket-title"
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Unable to access account"
                value={title}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="customer-name">
                Customer
              </label>
              <Input
                id="customer-name"
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Maya Chen"
                value={customerName}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Priority</label>
              <Select
                onValueChange={(value) => setPriority(value as Priority)}
                value={priority}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(["low", "medium", "high"] as const).map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <span className="block text-sm font-medium text-transparent">
                Action
              </span>
              <Button
                className="h-9 w-full lg:w-auto"
                disabled={
                  isAuthPending ||
                  isCreating ||
                  !title.trim() ||
                  !customerName.trim()
                }
                type="submit"
              >
                <PlusIcon className="size-4" />
                Add ticket
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Ticket queue</CardTitle>
              <CardDescription>
                {tickets?.length ?? 0} active customer request
                {(tickets?.length ?? 0) === 1 ? "" : "s"}
              </CardDescription>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="w-full pl-9 sm:w-64"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search tickets"
                  value={query}
                />
              </div>
              <Select
                onValueChange={(value) => setFilter(value as Filter)}
                value={filter}
              >
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {filters.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item === "all" ? "All status" : item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <Separator />

        {isAuthPending || tickets === undefined ? (
          <CardContent className="flex min-h-48 items-center justify-center text-sm text-muted-foreground">
            Loading tickets...
          </CardContent>
        ) : tickets.length === 0 ? (
          <CardContent className="flex min-h-56 flex-col items-center justify-center gap-4 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <TicketIcon className="size-5" />
            </span>
            <div>
              <p className="font-medium">No tickets yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add the first customer request with the form above.
              </p>
            </div>
          </CardContent>
        ) : filteredTickets.length === 0 ? (
          <CardContent className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">
            No tickets match the current filters.
          </CardContent>
        ) : (
          <>
            <CardContent className="hidden p-0 md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Request</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead className="w-44 pr-6">Update</TableHead>
                    <TableHead className="w-12 pr-6">
                      <span className="sr-only">Delete</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTickets.map((ticket) => {
                    const status = statusBadge(ticket.status);

                    return (
                      <TableRow key={ticket._id}>
                        <TableCell className="pl-6">
                          <div className="font-medium">{ticket.title}</div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {ticket.customerName}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={status.className}
                            variant={status.variant}
                          >
                            {ticket.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={cn(
                              "capitalize",
                              priorityBadge(ticket.priority)
                            )}
                            variant="outline"
                          >
                            {ticket.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="pr-6">
                          <Select
                            onValueChange={(statusValue) =>
                              void updateStatus({
                                ticketId: ticket._id,
                                status: statusValue as Status,
                              })
                            }
                            value={ticket.status}
                          >
                            <SelectTrigger className="w-36">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {statuses.map((item) => (
                                <SelectItem key={item} value={item}>
                                  {item}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="pr-6 text-right">
                          <Button
                            aria-label={`Delete ticket: ${ticket.title}`}
                            onClick={() =>
                              void removeTicket({ ticketId: ticket._id })
                            }
                            size="icon-sm"
                            type="button"
                            variant="ghost"
                          >
                            <Trash2Icon className="size-4 text-muted-foreground" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>

            <CardContent className="grid gap-3 md:hidden">
              {filteredTickets.map((ticket) => {
                const status = statusBadge(ticket.status);

                return (
                  <div className="rounded-lg border p-4" key={ticket._id}>
                    <div className="space-y-1">
                      <h3 className="font-medium">{ticket.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {ticket.customerName}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge className={status.className} variant={status.variant}>
                        {ticket.status}
                      </Badge>
                      <Badge
                        className={cn("capitalize", priorityBadge(ticket.priority))}
                        variant="outline"
                      >
                        {ticket.priority}
                      </Badge>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Select
                        onValueChange={(statusValue) =>
                          void updateStatus({
                            ticketId: ticket._id,
                            status: statusValue as Status,
                          })
                        }
                        value={ticket.status}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {statuses.map((item) => (
                            <SelectItem key={item} value={item}>
                              {item}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        aria-label={`Delete ticket: ${ticket.title}`}
                        onClick={() => void removeTicket({ ticketId: ticket._id })}
                        size="icon"
                        type="button"
                        variant="ghost"
                      >
                        <Trash2Icon className="size-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
