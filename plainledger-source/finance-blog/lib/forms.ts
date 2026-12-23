const hits = new Map<string, number[]>();

const reply = (message: string, status = 200) => Response.json({ message }, { status });

/**
 * Validates a form post and forwards it to your provider's webhook.
 * The rate limit is per server instance (best effort, not a full spam defense).
 */
export async function handleForm(req: Request, webhook: string | undefined, fields: string[], success: string) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 5) return reply("Too many attempts. Please wait a minute.", 429);
  hits.set(ip, [...recent, now]);

  const data = await req.json().catch(() => null);
  if (!data || typeof data !== "object") return reply("Invalid request.", 400);
  if (data.website) return reply(success);

  const clean: Record<string, string> = {};
  for (const f of fields) {
    const v = typeof data[f] === "string" ? data[f].trim() : "";
    if (!v || v.length > (f === "message" ? 4000 : 200)) return reply(`Please check the ${f} field.`, 400);
    clean[f] = v;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) return reply("Please enter a valid email address.", 400);

  if (!webhook) return reply("This form is not connected yet, so nothing was sent.", 503);
  try {
    const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(clean), signal: AbortSignal.timeout(8000) });
    return res.ok ? reply(success) : reply("We couldn't send that. Please try again later.", 502);
  } catch {
    return reply("We couldn't send that. Please try again later.", 502);
  }
}
