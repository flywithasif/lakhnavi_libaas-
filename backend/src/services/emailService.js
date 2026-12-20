async function sendEmail({ to, subject, htmlContent }) {
  const { BREVO_API_KEY, BREVO_SENDER_EMAIL, BREVO_SENDER_NAME } = process.env;

  if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL) {
    console.warn("Brevo not configured; email skipped:", subject);
    return { skipped: true };
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "accept": "application/json",
      "api-key": BREVO_API_KEY,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      sender: { name: BREVO_SENDER_NAME || "Lakhnavi Libaas", email: BREVO_SENDER_EMAIL },
      to: [{ email: to }],
      subject,
      htmlContent
    })
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Brevo email failed");
  return result;
}

module.exports = { sendEmail };
