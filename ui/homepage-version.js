// packages/prototype-ui/src/discovery-controls.js
var ownershipLandingTab = (task) => /challan/i.test(task) ? "challan" : /insurance/i.test(task) ? "insurance" : /inspection|check|history|odometer|rto|PDI/i.test(task) ? "checks" : "ownership";
var PREFERENCE_BUDGETS = Object.freeze([["under-5", "Under \u20B95 lakh"], ["5-8", "\u20B95\u20138 lakh"], ["8-12", "\u20B98\u201312 lakh"], ["over-12", "Over \u20B912 lakh"]]);
var PREFERENCE_SECTIONS = Object.freeze([
  { key: "body", title: "Body type", label: "Body types", options: [["Hatchback", "Hatchback"], ["SUV", "SUV"], ["Sedan", "Sedan"]] },
  { key: "fuel", title: "Fuel type", label: "Fuel types", options: [["Petrol", "Petrol"], ["Diesel", "Diesel"], ["CNG", "CNG"], ["Electric", "Electric"]] },
  { key: "km", title: "Kilometres driven", label: "Kilometres driven", options: [["10000", "Under 10K"], ["20000", "Under 20K"], ["30000", "Under 30K"], ["50000", "Under 50K"]] },
  { key: "transmission", title: "Transmission", label: "Transmission", options: [["Manual", "Manual"], ["Automatic", "Automatic"]] },
  { key: "make", title: "Preferred brands", label: "Car brands", options: [["Maruti Suzuki", "Maruti"], ["Hyundai", "Hyundai"], ["Honda", "Honda"], ["Mahindra", "Mahindra"], ["Renault", "Renault"], ["Tata", "Tata"], ["Kia", "Kia"], ["Toyota", "Toyota"], ["Audi", "Audi"], ["Datsun", "Datsun"], ["Ford", "Ford"], ["Jeep", "Jeep"], ["Lexus", "Lexus"], ["MG", "MG"], ["Mercedes Benz", "Mercedes"], ["Nissan", "Nissan"], ["Skoda", "Skoda"], ["Vinfast", "Vinfast"], ["Volkswagen", "Volkswagen"], ["BMW", "BMW"], ["Citroen", "Citroen"], ["Chevrolet", "Chevrolet"], ["Volvo", "Volvo"], ["Land Rover", "Land Rover"], ["Porsche", "Porsche"], ["Jaguar", "Jaguar"], ["Fiat", "Fiat"], ["Mitsubishi", "Mitsubishi"], ["BYD", "BYD"]] }
]);

// packages/prototype-ui/src/homepage-version.js
var HOMEPAGE_VERSION_SESSION_KEY = "cars24-homepage-version-session-v1";
var HOMEPAGE_VERSIONS = Object.freeze([
  { value: "current", label: "Current version", description: "The current Cars24 homepage experience." },
  { value: "intent", label: "Intent-led trays", description: "A homepage arranged around the user\u2019s current intent." },
  { value: "new", label: "Homepage - New", description: "The separate Homepage - New exploration." }
]);
var normalizeHomepageVersion = (value) => value === "intent" ? "intent" : value === "new" ? "new" : "current";
function readHomepageVersionSession() {
  try {
    const value = sessionStorage.getItem(HOMEPAGE_VERSION_SESSION_KEY);
    return value ? normalizeHomepageVersion(value) : null;
  } catch {
    return null;
  }
}
function rememberHomepageVersion(value) {
  try {
    sessionStorage.setItem(HOMEPAGE_VERSION_SESSION_KEY, normalizeHomepageVersion(value));
  } catch {
  }
}
function renderHomepageVersionPicker(root, { selected = null, showBack = false } = {}) {
  const options = HOMEPAGE_VERSIONS.map(({ value, label, description }) => `<label class="homepage-version-choice"><input type="radio" name="homepage-version-choice" value="${value}"${selected === value ? " checked" : ""}><span class="homepage-version-choice-copy"><strong>${label}</strong><small>${description}</small></span><span class="homepage-version-choice-indicator" aria-hidden="true"></span></label>`).join("");
  root.innerHTML = `<div class="homepage-version-gate__panel"><div class="homepage-version-gate__brand"><img src="./assets/home-imgLight.svg" alt="Cars24" width="132" height="28"></div><p class="homepage-version-gate__eyebrow">PROTOTYPE STARTING POINT</p><h1 id="homepage-version-gate-title">Which homepage would you like to explore?</h1><p class="homepage-version-gate__intro">Choose a version to open the prototype. Use Change in the control panel to return here.</p><form id="homepage-version-form"><fieldset class="homepage-version-options"><legend class="sr-only">Homepage version</legend>${options}</fieldset><div class="homepage-version-gate__actions"><button class="homepage-version-gate__back" type="button" data-action="homepage-version-back"${showBack ? "" : " hidden"}>Back to prototype</button><button class="homepage-version-gate__continue" type="submit" data-action="homepage-version-continue"${selected ? "" : " disabled"}>Open selected version</button></div></form></div>`;
  root.hidden = false;
  (root.querySelector(".homepage-version-choice input:checked") || root.querySelector(".homepage-version-choice input"))?.focus({ preventScroll: true });
}
function updateHomepageVersionLabel(selected) {
  const value = normalizeHomepageVersion(selected);
  const label = HOMEPAGE_VERSIONS.find((option) => option.value === value)?.label || HOMEPAGE_VERSIONS[0].label;
  document.querySelectorAll("[data-homepage-version-label]").forEach((node) => node.textContent = label);
}
function homepageProductOrder(intent = "all", task = "") {
  const order = ["buy", "sell", "loans", "checks", "other"];
  const service = intent === "ownership" ? ownershipLandingTab(task) : intent;
  const first = ["challan", "insurance", "ownership"].includes(service) ? "other" : service;
  return order.includes(first) ? [first, ...order.filter((id) => id !== first)] : order;
}
export {
  HOMEPAGE_VERSIONS,
  HOMEPAGE_VERSION_SESSION_KEY,
  homepageProductOrder,
  normalizeHomepageVersion,
  readHomepageVersionSession,
  rememberHomepageVersion,
  renderHomepageVersionPicker,
  updateHomepageVersionLabel
};
