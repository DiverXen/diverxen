import tls from "node:tls";

// Small SMTP-over-TLS client for one plain-text message, so the site needs no mail package.
export interface Mail {
  host: string;
  port: number;
  user: string;
  pass: string;
  to: string;
  /** Must already be validated: it is written into a header. */
  replyTo: string;
  subject: string;
  text: string;
}

const b64 = (value: string) => Buffer.from(value, "utf8").toString("base64");

// Spam filters score needless base64 higher, so it is used only where it is required.
const header = (value: string) => (/^[\x20-\x7e]*$/.test(value) ? value : `=?UTF-8?B?${b64(value)}?=`);

/** Quoted-printable: plain text stays readable, everything else (including control characters) is escaped. */
function quotedPrintable(text: string) {
  return text
    .split(/\r\n|\r|\n/)
    .map((line) => {
      const bytes = Buffer.from(line, "utf8");
      let out = "";
      let width = 0;
      bytes.forEach((byte, i) => {
        const isSpace = byte === 32 || byte === 9;
        const plain = (byte > 32 && byte < 127 && byte !== 61) || (isSpace && i < bytes.length - 1);
        const token = plain ? String.fromCharCode(byte) : `=${byte.toString(16).toUpperCase().padStart(2, "0")}`;
        if (width + token.length > 75) {
          out += "=\r\n";
          width = 0;
        }
        out += token;
        width += token.length;
      });
      return out;
    })
    .join("\r\n");
}

export function sendMail(mail: Mail): Promise<void> {
  const message = [
    `From: Diverxen website <${mail.user}>`,
    `To: <${mail.to}>`,
    `Reply-To: <${mail.replyTo}>`,
    `Subject: ${header(mail.subject)}`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    `Message-ID: <${crypto.randomUUID()}@diverxen.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    // SMTP reads a lone "." as the end of the message, so leading dots are doubled
    quotedPrintable(mail.text).replace(/^\./gm, ".."),
  ].join("\r\n");

  // [reply code expected from the server, command to send once it arrives]
  const steps: [number, string][] = [
    [220, "EHLO diverxen.com"],
    [250, "AUTH LOGIN"],
    [334, b64(mail.user)],
    [334, b64(mail.pass)],
    [235, `MAIL FROM:<${mail.user}>`],
    [250, `RCPT TO:<${mail.to}>`],
    [250, "DATA"],
    [354, `${message}\r\n.`],
    [250, "QUIT"],
  ];

  return new Promise((resolve, reject) => {
    const socket = tls.connect({ host: mail.host, port: mail.port, servername: mail.host });
    let buffer = "";
    let step = 0;

    const fail = (error: Error) => {
      socket.destroy();
      reject(error);
    };

    socket.setTimeout(10_000, () => fail(new Error("SMTP timeout")));
    socket.on("error", fail);
    socket.on("close", () => reject(new Error("SMTP connection closed early")));
    socket.on("data", (chunk) => {
      buffer += chunk.toString();
      // A reply is complete at a line with a space after the code ("250 OK", not "250-...").
      const reply = buffer.match(/^(\d{3}) .*\r\n/m);
      if (!reply) return;
      buffer = "";

      const [expected, command] = steps[step++];
      if (Number(reply[1]) !== expected) {
        fail(new Error(`SMTP step ${step} failed with code ${reply[1]}`));
        return;
      }
      socket.write(`${command}\r\n`);
      if (step === steps.length) {
        socket.end();
        resolve();
      }
    });
  });
}
