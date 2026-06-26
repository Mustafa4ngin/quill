import { beforeEach, describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { ClientForm } from "./ClientForm";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("ClientForm", () => {
  it("blocks an empty name", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const { getByRole, getByText } = renderApp(
      <ClientForm onCancel={() => undefined} onSubmit={onSubmit} />,
    );
    await user.click(getByRole("button", { name: "Add client" }));
    expect(getByText("Name is required")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits a complete client", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const { getByLabelText, getByRole } = renderApp(
      <ClientForm onCancel={() => undefined} onSubmit={onSubmit} />,
    );
    await user.type(getByLabelText("Name"), "Ivo Kranj");
    await user.type(getByLabelText("Email"), "ivo@kranj.si");
    await user.click(getByRole("button", { name: "Add client" }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Ivo Kranj", email: "ivo@kranj.si" }),
    );
  });
});
