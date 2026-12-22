import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

describe("contact form rules", () => {
  it("accepts a name, a valid email and a message", () => {
    const r = contactSchema.safeParse({ name: " Asha ", email: "asha@example.com", message: "Hello" });
    expect(r.success).toBe(true);
    expect(r.success && r.data.name).toBe("Asha");
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ name: "Asha", email: "not-an-email", message: "Hello" }).success).toBe(false);
  });

  it("rejects an empty name or message", () => {
    expect(contactSchema.safeParse({ name: "  ", email: "a@b.co", message: "Hello" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Asha", email: "a@b.co", message: "   " }).success).toBe(false);
  });
});
