// The consultation request's rules, shared by the form and the API route.

export const digitsOf = (v) => String(v || "").replace(/\D/g, "");

// "8185550123" -> "(818) 555-0123", as it's typed; a pasted +1 is dropped.
export function shapePhone(raw) {
  let d = digitsOf(raw);
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// A street address starts with the house number ("20828 Lassen St").
const STREET = /^\s*\d+[A-Za-z]?\s+\S/;

// California's ZIP codes run from 90001 to 96162.
export const isCaliforniaZip = (zip) => {
  const n = Number(String(zip || "").trim().slice(0, 5));
  return /^\d{5}(-\d{4})?$/.test(String(zip || "").trim()) && n >= 90001 && n <= 96162;
};

// The contact fields' problems, by field (empty when all's well).
export function check(values) {
  const errors = {};
  if (!String(values.name || "").trim()) errors.name = "Please enter your name.";
  const d = digitsOf(values.phone);
  if (d.length !== 10 || /^[01]/.test(d)) errors.phone = "Please enter a 10-digit phone number.";
  if (!EMAIL.test(String(values.email || "").trim())) errors.email = "Please enter a valid email.";
  return errors;
}

// The project's address (the step-by-step form asks for it).
export function checkAddress(values) {
  const errors = {};
  const street = String(values.street || "").trim();
  if (!street) errors.street = "Please enter the street address.";
  else if (!STREET.test(street)) errors.street = "Please start with the house number, e.g. 12345 Main St.";
  if (!String(values.city || "").trim()) errors.city = "Please enter the city.";
  if (!String(values.zip || "").trim()) errors.zip = "Please enter the ZIP code.";
  else if (!isCaliforniaZip(values.zip)) errors.zip = "Please enter a California ZIP code.";
  return errors;
}
