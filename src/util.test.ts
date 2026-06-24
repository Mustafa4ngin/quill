import { describe, expect, it } from "vitest";
import {
  billedTotal,
  invoiceActivityText,
  invoiceTotal,
  isOverdue,
  lineTotal,
  matchClient,
  matchInvoice,
  matchProject,
  money,
  nextInvoiceNumber,
  prettyDate,
  round2,
} from "./util";

describe("money helpers", () => {
  it("rounds the usual float junk", () => {
    expect(round2(0.1 + 0.2)).toBe(0.3);
    expect(round2(19.999)).toBe(20);
  });

  it("totals a line and a whole invoice", () => {
    const items = [
      { id: "a", description: "Build", qty: 1, rate: 2400 },
      { id: "b", description: "Edits", qty: 3, rate: 90 },
    ];
    expect(lineTotal(items[1])).toBe(270);
    expect(invoiceTotal({ items })).toBe(2670);
  });

  it("formats usd", () => {
    expect(money(2670)).toBe("$2,670.00");
  });

  it("sums sent and paid only", () => {
    const rows = [
      { status: "paid" as const, items: [{ id: "a", description: "A", qty: 1, rate: 2400 }] },
      { status: "draft" as const, items: [{ id: "b", description: "B", qty: 1, rate: 4000 }] },
      { status: "sent" as const, items: [{ id: "c", description: "C", qty: 1, rate: 1800 }] },
    ];
    expect(billedTotal(rows)).toBe(4200);
  });
});

describe("nextInvoiceNumber", () => {
  it("starts a year at 001", () => {
    expect(nextInvoiceNumber([], new Date("2026-05-02"))).toBe("INV-26001");
  });

  it("bumps the highest number for that year", () => {
    const n = nextInvoiceNumber(
      [{ number: "INV-26001" }, { number: "INV-26007" }, { number: "INV-25099" }],
      new Date("2026-07-01"),
    );
    expect(n).toBe("INV-26008");
  });
});

describe("matchClient", () => {
  const ada = {
    id: "1",
    name: "Ada Voss",
    company: "Hale Press",
    email: "ada@hale.press",
    status: "active" as const,
    pinned: true,
    rate: 90,
    createdAt: "2025-10-22T09:15:00.000Z",
  };

  it("matches name, company or email", () => {
    expect(matchClient(ada, "hale")).toBe(true);
    expect(matchClient(ada, "VOSS")).toBe(true);
    expect(matchClient(ada, "hale.press")).toBe(true);
    expect(matchClient(ada, "northfold")).toBe(false);
  });

  it("empty query matches everyone", () => {
    expect(matchClient(ada, "  ")).toBe(true);
  });
});

describe("matchInvoice", () => {
  const ada = {
    id: "c-ada",
    name: "Ada Voss",
    company: "Hale Press",
    email: "ada@hale.press",
    status: "active" as const,
    pinned: true,
    rate: 95,
    createdAt: "2025-10-22T09:15:00.000Z",
  };
  const inv = {
    id: "i-2601",
    number: "INV-2601",
    clientId: "c-ada",
    projectId: "p-hale-cat",
    status: "paid" as const,
    issuedOn: "2026-04-08",
    dueOn: "2026-04-22",
    items: [{ id: "li-1", description: "Catalog deposit", qty: 1, rate: 2400 }],
    notes: "",
    createdAt: "2026-04-08T09:30:00.000Z",
  };

  it("finds by number or client email", () => {
    expect(matchInvoice(inv, ada, "INV-2601")).toBe(true);
    expect(matchInvoice(inv, ada, "hale.press")).toBe(true);
    expect(matchInvoice(inv, ada, "northfold")).toBe(false);
  });
});

describe("matchProject", () => {
  const rowan = {
    id: "c-rowan",
    name: "Rowan Ives",
    company: "Northfold",
    email: "rowan@northfold.co",
    status: "active" as const,
    pinned: true,
    rate: 110,
    createdAt: "2025-12-08T16:40:00.000Z",
  };
  const project = {
    id: "p-north-ops",
    clientId: "c-rowan",
    name: "Northfold ops",
    summary: "Internal ops screens.",
    status: "active" as const,
    dueDate: "2026-08-12",
    budget: 9200,
    createdAt: "2026-03-12T11:11:00.000Z",
  };

  it("finds by name or client", () => {
    expect(matchProject(project, rowan, "ops")).toBe(true);
    expect(matchProject(project, rowan, "northfold.co")).toBe(true);
    expect(matchProject(project, rowan, "hale")).toBe(false);
  });
});

describe("prettyDate", () => {
  it("falls back when empty", () => {
    expect(prettyDate(null)).toBe("—");
  });

  it("formats an iso day", () => {
    expect(prettyDate("2026-05-18")).toMatch(/18/);
    expect(prettyDate("2026-05-18")).toMatch(/May/);
  });
});

describe("isOverdue", () => {
  it("only flags sent invoices past due", () => {
    expect(isOverdue({ status: "sent", dueOn: "2026-06-01" }, new Date("2026-08-17"))).toBe(true);
    expect(isOverdue({ status: "draft", dueOn: "2026-06-01" }, new Date("2026-08-17"))).toBe(false);
    expect(isOverdue({ status: "sent", dueOn: "2026-12-15" }, new Date("2026-08-17"))).toBe(false);
  });
});

describe("invoiceActivityText", () => {
  const client = { name: "Rowan Ives", company: "Northfold" };

  it("names sent, paid and drafted the same way the book already does", () => {
    expect(invoiceActivityText("sent", "INV-2603", client)).toBe("Sent INV-2603 to Northfold");
    expect(invoiceActivityText("paid", "INV-2601", client)).toBe("INV-2601 marked paid");
    expect(invoiceActivityText("draft", "INV-2606", { name: "Ada Voss", company: "Hale Press" })).toBe(
      "Drafted INV-2606 for Hale Press",
    );
  });
});
