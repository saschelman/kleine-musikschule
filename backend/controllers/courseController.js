const prisma = require("../services/db");

const { sendEmailViaResend, getIcsAttachment, MAIL_TO } = require("../services/emailService");
const { sanitizeText, sanitizeSingleLine, isValidEmail } = require("../utils/validation");
const {
  getCourseRegistrationAutoReplyHtml,
  getLesPetitsAmisRegistrationAutoReplyHtml,
  getKitaDrachenhoehleRegistrationAutoReplyHtml,
  getPfinztalRegistrationAutoReplyHtml,
  getInternalCourseRegistrationHtml,
} = require("../emails/templates");

async function sendKursanmeldungConfirmationEmail(kVorname, kNachname, vVorname, email, courseName, kurszeit) {
  let htmlContent;
  let icsAttachment = null;
  let subject = `Bestätigung deiner Anmeldung: ${courseName}`;

  if (courseName && courseName.includes("Les Petits Amis")) {
    htmlContent = getLesPetitsAmisRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kNachname);
    icsAttachment = getIcsAttachment("assets/downloads/les-petits-amis-termine.ics", "Les-Petits-Amis-Termine.ics");
    subject = `Anmeldebestätigung & Zahlungsaufforderung: ${courseName}`;
  } else if (courseName && (courseName.includes("Drachenhöhle") || courseName.includes("Drachenhoehle"))) {
    htmlContent = getKitaDrachenhoehleRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kNachname);
    icsAttachment = getIcsAttachment("assets/downloads/kita-drachenhoehle-termine.ics", "Kita-Drachenhoehle-Termine.ics");
    subject = `Anmeldebestätigung & Zahlungsaufforderung: ${courseName}`;
  } else if (courseName && courseName.includes("Pfinztal")) {
    htmlContent = getPfinztalRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kurszeit, kNachname);
    let icsFile = "assets/downloads/pfinztal-termine-2.ics";
    if (kurszeit && (kurszeit.includes("15:05") || kurszeit.includes("Kurs 1"))) {
      icsFile = "assets/downloads/pfinztal-termine-1.ics";
    } else if (kurszeit && (kurszeit.includes("14:10") || kurszeit.includes("Kurs 3"))) {
      icsFile = "assets/downloads/pfinztal-termine-3.ics";
    }
    icsAttachment = getIcsAttachment(icsFile, "Pfinztal-Termine.ics");
    subject = `Anmeldebestätigung & Zahlungsaufforderung: ${courseName}`;
  } else {
    htmlContent = getCourseRegistrationAutoReplyHtml(vVorname, courseName, kurszeit);
  }

  const mailOptions = {
    to: email,
    subject,
    html: htmlContent,
  };

  if (icsAttachment) {
    mailOptions.attachments = [icsAttachment];
  }

  await sendEmailViaResend(mailOptions);
}

const COURSE_REGISTRATION_OPEN_AT = new Date("2027-01-01T00:00:00+01:00").getTime();

async function handleCourseRegistration(req, res) {
  const kurs = sanitizeSingleLine(req.body?.["Kursanmeldung"], 200) || "Musikkurs";

  if (
    (kurs.includes("Pfinztal") ||
      kurs.includes("Les Petits Amis") ||
      kurs.includes("Drachenhöhle") ||
      kurs.includes("Drachenhoehle")) &&
    Date.now() < COURSE_REGISTRATION_OPEN_AT
  ) {
    return res.status(403).json({
      error: `Die Anmeldung für ${kurs} ist erst ab dem 01.01.2027 offen.`,
    });
  }
  const kurszeit = sanitizeSingleLine(req.body?.["Kurszeit"], 100);
  const kVorname = sanitizeSingleLine(req.body?.["Kursteilnehmer Vorname"], 120);
  const kNachname = sanitizeSingleLine(req.body?.["Kursteilnehmer Nachname"], 120);
  const alter = sanitizeSingleLine(req.body?.["Alter"], 50);
  const vVorname = sanitizeSingleLine(req.body?.["Vertreter Vorname"], 120);
  const vNachname = sanitizeSingleLine(req.body?.["Vertreter Nachname"], 120);
  const adresse = sanitizeSingleLine(req.body?.["Adresse"], 300);
  const email = sanitizeSingleLine(req.body?.["Email"], 180);
  const telefon = sanitizeSingleLine(req.body?.["Telefonnummer"], 100);
  const nachricht = sanitizeText(req.body?.["Nachricht"], 4000);

  const agb = Boolean(req.body?.["AGB akzeptiert"]);
  const datenschutz = Boolean(req.body?.["Datenschutz akzeptiert"]);
  const medien = Boolean(req.body?.["Medien Erlaubnis"]);

  if (!kVorname || !kNachname || !vVorname || !vNachname || !adresse || !email || !telefon) {
    return res.status(400).json({ error: "Bitte alle Pflichtfelder ausfüllen." });
  }

  if (!agb || !datenschutz) {
    return res.status(400).json({ error: "AGB und Datenschutz müssen akzeptiert werden." });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Bitte eine gültige E-Mail-Adresse eingeben." });
  }

  if (!MAIL_TO) {
    return res.status(500).json({ error: "Mail-Empfänger ist nicht konfiguriert." });
  }

  const internalHtml = getInternalCourseRegistrationHtml({
    kurs,
    kurszeit,
    kVorname,
    kNachname,
    alter,
    vVorname,
    vNachname,
    adresse,
    email,
    telefon,
    nachricht,
    medien,
  });

  try {
    const baseData = {
      kVorname,
      kNachname,
      alter: alter || null,
      vVorname,
      vNachname,
      adresse,
      email,
      telefon,
      nachricht: nachricht || null,
      agb,
      datenschutz,
      medien,
    };

    if (kurs.includes("Pfinztal")) {
      await prisma.kursPfinztal.create({
        data: {
          ...baseData,
          kurszeit: kurszeit || null,
        },
      });
    } else if (kurs.includes("Les Petits Amis")) {
      await prisma.kursLesPetitsAmis.create({
        data: baseData,
      });
    } else if (kurs.includes("Drachenhöhle") || kurs.includes("Drachenhoehle")) {
      await prisma.kursKitaDrachenhoehle.create({
        data: baseData,
      });
    } else {
      await prisma.courseRegistration.create({
        data: {
          ...baseData,
          kurs,
          kurszeit: kurszeit || null,
        },
      });
    }
  } catch (dbError) {
    console.error("[db-error] Fehler beim Speichern der Kursanmeldung in der DB:", dbError);
  }

  try {
    const emailToSchool = sendEmailViaResend({
      to: MAIL_TO,
      replyTo: email,
      subject: `Neue Anmeldung: ${kurs}`,
      html: internalHtml,
    });

    const emailToCustomer = sendKursanmeldungConfirmationEmail(
      kVorname,
      kNachname,
      vVorname,
      email,
      kurs,
      kurszeit,
    ).catch(
      (confirmError) => {
        console.warn(
          "[kursanmeldung] Auto-Reply an Kunden fehlgeschlagen. Resend Sandbox Limit?",
          confirmError.message,
        );
      },
    );

    await Promise.all([emailToSchool, emailToCustomer]);

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("[kursanmeldung-error]", error);
    return res.status(500).json({ error: "Anmeldung konnte nicht verarbeitet werden." });
  }
}

module.exports = {
  handleCourseRegistration,
};
