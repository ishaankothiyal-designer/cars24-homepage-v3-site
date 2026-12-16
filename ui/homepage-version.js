// packages/prototype-ui/src/discovery-controls.js
var ownershipLandingTab = (task) => /challan/i.test(task) ? "challan" : /insurance/i.test(task) ? "insurance" : /inspection|check|history|odometer|rto|PDI/i.test(task) ? "checks" : "ownership";
var PREFERENCE_BUDGETS = Object.freeze([["under-5", "Under \u20B95 lakh"], ["5-8", "\u20B95\u20138 lakh"], ["8-12", "\u20B98\u201312 lakh"], ["over-12", "Over \u20B912 lakh"]]);
var PREFERENCE_SECTIONS = Object.freeze([
  { key: "body", title: "Body type", label: "Body types", options: [["Hatchback", "Hatchback"], ["SUV", "SUV"], ["Sedan", "Sedan"]] },
  { key: "fuel", title: "Fuel type", label: "Fuel types", options: [["Petrol", "Petrol"], ["Diesel", "Diesel"], ["CNG", "CNG"], ["Electric", "Electric"]] },
  { key: "km", title: "Kilometres driven", label: "Kilometres driven", options: [["10000", "Under 10K"], ["20000", "Under 20K"], ["30000", "Under 30K"], ["50000", "Under 50K"]] },
  { key: "transmission", title: "Transmission", label: "Transmission", options: [["Manual", "Manual"], ["Automatic", "Automatic"]] },
  { key: "make", title: "Preferred brands", label: "Car brands", options: [["Maruti Suzuki", "Maruti"], ["Hyundai", "Hyundai"], ["Honda", "Honda"], ["Mahindra", "Mahindra"], ["Renault", "Renault"], ["Tata", "Tata"], ["Kia", "Kia"], ["Toyota", "Toyota"], ["Audi", "Audi"], ["Datsun", "Datsun"], ["Ford", "Ford"], ["Jeep", "Jeep"], ["Lexus", "Lexus"], ["MG", "MG"], ["Mercedes Benz", "Mercedes"], ["Nissan", "Nissan"], ["Skoda", "Skoda"], ["Vinfast", "Vinfast"], ["Volkswagen", "Volkswagen"], ["BMW", "BMW"], ["Citroen", "Citroen"], ["Chevrolet", "Chevrolet"], ["Volvo", "Volvo"], ["Land Rover", "Land Rover"], ["Porsche", "Porsche"]] }
]);

// packages/prototype-ui/src/homepage-version.js
var normalizeHomepageVersion = (value) => value === "intent" ? "intent" : value === "new" ? "new" : "current";
function homepageProductOrder(intent = "all", task = "") {
  const order = ["buy", "sell", "loans", "checks", "other"];
  const service = intent === "ownership" ? ownershipLandingTab(task) : intent;
  const first = ["challan", "insurance", "ownership"].includes(service) ? "other" : service;
  return order.includes(first) ? [first, ...order.filter((id) => id !== first)] : order;
}
export {
  homepageProductOrder,
  normalizeHomepageVersion
};
