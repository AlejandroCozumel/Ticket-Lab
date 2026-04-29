import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-6 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
            SD
          </div>
          <h1 className="text-xl font-semibold tracking-tight">Support Desk</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to continue to the workspace.
          </p>
        </div>
        <SignIn />
      </div>
    </main>
  );
}
