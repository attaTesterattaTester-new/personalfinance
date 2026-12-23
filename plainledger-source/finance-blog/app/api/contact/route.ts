import { handleForm } from "@/lib/forms";

export const POST = (req: Request) =>
  handleForm(req, process.env.CONTACT_WEBHOOK_URL, ["name", "email", "message"], "Thanks. Your message was sent.");
