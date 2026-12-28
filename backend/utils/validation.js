function sanitizeText(value, maxLength) {
  if (typeof value !== "string") {
    return "";
  }
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function sanitizeSingleLine(value, maxLength) {
  return sanitizeText(value, maxLength).replace(/[\r\n]+/g, " ").trim();
}

function isValidEmail(email) {
  return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isTestEmail(email) {
  return typeof email === "string" && /@test\.de$/i.test(email.trim());
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeTelHref(value) {
  return String(value ?? "").replace(/[^+\d()\- ]/g, "").trim();
}

module.exports = {
  sanitizeText,
  sanitizeSingleLine,
  isValidEmail,
  isTestEmail,
  escapeHtml,
  sanitizeTelHref,
};
