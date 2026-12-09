import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import en from "@/i18n/dictionaries/en";
import type { ContactState, sendContactMessage } from "@/actions/contact";
import ContactForm from "./ContactForm";

const t = en.contact.form;

describe("ContactForm", () => {
  it("submits the fields to the action and shows success", async () => {
    const user = userEvent.setup();
    const action = vi.fn<typeof sendContactMessage>().mockResolvedValue({ status: "success" });
    render(<ContactForm t={t} action={action} />);

    await user.type(screen.getByLabelText(t.name), "Ana");
    await user.type(screen.getByLabelText(t.email), "ana@example.com");
    await user.type(screen.getByLabelText(t.message), "Hello there, nice site!");
    await user.click(screen.getByRole("button", { name: t.send }));

    const data = action.mock.calls[0][1] as FormData;
    expect(data.get("email")).toBe("ana@example.com");
    expect(Number(data.get("startedAt"))).toBeGreaterThan(0);
    expect(await screen.findByText(t.success)).toBeInTheDocument();
  });

  it("shows field errors and keeps what the user typed", async () => {
    const user = userEvent.setup();
    const action = vi.fn(async (): Promise<ContactState> => ({
      status: "error",
      fieldErrors: { email: true },
      values: { name: "Ana", email: "bad", message: "Hello there, nice site!" },
    }));
    render(<ContactForm t={t} action={action} />);
    await user.click(screen.getByRole("button", { name: t.send }));

    const email = await screen.findByLabelText(t.email);
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAccessibleDescription(t.errors.email);
    expect(email).toHaveValue("bad");
    expect(screen.getByLabelText(t.name)).toHaveValue("Ana");
  });

  it("shows a generic error when sending fails", async () => {
    const user = userEvent.setup();
    render(<ContactForm t={t} action={async () => ({ status: "error" })} />);
    await user.click(screen.getByRole("button", { name: t.send }));
    expect(await screen.findByText(t.errors.generic)).toBeInTheDocument();
  });
});
