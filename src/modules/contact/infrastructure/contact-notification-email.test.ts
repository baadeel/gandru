import { describe, expect, it } from "vitest";
import type { ContactMessage } from "../domain/contact-message";
import { buildContactNotificationEmail } from "./contact-notification-email";

const message: ContactMessage = {
  id: "msg-1",
  receivedAt: "2026-11-21T10:00:00.000Z",
  name: "Ana <b>Pérez</b>",
  phone: "600 123 456",
  email: "ana@example.com",
  municipality: "La Laguna & Tegueste",
  workType: "legalizacion",
  message: "Línea 1\n<script>alert(\"x\")</script> 'hola'",
};

const options = {
  workTypeLabel: (value: string) => (value === "legalizacion" ? "Legalización" : value),
  formatReceivedAt: () => "21 de noviembre de 2026, 10:00",
};

describe("buildContactNotificationEmail", () => {
  it("puts the name and the work type label in the Spanish subject", () => {
    const email = buildContactNotificationEmail(message, options);

    expect(email.subject).toBe("Nueva consulta web: Ana <b>Pérez</b> · Legalización");
  });

  it("keeps the subject on one line", () => {
    const email = buildContactNotificationEmail({ ...message, name: "Ana\r\nBcc: x@example.com" }, options);

    expect(email.subject).toBe("Nueva consulta web: Ana Bcc: x@example.com · Legalización");
  });

  it("escapes every value in the HTML body", () => {
    const { html } = buildContactNotificationEmail(message, options);

    expect(html).toContain("Ana &lt;b&gt;Pérez&lt;/b&gt;");
    expect(html).toContain("La Laguna &amp; Tegueste");
    expect(html).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &#39;hola&#39;");
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<b>Pérez");
  });

  it("lists every field, keeping the message line breaks", () => {
    const { html, text } = buildContactNotificationEmail(message, options);

    for (const label of ["Nombre", "Teléfono", "Email", "Municipio", "Tipo de trabajo", "Mensaje"]) {
      expect(html).toContain(label);
      expect(text).toContain(label);
    }
    expect(html).toContain("600 123 456");
    expect(html).toContain("ana@example.com");
    expect(html).toContain("Legalización");
    expect(html).toContain("white-space: pre-wrap");
    expect(text).toContain("Línea 1\n<script>");
    expect(text).toContain("21 de noviembre de 2026, 10:00");
  });

  it("marks missing optional fields instead of leaving them blank", () => {
    const { html, text } = buildContactNotificationEmail({ ...message, email: undefined, municipality: undefined }, options);

    expect(html).toContain("No indicado");
    expect(text).toContain("Email: No indicado");
    expect(text).toContain("Municipio: No indicado");
  });
});
