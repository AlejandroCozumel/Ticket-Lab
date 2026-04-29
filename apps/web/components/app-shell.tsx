"use client";

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import { Button } from "@workspace/ui/components/button";
import { Separator } from "@workspace/ui/components/separator";
import { Sheet, SheetContent } from "@workspace/ui/components/sheet";
import { cn } from "@workspace/ui/lib/utils";
import {
  ActivityIcon,
  LayoutDashboardIcon,
  MenuIcon,
  SettingsIcon,
  TicketIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

const navItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    description: "Queue health",
    icon: LayoutDashboardIcon,
  },
  {
    href: "/tickets",
    label: "Tickets",
    description: "Customer requests",
    icon: TicketIcon,
  },
  {
    href: "/settings",
    label: "Settings",
    description: "Workspace details",
    icon: SettingsIcon,
  },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center px-4">
        <Link
          className="flex min-w-0 items-center gap-3"
          href="/dashboard"
          onClick={onNavigate}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground shadow-sm">
            SD
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">
              Support Desk
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              Operations console
            </span>
          </span>
        </Link>
      </div>
      <Separator />

      <nav className="flex-1 space-y-1 px-3 py-4">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Workspace
        </p>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive &&
                  "bg-sidebar-accent text-sidebar-accent-foreground shadow-xs"
              )}
              href={item.href}
              key={item.href}
              onClick={onNavigate}
            >
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-md border border-sidebar-border bg-background text-muted-foreground transition-colors group-hover:text-foreground",
                  isActive && "border-primary/20 bg-primary/10 text-primary"
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{item.label}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {item.description}
                </span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        <div className="rounded-lg border bg-background p-3 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
              <ActivityIcon className="size-4" />
            </span>
            <div>
              <p className="text-sm font-medium">Workspace live</p>
              <p className="text-xs text-muted-foreground">Convex connected</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function pageTitle(pathname: string) {
  if (pathname.startsWith("/tickets")) return "Tickets";
  if (pathname.startsWith("/settings")) return "Settings";
  return "Dashboard";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r bg-sidebar md:block">
        <SidebarContent />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-80 p-0" side="left">
          <SidebarContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="md:pl-72">
        <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <Button
                aria-label="Open menu"
                className="md:hidden"
                onClick={() => setOpen(true)}
                size="icon"
                type="button"
                variant="ghost"
              >
                <MenuIcon className="size-4" />
              </Button>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Support Desk Mini
                </p>
                <h1 className="text-base font-semibold leading-none">
                  {pageTitle(pathname)}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <OrganizationSwitcher
                  afterCreateOrganizationUrl="/dashboard"
                  afterSelectOrganizationUrl="/dashboard"
                  hidePersonal
                  skipInvitationScreen
                />
              </div>
              <UserButton />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
