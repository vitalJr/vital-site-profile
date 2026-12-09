import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { profile } from "@/data/profile";
import { sendContactMessage } from "./contact";

const form = (fields: Record<string, string>) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  return fd;
};
const valid = {
  name: "Ana Silva",
  email: "ana@example.com",
  message: "Hello! I would like to talk about a role.",
  startedAt: String(Date.now() - 10_000),
};

describe("sendContactMessage", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubGlobal("fetch", fetchMock.mockResolvedValue(new Response("{}", { status: 200 })));
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    fetchMock.mockReset();
  });

  it("sends a valid message to the site owner via Resend", async () => {
    const state = await sendContactMessage({ status: "idle" }, form(valid));
    expect(state).toEqual({ status: "success" });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer test-key");
    const body = JSON.parse(init.body);
    expect(body.to).toEqual([profile.email]);
    expect(body.reply_to).toBe(valid.email);
  });

  it("returns field errors and the typed values when invalid", async () => {
    const state = await sendContactMessage({ status: "idle" }, form({ ...valid, email: "nope", message: "hi" }));
    expect(state).toEqual({
      status: "error",
      fieldErrors: { email: true, message: true },
      values: { name: valid.name, email: "nope", message: "hi" },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("silently drops bots (honeypot or instant submit)", async () => {
    expect(await sendContactMessage({ status: "idle" }, form({ ...valid, company: "spam" }))).toEqual({
      status: "success",
    });
    expect(await sendContactMessage({ status: "idle" }, form({ ...valid, startedAt: String(Date.now()) }))).toEqual({
      status: "success",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports an error when the provider fails or is not configured", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 }));
    expect((await sendContactMessage({ status: "idle" }, form(valid))).status).toBe("error");

    vi.stubEnv("RESEND_API_KEY", "");
    expect((await sendContactMessage({ status: "idle" }, form(valid))).status).toBe("error");
  });
});
