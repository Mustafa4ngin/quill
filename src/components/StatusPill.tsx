import type { ReactNode } from "react";
import type { ClientStatus, InvoiceStatus, ProjectStatus } from "../types";
import { cn } from "../util";

const clientLook: Record<ClientStatus, string> = {
  active: "bg-pine/12 text-pine-deep dark:text-pine",
  paused: "bg-clay/20 text-[#7a5218] dark:text-clay",
  archived: "bg-paper-3 text-hush",
};

const projectLook: Record<ProjectStatus, string> = {
  active: "bg-pine/12 text-pine-deep dark:text-pine",
  "on-hold": "bg-clay/20 text-[#7a5218] dark:text-clay",
  completed: "bg-paper-3 text-hush",
};

const invoiceLook: Record<InvoiceStatus, string> = {
  draft: "bg-paper-3 text-hush",
  sent: "bg-clay/20 text-[#7a5218] dark:text-clay",
  paid: "bg-pine/12 text-pine-deep dark:text-pine",
};

function Pill({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ClientPill({ status }: { status: ClientStatus }) {
  return <Pill className={clientLook[status]}>{status}</Pill>;
}

export function ProjectPill({ status }: { status: ProjectStatus }) {
  return (
    <Pill className={projectLook[status]}>
      {status === "on-hold" ? "on hold" : status}
    </Pill>
  );
}

export function InvoicePill({ status }: { status: InvoiceStatus }) {
  return <Pill className={invoiceLook[status]}>{status}</Pill>;
}

export function OverdueMark() {
  return <span className="text-[11px] font-medium text-brick">Overdue</span>;
}
