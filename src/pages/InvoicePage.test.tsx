import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render } from "@testing-library/react";
import { InvoicePage } from "./InvoicePage";
import { ThemeProvider } from "../theme";
import { resetStore } from "../test/render";

function mount(path: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/invoices/:id" element={<InvoicePage />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  );
}

beforeEach(() => {
  resetStore();
});

describe("InvoicePage", () => {
  it("opens a known invoice", () => {
    const { getByRole, getByText } = mount("/invoices/i-2603");
    expect(getByRole("heading", { name: "INV-2603" })).toBeInTheDocument();
    expect(getByText("Rowan Ives")).toBeInTheDocument();
    expect(getByText("Ops screens")).toBeInTheDocument();
  });

  it("says so when the invoice is missing", () => {
    const { getByText } = mount("/invoices/i-missing");
    expect(getByText("Cannot find that invoice")).toBeInTheDocument();
  });
});
