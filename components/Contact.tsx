"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import LogoIcon from "@/components/LogoIcon";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/siteConfig";

type Status = "idle" | "sending" | "success" | "error" | "mailto";

const contactItems = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: <Mail className="h-[1.15rem] w-[1.15rem] text-mint" />,
  },
  {
    label: "WhatsApp",
    value: siteConfig.whatsappIntl,
    href: siteConfig.whatsappHref,
    icon: <LogoIcon slug="whatsapp" className="h-[1.15rem] w-[1.15rem]" />,
  },
  {
    label: "Phone",
    value: siteConfig.phoneIntl,
    href: siteConfig.phoneHref,
    icon: <Phone className="h-[1.15rem] w-[1.15rem] text-sky" />,
  },
  {
    label: "Location",
    value: `${siteConfig.location} · Remote friendly`,
    href: undefined,
    icon: <MapPin className="h-[1.15rem] w-[1.15rem] text-violet" />,
  },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("botcheck")) {
      return;
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Please fill in your name, email and message.");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      const mailSubject = encodeURIComponent(subject || `Portfolio enquiry from ${name}`);
      const mailBody = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:${siteConfig.email}?subject=${mailSubject}&body=${mailBody}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject: subject || `Portfolio enquiry from ${name}`,
          message,
          from_name: "Duke Portfolio",
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong. Please try again.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Could not send the message. Please email me directly instead.",
      );
    }
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <Reveal>
          <div className="glass relative overflow-hidden p-6 sm:p-9 lg:p-12">
            <div
              className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.22),transparent_65%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.2),transparent_65%)]"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div>
                <span className="eyebrow">Let&apos;s Connect</span>
                <h2 className="section-title mt-4">
                  Have a project in mind?{" "}
                  <span className="text-gradient">
                    Let&apos;s build something reliable.
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-[0.96rem] leading-relaxed text-[var(--muted)]">
                  I&apos;m open to DevOps, cloud and platform engineering roles,
                  freelance automation work and collaborations. Tell me what
                  you&apos;re building — I usually reply within a day.
                </p>

                <div className="mt-7 grid gap-2.5">
                  {contactItems.map((item) => {
                    const inner = (
                      <>
                        <span className="icon-tile !h-10 !w-10 !rounded-xl">
                          {item.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="mono-label block !text-[0.56rem]">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[0.86rem] font-medium text-[var(--text)]">
                            {item.value}
                          </span>
                        </span>
                      </>
                    );
                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                        className="glass-soft flex items-center gap-3 p-3 transition-colors hover:border-mint/30 hover:bg-white/[0.05]"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div
                        key={item.label}
                        className="glass-soft flex items-center gap-3 p-3"
                      >
                        {inner}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost !px-4 !py-2.5 !text-[0.8rem]"
                  >
                    <LogoIcon slug="github" colored={false} className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost !px-4 !py-2.5 !text-[0.8rem]"
                  >
                    <LogoIcon slug="linkedin" colored={false} className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="glass-soft relative grid gap-4 !rounded-3xl p-5 sm:p-7"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="field-label">
                      Your name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ada Lovelace"
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">
                      Your email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="field-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="field-label">
                    What&apos;s it about?
                  </label>
                  <select id="subject" name="subject" className="field-input" defaultValue="Role opportunity">
                    <option>Role opportunity</option>
                    <option>Freelance / contract project</option>
                    <option>Cloud / DevOps consulting</option>
                    <option>Collaboration or community</option>
                    <option>Something else</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the project, team or problem you're solving…"
                    className="field-input resize-y"
                  />
                </div>

                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary w-full !py-3.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                {status === "success" ? (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-xl border border-mint/25 bg-mint/10 px-3.5 py-3 text-[0.82rem] text-[#c8f7ee]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    Message sent! Thanks for reaching out — I&apos;ll get back to
                    you soon.
                  </p>
                ) : null}

                {status === "mailto" ? (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-xl border border-sky/25 bg-sky/10 px-3.5 py-3 text-[0.82rem] text-[#cfe6ff]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                    Opening your email app with the message pre-filled. You can
                    also email me directly at{" "}
                    <a href={`mailto:${siteConfig.email}`} className="underline">
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                ) : null}

                {status === "error" ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-400/25 bg-rose-400/10 px-3.5 py-3 text-[0.82rem] text-[#ffd4e5]"
                  >
                    {error ||
                      "Could not send the message. Please email me directly instead."}
                  </p>
                ) : null}

                <p className="text-center font-mono text-[0.62rem] text-[var(--muted)]">
                  Your details are only used to reply to your message.
                </p>
              </form>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="link-arrow">
              github.com/{siteConfig.githubUser}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="link-arrow">
              linkedin.com/in/duke-attah
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
