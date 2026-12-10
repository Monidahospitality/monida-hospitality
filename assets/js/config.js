/*
  MONIDA — single source of truth for business details.
  Edit values here; both the website and the digital card read from this file.
  Leave a value as null to hide it everywhere (and keep it out of the vCard / QR codes).
*/
window.MONIDA = {
  company: "Monida Hospitality Solutions",
  name: { first: "Pankaj", last: "Sangwan" },
  title: "Founder",                  // general for launch; refine later (see README post-launch to-do)
  phoneDisplay: "(415) 900-6186",
  phoneE164: "+14159006186",
  email: "monida.solutions@gmail.com",
  linkedin: null,                    // PLACEHOLDER — full https://www.linkedin.com/in/... URL
  serviceArea: null,                 // PLACEHOLDER — e.g. "Mountain West"
  formspreeId: null,                 // PLACEHOLDER — Pankaj's Formspree form ID; form stays hidden until set

  // Live on the custom domain. staging:true would show the "not for print" badge on the QR codes.
  siteUrl: "https://monidahospitality.com/",
  cardUrl: "https://monidahospitality.com/card/",
  staging: false
};
