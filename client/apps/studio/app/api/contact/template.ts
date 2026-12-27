import { SITE } from "@/constants/site";

export interface Enquiry {
  fullName: string;
  email: string;
  companyName: string;
  enquiry: string;
  message: string;
}

// Everything a visitor typed is escaped before it goes into the HTML.
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const FONT = "font-family:Outfit,'Helvetica Neue',Arial,sans-serif;";

const row = (label: string, value: string) => `
  <tr>
    <td style="${FONT}padding:14px 0;border-bottom:1px solid #EAEAE6;font-size:13px;color:#8E8E93;width:110px;vertical-align:top;">${label}</td>
    <td style="${FONT}padding:14px 0;border-bottom:1px solid #EAEAE6;font-size:16px;color:#10100E;word-break:break-word;">${value}</td>
  </tr>`;

/** The email the team receives. Tables and inline styles, because mail apps ignore most CSS. */
export function enquiryEmail({ fullName, email, companyName, enquiry, message }: Enquiry) {
  const firstName = fullName.split(" ")[0];
  const mailto = `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}?subject=${encodeURIComponent("Your enquiry to Diverxen")}`;

  const text = [
    "NEW WEBSITE ENQUIRY",
    "",
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Company: ${companyName}`,
    `Enquiry: ${enquiry}`,
    "",
    "Message:",
    message || "(no message)",
    "",
    `Sent from the contact form on ${SITE.url}`,
  ].join("\n");

  const messageHtml = message
    ? escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>")
    : '<span style="color:#8E8E93;">No message was written.</span>';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>New website enquiry</title>
</head>
<body style="margin:0;padding:0;background:#F2F2EF;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2F2EF;">
  <tr>
    <td align="center" style="padding:28px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:20px;overflow:hidden;">
        <tr>
          <td align="center" bgcolor="#10100E" style="background:#10100E;padding:28px 24px 22px;">
            <img src="${SITE.url}/images/email-logo.png" width="180" height="50" alt="diverxen." style="display:block;border:0;${FONT}font-size:28px;font-weight:700;color:#FFFFFF;">
          </td>
        </tr>
        <tr><td bgcolor="#EE0000" style="background:#EE0000;height:4px;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr>
          <td style="padding:36px 32px 8px;">
            <h1 style="${FONT}margin:0;font-size:30px;line-height:1.1;letter-spacing:-1px;color:#10100E;">New website enquiry<span style="color:#EE0000;">.</span></h1>
            <p style="${FONT}margin:10px 0 0;font-size:15px;line-height:1.5;color:#5A5A5A;">${escapeHtml(fullName)} from ${escapeHtml(companyName)} sent this from the contact form.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 32px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${row("Name", escapeHtml(fullName))}
              ${row("Email", `<a href="${mailto}" style="color:#EE0000;text-decoration:none;">${escapeHtml(email)}</a>`)}
              ${row("Company", escapeHtml(companyName))}
              ${row("Enquiry", escapeHtml(enquiry))}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 32px 0;">
            <p style="${FONT}margin:0 0 8px;font-size:13px;color:#8E8E93;">Message</p>
            <div style="${FONT}background:#F6F6F3;border-left:4px solid #EE0000;border-radius:8px;padding:16px 18px;font-size:15px;line-height:1.6;color:#10100E;word-break:break-word;">${messageHtml}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px 36px;">
            <a href="${mailto}" style="${FONT}display:inline-block;background:#EE0000;color:#FFFFFF;text-decoration:none;font-size:16px;font-weight:600;padding:13px 28px;border-radius:999px;">Reply to ${escapeHtml(firstName)}</a>
          </td>
        </tr>
        <tr>
          <td align="center" bgcolor="#10100E" style="background:#10100E;padding:22px 24px;">
            <p style="${FONT}margin:0;font-size:14px;color:#FFFFFF;">Discover. Differentiate. Deliver<span style="color:#EE0000;">.</span></p>
            <p style="${FONT}margin:8px 0 0;font-size:12px;"><a href="${SITE.url}" style="color:#8E8E93;text-decoration:none;">www.diverxen.com</a></p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  return { text, html };
}
