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
import { Separator } from "@workspace/ui/components/separator";
import { Building2Icon, ShieldCheckIcon } from "lucide-react";

export function SettingsView() {
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <Badge variant="outline">Configuration</Badge>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Workspace settings
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Manage the workspace information used by the ticket table.
          </p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
            <CardDescription>
              These fields are read-only in the mini app.
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                className="text-sm font-medium"
                htmlFor="workspace-name"
              >
                Workspace name
              </label>
              <Input id="workspace-name" readOnly value="Support Desk Mini" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="access">
                Access
              </label>
              <Input id="access" readOnly value="Organization members only" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium" htmlFor="description">
                Description
              </label>
              <Input
                id="description"
                readOnly
                value="Small ticket management workspace"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Building2Icon className="size-4" />
              </span>
              <div>
                <CardTitle className="text-base">Organization scoped</CardTitle>
                <CardDescription>All tickets use the active org.</CardDescription>
              </div>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <span className="flex size-9 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                <ShieldCheckIcon className="size-4" />
              </span>
              <div>
                <CardTitle className="text-base">Protected routes</CardTitle>
                <CardDescription>Clerk auth gates the workspace.</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </div>
      </div>

      <div className="flex justify-end">
        <Button disabled variant="secondary">
          Save changes
        </Button>
      </div>
    </div>
  );
}
