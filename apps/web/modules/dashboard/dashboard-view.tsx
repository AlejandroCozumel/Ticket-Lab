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
import { Separator } from "@workspace/ui/components/separator";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  Clock3Icon,
  InboxIcon,
} from "lucide-react";
import { useConvexAuth, useQuery } from "convex/react";
import Link from "next/link";

const emptySummary = {
  total: 0,
  open: 0,
  pending: 0,
  resolved: 0,
  highPriority: 0,
};

export function DashboardView() {
  const { isAuthenticated } = useConvexAuth();
  const summary =
    useQuery(api.tickets.summary, isAuthenticated ? {} : "skip") ??
    emptySummary;

  const metrics = [
    {
      label: "Open tickets",
      value: summary.open,
      detail: `${summary.highPriority} high priority`,
      icon: InboxIcon,
    },
    {
      label: "Pending replies",
      value: summary.pending,
      detail: "Awaiting customer or team response",
      icon: Clock3Icon,
    },
    {
      label: "Resolved",
      value: summary.resolved,
      detail: `${summary.total} tickets in this workspace`,
      icon: CheckCircle2Icon,
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Live workspace</Badge>
            <Badge variant="outline">Ticket table</Badge>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Support workspace
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Monitor ticket volume, find work that needs attention, and create
              new customer requests from a simple operations console.
            </p>
          </div>
        </div>
        <Button asChild>
          <Link href="/tickets">
            Open ticket table
            <ArrowRightIcon className="size-4" />
          </Link>
        </Button>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardDescription>{metric.label}</CardDescription>
                <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold tracking-tight">
                  {metric.value}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {metric.detail}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>How this app works</CardTitle>
            <CardDescription>
              A small but complete ticket workflow.
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="space-y-4">
            <p className="text-sm leading-6 text-muted-foreground">
              Add a ticket with a customer name and priority, then track it
              through open, pending, and resolved states. All data is scoped to
              the active organization.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {["Create", "Filter", "Resolve"].map((label) => (
                <div
                  className="rounded-lg border bg-muted/40 px-3 py-2 text-sm font-medium"
                  key={label}
                >
                  {label}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Needs attention</CardTitle>
            <CardDescription>Current queue signals.</CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="space-y-3">
            {[
              `${summary.highPriority} high-priority tickets`,
              `${summary.open} open tickets`,
              `${summary.pending} pending replies`,
            ].map((item) => (
              <div className="flex items-start gap-3" key={item}>
                <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <AlertCircleIcon className="size-3.5" />
                </span>
                <p className="text-sm leading-6">{item}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
