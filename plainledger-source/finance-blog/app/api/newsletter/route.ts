import { handleForm } from "@/lib/forms";

export const POST = (req: Request) =>
  handleForm(req, process.env.NEWSLETTER_WEBHOOK_URL, ["email"], "Thanks. Your signup was received.");
