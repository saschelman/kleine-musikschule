const prisma = require("../services/db");

const { sendEmailViaResend, getIcsAttachment, MAIL_TO, TEST_EMAIL_RECIPIENT } = require("../services/emailService");
const { sanitizeText, sanitizeSingleLine, isValidEmail, isTestEmail, escapeHtml } = require("../utils/validation");
const {
  getCourseRegistrationAutoReplyHtml,
  getLesPetitsAmisRegistrationAutoReplyHtml,
  getKitaDrachenhoehleRegistrationAutoReplyHtml,
  getPfinztalRegistrationAutoReplyHtml,
  getInternalCourseRegistrationHtml,
} = require("../emails/templates");

const COURSE_REGISTRATION_OPEN_AT = new Date("2027-01-01T00:00:00+01:00").getTime();
const PFINZTAL_MAX_PARTICIPANTS = 7;

const PFINZTAL_COURSES = [
  {
    id: "kurs1",
    value: "Kurs 1 (15:00 - 15:40 Uhr)",
    lockKey: 763271,
  },
  {
    id: "kurs2",
    value: "Kurs 2 (15:45 - 16:25 Uhr)",
    lockKey: 763272,
  },
];

function resolvePfinztalCourse(kurszeit) {
  if (!kurszeit || typeof kurszeit !== "string") return null;
  const trimmed = kurszeit.trim();

  const exact = PFINZTAL_COURSES.find((c) => c.value === trimmed);
  if (exact) return exact;

  if (trimmed.includes("Kurs 1") || trimmed.includes("15:00")) {
    return PFINZTAL_COURSES[0];
  }
  if (trimmed.includes("Kurs 2") || trimmed.includes("15:45")) {
    return PFINZTAL_COURSES[1];
  }
  return null;
}

async function getPfinztalAvailability() {
  const courses = await Promise.all(
    PFINZTAL_COURSES.map(async (course) => {
      const count = await prisma.kursPfinztal.count({
        where: {
          kurszeit: course.value,
          NOT: {
            email: {
              endsWith: "@test.de",
              mode: "insensitive",
            },
          },
        },
      });

      const booked = Math.min(count, PFINZTAL_MAX_PARTICIPANTS);
      const remaining = Math.max(0, PFINZTAL_MAX_PARTICIPANTS - count);

      return {
        id: course.id,
        kurszeit: course.value,
        max: PFINZTAL_MAX_PARTICIPANTS,
        booked,
        remaining,
        isFull: count >= PFINZTAL_MAX_PARTICIPANTS,
      };
    }),
  );

  return {
    maxParticipants: PFINZTAL_MAX_PARTICIPANTS,
    courses,
  };
}

async function getPfinztalStatus(_req, res) {
  res.set("Cache-Control", "no-store");
  try {
    const availability = await getPfinztalAvailability();
    return res.status(200).json({ ok: true, ...availability });
  } catch (error) {
    console.error("[pfinztal-status-error]", error);
    return res.status(500).json({ error: "Kurs-Verfügbarkeit konnte nicht geladen werden." });
  }
}

function buildCourseConfirmationEmail(kVorname, kNachname, vVorname, courseName, kurszeit) {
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
    if (kurszeit && (kurszeit.includes("15:00") || kurszeit.includes("Kurs 1"))) {
      icsFile = "assets/downloads/pfinztal-termine-1.ics";
    }
    icsAttachment = getIcsAttachment(icsFile, "Pfinztal-Termine.ics");
    subject = `Anmeldebestätigung & Zahlungsaufforderung: ${courseName}`;
  } else {
    htmlContent = getCourseRegistrationAutoReplyHtml(vVorname, courseName, kurszeit);
  }

  return { subject, htmlContent, icsAttachment };
}

function injectTestBanner(htmlContent, { email, kurs, kurszeit }) {
  const safeEmail = escapeHtml(email);
  const safeKurs = escapeHtml(kurs);
  const safeKurszeit = kurszeit ? ` (${escapeHtml(kurszeit)})` : "";
  const banner = `
    <div style="max-width: 600px; margin: 0 auto 16px auto; background: #fff7ed; border: 1px solid #fdba74; border-left: 4px solid #ea580c; border-radius: 8px; padding: 14px 18px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #7c2d12; font-size: 14px; line-height: 1.5;">
      <strong>TEST-E-MAIL</strong><br>
      Ausgelöst über <strong>${safeEmail}</strong> für <strong>${safeKurs}${safeKurszeit}</strong>.<br>
      Es wurden keine Daten in der Datenbank gespeichert und keine Teilnehmer-Counter verändert.
    </div>
  `;

  if (/<body[^>]*>/i.test(htmlContent)) {
    return htmlContent.replace(/(<body[^>]*>)/i, `$1${banner}`);
  }
  return `${banner}${htmlContent}`;
}

async function sendKursanmeldungConfirmationEmail(kVorname, kNachname, vVorname, email, courseName, kurszeit) {
  const { subject, htmlContent, icsAttachment } = buildCourseConfirmationEmail(
    kVorname,
    kNachname,
    vVorname,
    courseName,
    kurszeit,
  );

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

async function handleCourseRegistration(req, res) {
  const kurs = sanitizeSingleLine(req.body?.["Kursanmeldung"], 200) || "Musikkurs";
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

  const testSubmission = isTestEmail(email);
  const isPfinztal = kurs.includes("Pfinztal");

  if (
    !testSubmission &&
    (isPfinztal ||
      kurs.includes("Les Petits Amis") ||
      kurs.includes("Drachenhöhle") ||
      kurs.includes("Drachenhoehle")) &&
    Date.now() < COURSE_REGISTRATION_OPEN_AT
  ) {
    return res.status(403).json({
      error: `Die Anmeldung für ${kurs} ist erst ab dem 01.01.2027 offen.`,
    });
  }

  if (!kVorname || !kNachname || !vVorname || !vNachname || !adresse || !email || !telefon) {
    return res.status(400).json({ error: "Bitte alle Pflichtfelder ausfüllen." });
  }

  if (!agb || !datenschutz) {
    return res.status(400).json({ error: "AGB und Datenschutz müssen akzeptiert werden." });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Bitte eine gültige E-Mail-Adresse eingeben." });
  }

  let pfinztalCourse = null;
  let effectiveKurszeit = kurszeit;
  if (isPfinztal) {
    pfinztalCourse = resolvePfinztalCourse(kurszeit);
    if (!pfinztalCourse) {
      return res.status(400).json({ error: "Bitte eine gültige Kurszeit für Pfinztal auswählen." });
    }
    effectiveKurszeit = pfinztalCourse.value;
  }

  if (!MAIL_TO) {
    return res.status(500).json({ error: "Mail-Empfänger ist nicht konfiguriert." });
  }

  const internalHtml = getInternalCourseRegistrationHtml({
    kurs,
    kurszeit: effectiveKurszeit,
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

  if (testSubmission) {
    try {
      const { subject, htmlContent, icsAttachment } = buildCourseConfirmationEmail(
        kVorname,
        kNachname,
        vVorname,
        kurs,
        effectiveKurszeit,
      );

      const testCustomerMailOptions = {
        to: TEST_EMAIL_RECIPIENT,
        replyTo: TEST_EMAIL_RECIPIENT,
        subject: `[TEST] ${subject}`,
        html: injectTestBanner(htmlContent, { email, kurs, kurszeit: effectiveKurszeit }),
      };

      if (icsAttachment) {
        testCustomerMailOptions.attachments = [icsAttachment];
      }

      const testSchoolMailOptions = {
        to: MAIL_TO,
        replyTo: TEST_EMAIL_RECIPIENT,
        subject: `[TEST] Neue Anmeldung: ${kurs}`,
        html: injectTestBanner(internalHtml, { email, kurs, kurszeit: effectiveKurszeit }),
      };

      await Promise.all([
        sendEmailViaResend(testSchoolMailOptions),
        sendEmailViaResend(testCustomerMailOptions),
      ]);

      const availability = isPfinztal ? await getPfinztalAvailability().catch(() => null) : null;
      return res.status(200).json({
        ok: true,
        testMode: true,
        recipient: TEST_EMAIL_RECIPIENT,
        schoolRecipient: MAIL_TO,
        message: `Test-E-Mails wurden an ${TEST_EMAIL_RECIPIENT} (Kundenbestätigung) und ${MAIL_TO} (Schul-Benachrichtigung) versendet. Es wurden keine Counter verändert.`,
        availability,
      });
    } catch (error) {
      console.error("[kursanmeldung-test-error]", error);
      return res.status(500).json({ error: "Test-E-Mails konnten nicht versendet werden." });
    }
  }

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

  if (isPfinztal) {
    try {
      const registrationResult = await prisma.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(${pfinztalCourse.lockKey})`;

        const currentCount = await tx.kursPfinztal.count({
          where: {
            kurszeit: effectiveKurszeit,
            NOT: {
              email: {
                endsWith: "@test.de",
                mode: "insensitive",
              },
            },
          },
        });

        if (currentCount >= PFINZTAL_MAX_PARTICIPANTS) {
          return { isFull: true, currentCount };
        }

        await tx.kursPfinztal.create({
          data: {
            ...baseData,
            kurszeit: effectiveKurszeit,
          },
        });

        return { isFull: false, currentCount: currentCount + 1 };
      });

      if (registrationResult.isFull) {
        const availability = await getPfinztalAvailability().catch(() => null);
        return res.status(409).json({
          error: `${effectiveKurszeit} ist leider bereits ausgebucht (maximal ${PFINZTAL_MAX_PARTICIPANTS} Teilnehmer).`,
          code: "COURSE_FULL",
          availability,
        });
      }
    } catch (dbError) {
      console.error("[db-error] Fehler beim Prüfen/Speichern der Pfinztal-Anmeldung:", dbError);
      return res.status(500).json({ error: "Anmeldung konnte gerade nicht gespeichert werden. Bitte erneut versuchen." });
    }
  } else {
    try {
      if (kurs.includes("Les Petits Amis")) {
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
            kurszeit: effectiveKurszeit || null,
          },
        });
      }
    } catch (dbError) {
      console.error("[db-error] Fehler beim Speichern der Kursanmeldung in der DB:", dbError);
    }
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
      effectiveKurszeit,
    ).catch((confirmError) => {
      console.warn(
        "[kursanmeldung] Auto-Reply an Kunden fehlgeschlagen. Resend Sandbox Limit?",
        confirmError.message,
      );
    });

    await Promise.all([emailToSchool, emailToCustomer]);

    const availability = isPfinztal ? await getPfinztalAvailability().catch(() => null) : null;
    return res.status(200).json({ ok: true, availability });
  } catch (error) {
    console.error("[kursanmeldung-error]", error);
    return res.status(500).json({ error: "Anmeldung konnte nicht verarbeitet werden." });
  }
}

module.exports = {
  handleCourseRegistration,
  getPfinztalStatus,
  getPfinztalAvailability,
  PFINZTAL_MAX_PARTICIPANTS,
  PFINZTAL_COURSES,
};
