const prisma = require("../services/db");

const { sendEmailViaResend, MAIL_TO, TEST_EMAIL_RECIPIENT } = require("../services/emailService");
const { sanitizeText, sanitizeSingleLine, isValidEmail, isTestEmail } = require("../utils/validation");
const {
  getInternalContactText,
  getInternalContactHtml,
  getContactAutoReplyText,
  getContactAutoReplyHtml,
} = require("../emails/templates");

async function sendCustomerConfirmationEmail(name, email) {
  await sendEmailViaResend({
    to: email,
    subject: "Wir haben deine Nachricht erhalten",
    text: getContactAutoReplyText(name),
    html: getContactAutoReplyHtml(name),
  });
}

async function handleContact(req, res) {
  const name = sanitizeSingleLine(req.body?.name, 120);
  const email = sanitizeSingleLine(req.body?.email, 180);
  const message = sanitizeText(req.body?.message, 4000);
  const location = sanitizeSingleLine(req.body?.location, 250);
  const coordinates = sanitizeSingleLine(req.body?.coordinates, 120);
  const datenschutz = Boolean(req.body?.datenschutz);

  console.log("[contact] request received", {
    hasName: Boolean(name),
    hasEmail: Boolean(email),
    hasMessage: Boolean(message),
    datenschutz,
  });

  if (!name || !email || !message) {
    console.warn("[contact] validation failed: missing required fields");
    return res.status(400).json({ error: "Bitte Name, E-Mail und Nachricht ausfüllen." });
  }

  if (!datenschutz) {
    console.warn("[contact] validation failed: datenschutz not confirmed");
    return res.status(400).json({ error: "Datenschutz muss bestätigt werden." });
  }

  if (!isValidEmail(email)) {
    console.warn("[contact] validation failed: invalid email");
    return res.status(400).json({ error: "Bitte eine gültige E-Mail-Adresse eingeben." });
  }

  if (!MAIL_TO) {
    console.error("[contact] MAIL_TO is not configured");
    return res.status(500).json({ error: "Mail-Empfänger ist nicht konfiguriert." });
  }

  const internalText = getInternalContactText({ name, email, location, coordinates, message });
  const internalHtml = getInternalContactHtml({ name, email, location, coordinates, message });

  if (isTestEmail(email)) {
    try {
      await Promise.all([
        sendEmailViaResend({
          to: MAIL_TO,
          replyTo: TEST_EMAIL_RECIPIENT,
          subject: "[TEST] Neue Kontaktanfrage | kleine Musikschule",
          text: `[TEST-E-MAIL ausgelöst über ${email} – nichts gespeichert]\n\n${internalText}`,
          html: internalHtml,
        }),
        sendEmailViaResend({
          to: TEST_EMAIL_RECIPIENT,
          replyTo: MAIL_TO,
          subject: "[TEST] Ich habe deine Nachricht erhalten",
          text: `[TEST-E-MAIL ausgelöst über ${email} – nichts gespeichert]\n\n${getContactAutoReplyText(name)}`,
          html: getContactAutoReplyHtml(name),
        }),
      ]);

      console.log("[contact] test emails sent to", MAIL_TO, "and", TEST_EMAIL_RECIPIENT);
      return res.status(200).json({ ok: true, testMode: true });
    } catch (error) {
      console.error("[mail-error] test contact email failed", error);
      return res.status(500).json({
        error: "Test-Versand fehlgeschlagen. Bitte später erneut versuchen.",
      });
    }
  }

  try {
    await prisma.contactRequest.create({
      data: {
        name,
        email,
        message,
        location: location || null,
        coordinates: coordinates || null,
        datenschutz,
      },
    });
  } catch (dbError) {
    console.error("[db-error] Fehler beim Speichern der Kontaktanfrage in der DB:", dbError);
  }

  try {
    const emailToSchool = sendEmailViaResend({
      to: MAIL_TO,
      replyTo: email,
      subject: "Neue Kontaktanfrage | kleine Musikschule",
      text: internalText,
      html: internalHtml,
    });

    const emailToCustomer = sendCustomerConfirmationEmail(name, email).catch((confirmError) => {
      console.warn("[contact] Auto-Reply an Kunden fehlgeschlagen. Resend Sandbox Limit?", confirmError.message);
    });

    await Promise.all([emailToSchool, emailToCustomer]);

    console.log("[contact] mail sent successfully");

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("[mail-error]", error);
    return res.status(500).json({
      error: "Versand fehlgeschlagen. Bitte später erneut versuchen.",
    });
  }
}

module.exports = {
  handleContact,
};
