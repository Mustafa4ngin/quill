import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Settings } from "./Settings";
import { useDesk } from "../store";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Settings", () => {
  it("saves the studio name", async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByRole } = renderApp(<Settings />);
    const studio = getByLabelText("Studio");
    await user.clear(studio);
    await user.type(studio, "North Room");
    await user.click(getByRole("button", { name: "Save" }));
    expect(useDesk.getState().profile.studio).toBe("North Room");
  });
});
