import type { ContactInput } from "./contact";

// EmailJS identifiers. These are public by design: EmailJS sends from the visitor's browser.
export const emailJsConfig = {
  serviceId: "service_qjs6n2l",
  templateId: "template_87h9do3",
  publicKey: "Zd2xxVZiWi92wpbrV",
};

// The template may use any of EmailJS's common variable names, so each value is sent under all of them.
export function emailJsParams({ name, email, message }: Pick<ContactInput, "name" | "email" | "message">) {
  return {
    name,
    from_name: name,
    user_name: name,
    email,
    from_email: email,
    user_email: email,
    reply_to: email,
    message,
    title: "Portfolio contact form",
    subject: "New message from your portfolio contact form",
    time: new Date().toLocaleString(),
  };
}

export async function sendViaEmailJs(input: Pick<ContactInput, "name" | "email" | "message">) {
  const { default: emailjs } = await import("@emailjs/browser");
  await emailjs.send(emailJsConfig.serviceId, emailJsConfig.templateId, emailJsParams(input), {
    publicKey: emailJsConfig.publicKey,
  });
}
