import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { sendViaEmailJs } from "@/lib/emailjs";
import { links, profile } from "@/lib/site-content";

import { ExternalBracket, Marker, Reveal } from "./primitives";

type Field = "name" | "email" | "message";
const fieldClass =
  "rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-signal focus-visible:ring-0 dark:bg-transparent";

export function ContactSection() {
  const [values, setValues] = useState({ name: "", email: "", message: "", trap: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({
    // Saves the message, then also emails it through EmailJS. A filled hidden field is a bot: saved, not emailed.
    mutationFn: async (input: ContactInput) => {
      const res = await send({ data: input });
      if (res.ok && !input.trap) {
        // The message is already saved, so an EmailJS failure does not lose it.
        await sendViaEmailJs(input).catch((err: unknown) => console.error("EmailJS send failed", err));
      }
      return res;
    },
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues({ name: "", email: "", message: "", trap: "" });
      }
    },
  });
  const failed = mutation.isError || mutation.data?.ok === false;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  const set = (key: Field | "trap") => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-12 border-t border-border pt-6 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          <p className="caption flex items-center gap-3 text-muted-foreground">
            <Marker className="text-foreground" />
            06 / Contact
          </p>
          <h2 className="display-xl mt-8">
            Let's
            <br />
            connect
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Open to opportunities, collaboration and conversations about data and AI engineering.
          </p>
          <dl className="mt-10 max-w-sm">
            <div className="border-t border-border py-3">
              <dt className="caption text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-signal">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="border-t border-border py-3">
              <dt className="caption text-muted-foreground">Phone</dt>
              <dd className="mt-1">
                <a href={profile.phoneHref} className="transition-colors hover:text-signal">
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div className="border-y border-border py-3">
              <dt className="caption text-muted-foreground">Location</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-x-5">
            <ExternalBracket href={links.linkedin} label="LinkedIn" />
            <ExternalBracket href={links.github} label="GitHub" />
          </div>
        </Reveal>

        <Reveal delay={100} className="md:col-span-6 md:col-start-7">
          {sent ? (
            <div role="status" className="border border-signal/60 p-8">
              <p className="caption text-signal">Message sent</p>
              <p className="mt-4 text-2xl font-medium uppercase tracking-tight">Thanks for reaching out.</p>
              <p className="mt-3 text-muted-foreground">Your message has been delivered to Somil.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="caption mt-6 py-1 text-foreground transition-colors hover:text-signal"
              >
                [ Send another message ]
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-8">
              <div className="grid gap-2">
                <Label htmlFor="contact-name" className="caption text-muted-foreground">
                  Name
                </Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={set("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="text-sm text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contact-email" className="caption text-muted-foreground">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  value={values.email}
                  onChange={set("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="text-sm text-destructive">
                    {errors.email}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contact-message" className="caption text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={2000}
                  value={values.message}
                  onChange={set("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={fieldClass}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="text-sm text-destructive">
                    {errors.message}
                  </p>
                ) : null}
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.trap}
                  onChange={set("trap")}
                />
              </div>
              {failed ? (
                <p role="alert" className="text-sm text-destructive">
                  Your message could not be sent. Please try again, or email {profile.email} directly.
                </p>
              ) : null}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="caption bg-paper px-5 py-3 text-ink transition-colors hover:bg-foreground disabled:opacity-60"
                >
                  {mutation.isPending ? "Sending…" : "Send message"}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="caption py-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  [ Or email directly ]
                </a>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
