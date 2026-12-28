import { getTechnicians, getBookings, getReminders, cancelBooking } from "./services/apiService.js";
import { loadInto, showSuccessToast, showErrorToast } from "./ui.js";
import { initBookingForm } from "./bookingForm.js";

const STATUS_LABELS = { open: "Open", in_progress: "In progress", completed: "Completed" };
const bookingsList = document.getElementById("bookings-list");
const form = initBookingForm(loadBookings);

// textContent (not innerHTML) so server data is never run as HTML
function element(tag, text, className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function actionButton(label, onClick) {
  const button = element("button", label);
  button.type = "button";
  button.addEventListener("click", () => onClick(button));
  return button;
}

async function removeBooking(booking, button) {
  if (form.isBusy() || !confirm(`Delete "${booking.title}"?`)) return;

  const card = button.closest(".booking-card");
  card.style.display = "none";

  try {
    await cancelBooking(booking.id);
    card.remove();
    form.forget(booking.id);
    showSuccessToast("Booking deleted.");
    if (!bookingsList.querySelector(".booking-card")) loadBookings();
  } catch (error) {
    card.style.display = ""; // rollback
    showErrorToast(`Couldn't delete the booking. ${error.message}`);
  }
}

function renderTechnicians(technicians, container) {
  technicians.forEach((t) => {
    const card = element("div", "", "card");
    card.append(element("strong", t.name), element("br", ""), element("small", t.email));
    container.appendChild(card);
  });
}

function renderBookings(bookings, container) {
  bookings.forEach((booking) => {
    const card = element("div", "", "card booking-card");
    const info = element("div", "");
    info.append(
      element("strong", booking.title),
      element("br", ""),
      element("small", `${booking.category}, ${STATUS_LABELS[booking.status] ?? booking.status}`)
    );
    const actions = element("div", "", "actions");
    actions.append(
      actionButton("Edit", () => form.edit(booking)),
      actionButton("Delete", (button) => removeBooking(booking, button))
    );
    card.append(info, actions);
    container.appendChild(card);
  });
}

function renderReminders(reminders, container) {
  reminders.slice(0, 10).forEach((r) => {
    container.appendChild(element("div", `${r.completed ? "✅" : "⬜"} ${r.title}`, "card"));
  });
}

function loadBookings() {
  return loadInto(bookingsList, getBookings, renderBookings, "No bookings yet. Add one with the form above.");
}

loadInto(document.getElementById("technicians-list"), getTechnicians, renderTechnicians, "No technicians found yet.");
loadBookings();
loadInto(document.getElementById("reminders-list"), getReminders, renderReminders, "No reminders yet.");