import { format, parseISO } from "date-fns";
import type { Client, Invoice, InvoiceStatus, LineItem, Project } from "./types";

export function uid() {
  return crypto.randomUUID();
}

export function nowIso() {
  return new Date().toISOString();
}

export function money(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function round2(n: number) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function lineTotal(item: LineItem) {
  return round2(Number(item.qty) * Number(item.rate) || 0);
}

export function invoiceTotal(invoice: Pick<Invoice, "items">) {
  return round2(invoice.items.reduce((sum, item) => sum + lineTotal(item), 0));
}

export function billedTotal(invoices: Pick<Invoice, "items" | "status">[]) {
  return invoices
    .filter((inv) => inv.status === "sent" || inv.status === "paid")
    .reduce((sum, inv) => sum + invoiceTotal(inv), 0);
}

export function prettyDate(value: string | null, fallback = "—") {
  if (!value) return fallback;
  try {
    return format(parseISO(value), "d MMM yyyy");
  } catch {
    return fallback;
  }
}

export function prettyDateTime(value: string) {
  try {
    return format(parseISO(value), "d MMM yyyy, HH:mm");
  } catch {
    return value;
  }
}

export function matchText(haystack: string, q: string) {
  return haystack.toLowerCase().includes(q.trim().toLowerCase());
}

export function matchClient(client: Client, q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return [client.name, client.company, client.email].some((v) =>
    v.toLowerCase().includes(needle),
  );
}

export function matchProject(project: Project, client: Client | undefined, q: string) {
  if (!q.trim()) return true;
  if (matchText(project.name, q) || matchText(project.summary, q)) return true;
  return client ? matchClient(client, q) : false;
}

export function matchInvoice(invoice: Invoice, client: Client | undefined, q: string) {
  if (!q.trim()) return true;
  if (matchText(invoice.number, q)) return true;
  return client ? matchClient(client, q) : false;
}

export function clientLabel(client?: Pick<Client, "name" | "company">) {
  if (!client) return "";
  return client.company || client.name;
}

export function invoiceActivityText(
  status: InvoiceStatus,
  number: string,
  client?: Pick<Client, "name" | "company">,
) {
  const who = clientLabel(client);
  if (status === "paid") return `${number} marked paid`;
  if (status === "sent") return who ? `Sent ${number} to ${who}` : `Sent ${number}`;
  return who ? `Drafted ${number} for ${who}` : `Drafted ${number}`;
}

export function startOfDay(value: Date) {
  const next = new Date(value);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function isOverdue(
  invoice: Pick<Invoice, "status" | "dueOn">,
  now = new Date(),
) {
  if (invoice.status !== "sent" || !invoice.dueOn) return false;
  try {
    const due = startOfDay(parseISO(invoice.dueOn));
    return due.getTime() < startOfDay(now).getTime();
  } catch {
    return false;
  }
}

export function nextInvoiceNumber(existing: { number: string }[], when = new Date()) {
  const prefix = `INV-${String(when.getFullYear()).slice(2)}`;
  let max = 0;
  for (const row of existing) {
    if (!row.number.startsWith(prefix)) continue;
    const n = Number.parseInt(row.number.slice(prefix.length), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return `${prefix}${String(max + 1).padStart(3, "0")}`;
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
