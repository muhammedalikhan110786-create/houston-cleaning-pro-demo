const $ = (id) => document.getElementById(id);
const form = $("quoteForm");
const service = $("service");
const bedrooms = $("bedrooms");
const bathrooms = $("bathrooms");
const estimate = $("estimate");

function calculateEstimate() {
  const type = service.value;
  const beds = Number(bedrooms.value);
  const baths = Number(bathrooms.value);
  let low = 90 + beds * 18 + baths * 12;
  if (type === "Deep cleaning") low *= 1.45;
  if (type === "Move-in / move-out cleaning") low *= 1.55;
  if (type === "Office & commercial cleaning") low = 140 + beds * 10 + baths * 10;
  if (type === "Standard home cleaning" || !type) low = 85 + beds * 16 + baths * 10;
  const high = low * 1.28;
  estimate.textContent = `$${Math.round(low / 5) * 5}–$${Math.round(high / 5) * 5}`;
}
[service, bedrooms, bathrooms].forEach(el => el.addEventListener("change", calculateEstimate));
calculateEstimate();

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => { service.value = link.dataset.service; calculateEstimate(); });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.textContent = "☰";
}));

$("year").textContent = new Date().getFullYear();
$("date").min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = $("formStatus");
  if (!form.reportValidity()) return;
  const data = {
    service: service.value,
    property: $("property").value,
    bedrooms: bedrooms.options[bedrooms.selectedIndex].text,
    bathrooms: bathrooms.options[bathrooms.selectedIndex].text,
    estimate: estimate.textContent,
    name: $("name").value.trim(),
    email: $("email").value.trim(),
    phone: $("phone").value.trim(),
    preferredDate: $("date").value || "Not specified",
    notes: $("notes").value.trim(),
    createdAt: new Date().toISOString()
  };
  // Demo-only: keep the request in this browser. No server or business inbox is connected.
  const requests = JSON.parse(localStorage.getItem("hcp_demo_requests") || "[]");
  requests.push(data);
  localStorage.setItem("hcp_demo_requests", JSON.stringify(requests));
  const subject = encodeURIComponent(`Cleaning estimate request - ${data.name}`);
  const body = encodeURIComponent(
`New demo website inquiry

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Service: ${data.service}
Property: ${data.property}
Size: ${data.bedrooms}, ${data.bathrooms}
Indicative estimate: ${data.estimate}
Preferred date: ${data.preferredDate}
Notes: ${data.notes || "None"}

Please confirm final scope and pricing directly with the customer.`
  );
  status.innerHTML = `Request saved in this browser for demo purposes. <a href="mailto:REPLACE-WITH-BUSINESS-EMAIL@example.com?subject=${subject}&body=${body}">Open a pre-filled email</a> to test the inquiry flow.`;
  status.scrollIntoView({behavior:"smooth", block:"nearest"});
});
