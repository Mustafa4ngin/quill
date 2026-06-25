import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Invoices } from "./Invoices";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Invoices", () => {
  it("lists known numbers", () => {
    const { getByText } = renderApp(<Invoices />);
    expect(getByText("INV-2601")).toBeInTheDocument();
    expect(getByText("INV-2603")).toBeInTheDocument();
    expect(getByText("INV-2608")).toBeInTheDocument();
  });

  it("filters to paid invoices", async () => {
    const user = userEvent.setup();
    const { getAllByRole, getByText, queryByText } = renderApp(<Invoices />);
    const selects = getAllByRole("combobox");
    await user.selectOptions(selects[1], "paid");
    expect(getByText("INV-2601")).toBeInTheDocument();
    expect(getByText("INV-2605")).toBeInTheDocument();
    expect(queryByText("INV-2603")).not.toBeInTheDocument();
  });

  it("finds by invoice number", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText, queryByText } = renderApp(<Invoices />);
    await user.type(getByPlaceholderText("Search number or client"), "INV-2604");
    expect(getByText("INV-2604")).toBeInTheDocument();
    expect(queryByText("INV-2601")).not.toBeInTheDocument();
  });
});
