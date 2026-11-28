// The consultation form's rules, shared by the form and the API route.

export const INTERESTS = [
  { slug: "louvered", label: "Louvered" },
  { slug: "solid-roof", label: "Solid roof" },
  { slug: "lattice", label: "Lattice" },
  { slug: "awnings", label: "Awning" },
  { slug: "not-sure", label: "Not sure yet" },
];

export const PLACES = [
  { slug: "home", label: "My home" },
  { slug: "business", label: "My business" },
];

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

// The field's problem, or null.
export function check(values) {
  const errors = {};
  if (!String(values.firstName || "").trim()) errors.firstName = "Please enter your first name.";
  if (!String(values.lastName || "").trim()) errors.lastName = "Please enter your last name.";
  if (!EMAIL.test(String(values.email || "").trim())) errors.email = "Please enter a valid email.";
  const d = digitsOf(values.phone);
  if (d.length !== 10 || /^[01]/.test(d)) errors.phone = "Please enter a 10-digit phone number.";
  return errors;
}
