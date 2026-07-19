import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/sentinel/app-shell";

export const Route = createFileRoute("/_shell")({
  component: AppShell,
});