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

export function sendMail(mail: Mail): Promise<void> {
  const message = [
    `From: Diverxen website <${mail.user}>`,
    `To: <${mail.to}>`,
    `Reply-To: <${mail.replyTo}>`,
    `Subject: =?UTF-8?B?${b64(mail.subject)}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@diverxen.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    // base64 lines can never start with ".", so no dot-stuffing is needed
    b64(mail.text).replace(/.{76}/g, "$&\r\n"),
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
