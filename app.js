import { getTechnicians, getBookings, getReminders } from "./apiServices.js";
import { loadInto } from "./ui.js";


function renderTechnicians(technicians, container) {
  technicians.forEach((t) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<strong>${t.name}</strong><br><small>${t.email}</small>`;
    container.appendChild(card);
  });
}

function renderBookings(bookings, container) {
  // /posts returns 100 items, so show only the first 10
  bookings.slice(0, 10).forEach((b) => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = b.title;
    container.appendChild(card);
  });
}

function renderReminders(reminders, container) {
  reminders.slice(0, 10).forEach((r) => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = `${r.completed ? "✅" : "⬜"} ${r.title}`;
    container.appendChild(card);
  });
}

loadInto(
  document.getElementById("technicians-list"),
  getTechnicians,
  //() => Promise.resolve([]),  //for testing, we can use an empty array to simulate no Technicians
  renderTechnicians,
  "No technicians found yet."
);

loadInto(
  document.getElementById("bookings-list"),
  getBookings,
  renderBookings,
  "No bookings yet."
);

loadInto(
  document.getElementById("reminders-list"),
  getReminders,
  renderReminders,
  "No reminders yet."
);