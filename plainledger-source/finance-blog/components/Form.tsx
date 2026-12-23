"use client";
import { useState, type FormEvent } from "react";

export default function Form({ kind }: { kind: "newsletter" | "contact" }) {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; message?: string }>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true });
    try {
      const res = await fetch(`/api/${kind}`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      setState({ ok: res.ok, message: data.message });
      if (res.ok) form.reset();
    } catch {
      setState({ ok: false, message: "Network error. Please try again." });
    }
  }

  return (
    <form onSubmit={submit} className="max-w-xl space-y-3">
      {kind === "contact" && (
        <label className="block">Name<input name="name" required maxLength={100} className="field" /></label>
      )}
      <label className="block">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className="field" /></label>
      {kind === "contact" && (
        <label className="block">Message<textarea name="message" required minLength={10} maxLength={4000} rows={6} className="field" /></label>
      )}
      {/* Honeypot: hidden from people, tempting to bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <button className="btn" disabled={state.busy}>{state.busy ? "Sending…" : kind === "newsletter" ? "Subscribe" : "Send message"}</button>
      <p role="status" className={state.ok ? "text-emerald" : "text-red-700"}>{state.message}</p>
    </form>
  );
}
