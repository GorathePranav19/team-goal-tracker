import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">About TeamPulse</h1>
      <p className="mb-4 text-muted-foreground">
        TeamPulse is an AI-powered goal and task tracker built for teams that want clear
        alignment and execution visibility.
      </p>
      <p className="mb-8 text-muted-foreground">
        The platform helps teams plan quarterly goals, break them into monthly plans, and track
        progress with structured check-ins.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/auth/signin">Sign in</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/auth/signup">Create account</Link>
        </Button>
      </div>
    </main>
  );
}
