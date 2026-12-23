"use client";

import { useId, useState } from "react";
import { gaEvent } from "@/components/GoogleAds";

type Status = "idle" | "loading" | "success" | "error";

export default function AdaScanForm() {
  // useId keeps input ids unique - this form renders twice on the page.
  const uid = useId();
  const urlId = `ada-store-url-${uid}`;
  const emailId = `ada-work-email-${uid}`;
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState(""); // honeypot - humans never see/fill this

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/ada-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, email, source: "ada_landing", company_website: trap }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong - email hello@truzot.com");
        return;
      }
      setStatus("success");
      gaEvent("generate_lead", { method: "ada_scan_form", source: "ada_landing" });
    } catch {
      setStatus("error");
      setMessage("Network error - email hello@truzot.com and we'll scan it manually.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border border-[#65a30d]/50 bg-[#a3e635]/10 rounded-xl px-6 py-5 text-left max-w-xl mx-auto"
      >
        <p className="font-semibold text-[#a3e635] mb-1">Request received.</p>
        <p className="text-sm text-[#a1a1aa]">
          We'll scan {url.includes(".") ? url : `https://${url}`} and send your
          plain-English WCAG report within 24 hours. Check your inbox - and
          yes, the report is really yours even if you never reply.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl mx-auto text-left" noValidate={false}>
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${emailId}-hp`}>Company website</label>
        <input
          id={`${emailId}-hp`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={urlId} className="block text-sm text-[#a1a1aa] mb-1.5">
            Store URL
          </label>
          <input
            id={urlId}
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourstore.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            aria-required="true"
            className="w-full bg-[#141414] border border-[#27272a] rounded-lg px-4 py-3 text-[#fafafa] placeholder-[#a1a1aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
          />
        </div>
        <div>
          <label htmlFor={emailId} className="block text-sm text-[#a1a1aa] mb-1.5">
            Work email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@yourstore.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-required="true"
            className="w-full bg-[#141414] border border-[#27272a] rounded-lg px-4 py-3 text-[#fafafa] placeholder-[#a1a1aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
          />
        </div>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-[#f87171] mt-3">{message}</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-4 w-full sm:w-auto bg-[#a3e635] text-[#0a0a0a] font-semibold px-8 py-3.5 rounded-xl hover:bg-[#65a30d] transition-colors disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
      >
        {status === "loading" ? "Submitting…" : "Get Free ADA Scan →"}
      </button>
      <p className="text-xs text-[#a1a1aa] mt-3">
        Delivered in &lt;24 hours · No store access needed · No spam
      </p>
    </form>
  );
}
