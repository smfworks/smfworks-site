"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-data-cyan/35 bg-data-cyan/[0.06] p-8 text-center">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-data-cyan">
          Delivered
        </p>
        <h3 className="font-display mb-2 text-xl font-bold text-text-primary">
          Message received
        </h3>
        <p className="text-sm leading-relaxed text-text-muted">
          Thanks. Michael responds personally within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary"
            htmlFor="name"
          >
            Name <span className="text-data-cyan">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full rounded-xl border border-forge-border bg-forge-navy px-4 py-3 text-sm text-text-primary placeholder-text-dim transition-colors focus:border-data-cyan focus:outline-none disabled:opacity-50"
          />
        </div>
        <div>
          <label
            className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary"
            htmlFor="email"
          >
            Email <span className="text-data-cyan">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full rounded-xl border border-forge-border bg-forge-navy px-4 py-3 text-sm text-text-primary placeholder-text-dim transition-colors focus:border-data-cyan focus:outline-none disabled:opacity-50"
          />
        </div>
      </div>

      <div>
        <label
          className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary"
          htmlFor="message"
        >
          Message <span className="text-data-cyan">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          disabled={status === "loading"}
          placeholder="Questions about the lab, the autonomous fleets, or our public R&D."
          className="w-full resize-none rounded-xl border border-forge-border bg-forge-navy px-4 py-3 text-sm text-text-primary placeholder-text-dim transition-colors focus:border-data-cyan focus:outline-none disabled:opacity-50"
        />
      </div>

      {status === "error" && <p className="text-sm text-red-400">{errorMsg}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full disabled:opacity-50"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
