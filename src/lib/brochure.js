// The site is published as static files, so there is no Next.js server to post to.
// Requests go to the WordPress "Download Brochure" form (Contact Form 7, id 87), the same
// one the Products page uses. Entries appear in wp-admin under Contact Forms.
export const BROCHURE_URL = "/next-home/ratnashri-brochure.pdf";

const FORM_ID = "87";
const ENDPOINT = `/wp-json/contact-form-7/v1/contact-forms/${FORM_ID}/feedback`;
const RECAPTCHA_KEY = "6Ley4iQqAAAAAOsRJWXzv5brrepy_x_khhbP31_v"; // public site key, as on the WordPress pages
const TIMEOUT = 8000;

const within = (promise, ms) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))]);

let recaptcha;
function loadRecaptcha() {
  recaptcha ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_KEY}`;
    script.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
    script.onerror = () => {
      recaptcha = undefined;
      reject(new Error("reCAPTCHA did not load"));
    };
    document.head.appendChild(script);
  });
  return recaptcha;
}

// Called when the visitor first enters the form, so the script never slows the page load.
export function warmUpSpamCheck() {
  loadRecaptcha().catch(() => {});
}

// Returns "saved", "invalid" (the visitor should correct a field) or "failed".
export async function saveBrochureRequest({ name, email }) {
  try {
    const grecaptcha = await within(loadRecaptcha(), TIMEOUT);
    const token = await within(grecaptcha.execute(RECAPTCHA_KEY, { action: "contactform" }), TIMEOUT);

    const body = new FormData();
    body.append("_wpcf7", FORM_ID);
    body.append("_wpcf7_locale", "en_US");
    body.append("_wpcf7_unit_tag", `wpcf7-f${FORM_ID}-o1`);
    body.append("_wpcf7_container_post", "0");
    body.append("_wpcf7_recaptcha_response", token);
    body.append("Name", name);
    body.append("Contact-Email", email);

    const res = await fetch(ENDPOINT, { method: "POST", body, signal: AbortSignal.timeout(TIMEOUT) });
    const { status } = await res.json();
    if (status === "mail_sent") return "saved";
    return status === "validation_failed" ? "invalid" : "failed";
  } catch {
    return "failed";
  }
}
