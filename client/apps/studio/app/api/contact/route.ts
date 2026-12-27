import { ENQUIRY_TYPES, SITE } from "@/constants/site";
import { sendMail } from "./smtp";
import { enquiryEmail } from "./template";
import { CONTACT_LIMITS, validateContact } from "./validate";

const field = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(400, "Invalid request.");

  // Hidden tickbox that people never see and autofill does not tick. Bots do, so pretend it worked.
  if (body.botcheck === true) {
    console.warn("Contact form: spam trap ticked, nothing sent.");
    return reply(200);
  }

  const fullName = field(body.fullName, CONTACT_LIMITS.fullName).replace(/\s+/g, " ");
  const email = field(body.email, CONTACT_LIMITS.email);
  const companyName = field(body.companyName, CONTACT_LIMITS.companyName).replace(/\s+/g, " ");
  const message = field(body.message, CONTACT_LIMITS.message);
  const enquiryType = field(body.enquiryType, 50);

  const [invalid] = Object.values(
    validateContact({
      fullName,
      email,
      companyName,
      enquiryType,
      agreedToPolicy: body.agreedToPolicy === true,
    })
  );
  if (invalid) return reply(400, invalid);

  // validateContact() has already checked that the type exists
  const enquiry = ENQUIRY_TYPES.find((type) => type.value === enquiryType)!.label;

  const { SMTP_PASS, SMTP_HOST, SMTP_PORT, SMTP_USER } = process.env;
  if (!SMTP_PASS) {
    console.error("Contact form: SMTP_PASS is not set, so no email can be sent.");
    return reply(503, "The form is unavailable right now.");
  }

  try {
    await sendMail({
      host: SMTP_HOST || "smtp.hostinger.com",
      port: Number(SMTP_PORT) || 465,
      user: SMTP_USER || SITE.email,
      pass: SMTP_PASS,
      to: SITE.email,
      replyTo: email,
      subject: `Website enquiry from ${fullName.slice(0, 60)} (${companyName.slice(0, 60)})`,
      ...enquiryEmail({ fullName, email, companyName, enquiry, message }),
    });
  } catch (error) {
    console.error("Contact form: sending failed.", error instanceof Error ? error.message : error);
    return reply(502, "Your message could not be sent.");
  }

  console.log("Contact form: enquiry accepted by the mail server.");
  return reply(200);
}
