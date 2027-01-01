"use client";

import { useState, type FormEvent } from "react";
import {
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
    icon: <Mail className="h-[1.05rem] w-[1.05rem]" />,
  },
  {
    label: "Phone",
    value: siteConfig.phoneIntl,
    href: siteConfig.phoneHref,
    icon: <Phone className="h-[1.05rem] w-[1.05rem]" />,
  },
  {
    label: "Location",
    value: `${siteConfig.location} · Remote friendly`,
    href: undefined,
    icon: <MapPin className="h-[1.05rem] w-[1.05rem]" />,
  },
  {
    label: "WhatsApp",
    value: siteConfig.whatsappIntl,
    href: siteConfig.whatsappHref,
    icon: <LogoIcon slug="whatsapp" className="h-[1.05rem] w-[1.05rem]" />,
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
      const mailSubject = encodeURIComponent(
        subject || `Portfolio enquiry from ${name}`,
      );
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
    <section id="contact" className="home-section contact-section">
      <div className="container-x">
        <div className="contact-wrap">
          <div className="contact-orb" aria-hidden="true">
            <div className="contact-orb-inner" />
          </div>

          <Reveal>
            <div className="glass contact-panel">
              <div className="contact-grid">
                <div>
                  <span className="eyebrow">Let&apos;s Connect</span>
                  <h2 className="section-title mt-3">
                    Have a project in mind? Let&apos;s create something amazing
                    together.
                  </h2>

                  <div className="contact-rows">
                    {contactItems.map((item) => {
                      const inner = (
                        <>
                          <span className="contact-row-icon">{item.icon}</span>
                          <span className="contact-row-value">{item.value}</span>
                        </>
                      );
                      return item.href ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http") ? "noreferrer" : undefined
                          }
                          aria-label={`${item.label}: ${item.value}`}
                          className="contact-row"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div key={item.label} className="contact-row">
                          {inner}
                        </div>
                      );
                    })}
                  </div>

                  <div className="contact-socials">
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <LogoIcon
                        slug="github"
                        colored={false}
                        className="h-4 w-4"
                      />
                      GitHub
                    </a>
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <LogoIcon
                        slug="linkedin"
                        colored={false}
                        className="h-4 w-4"
                      />
                      LinkedIn
                    </a>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="contact-form-card"
                  noValidate
                >
                  <div className="grid gap-[0.66rem] sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your Name"
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="sr-only">
                        Your email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Your Email"
                        className="field-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="sr-only">
                      What&apos;s it about?
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="field-input field-select"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Your Project
                      </option>
                      <option value="Role opportunity">Role opportunity</option>
                      <option value="Freelance / contract project">
                        Freelance / contract project
                      </option>
                      <option value="Cloud / DevOps consulting">
                        Cloud / DevOps consulting
                      </option>
                      <option value="Collaboration or community">
                        Collaboration or community
                      </option>
                      <option value="Something else">Something else</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="sr-only">
                      Your message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Your Message"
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
                    className="btn btn-primary mt-0.5 w-full !py-3.5 disabled:cursor-not-allowed disabled:opacity-70"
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
                      className="flex items-start gap-2 rounded-xl border border-emerald-300/60 bg-emerald-50/80 px-3.5 py-3 text-[0.8rem] text-[#0f6b55]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      Message sent! Thanks for reaching out — I&apos;ll get back
                      to you soon.
                    </p>
                  ) : null}

                  {status === "mailto" ? (
                    <p
                      role="status"
                      className="flex items-start gap-2 rounded-xl border border-sky-300/60 bg-sky-50/80 px-3.5 py-3 text-[0.8rem] text-[#1e4f9c]"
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
                      className="rounded-xl border border-rose-300/60 bg-rose-50/80 px-3.5 py-3 text-[0.8rem] text-[#9f2f57]"
                    >
                      {error ||
                        "Could not send the message. Please email me directly instead."}
                    </p>
                  ) : null}

                  <p className="text-center text-[0.66rem] text-[var(--muted)]">
                    Your details are only used to reply to your message.
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
