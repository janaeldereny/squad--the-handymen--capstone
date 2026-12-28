import { createBooking, updateBooking } from "./services/apiService.js";
import { showSuccessToast } from "./ui.js";

const STATUSES = ["open", "in_progress", "completed"];

// One rule per required field in the API contract. Each returns an error or "".
const rules = {
  title: (value) => (value ? "" : "Enter a title."),
  category: (value) => (value ? "" : "Enter a category."),
  status: (value) => (STATUSES.includes(value) ? "" : "Choose a status."),
};

export function initBookingForm(onSaved) {
  const form = document.querySelector("#booking-form");
  const submit = form.querySelector("[type=submit]");
  const cancel = form.querySelector("#cancel-edit");
  const message = form.querySelector("#form-message");
  let editingId = null;
  let busy = false;

  function setError(name, error) {
    form.querySelector(`#${name}-error`).textContent = error;
    form.elements[name].setAttribute("aria-invalid", String(Boolean(error)));
  }

  function validateField(name) {
    const error = rules[name](form.elements[name].value.trim());
    setError(name, error);
    return !error;
  }

  function reset() {
    editingId = null;
    form.reset();
    Object.keys(rules).forEach((name) => setError(name, ""));
    message.textContent = "";
    submit.textContent = "Add booking";
    cancel.hidden = true;
  }

  function setBusy(value) {
    busy = value;
    submit.disabled = cancel.disabled = value;
    Object.keys(rules).forEach((name) => (form.elements[name].disabled = value));
    if (value) submit.textContent = "Saving...";
    else submit.textContent = editingId === null ? "Add booking" : "Save changes";
  }

  for (const name of Object.keys(rules)) {
    form.elements[name].addEventListener("input", () => {
      if (form.elements[name].getAttribute("aria-invalid") === "true") validateField(name);
    });
  }

  cancel.addEventListener("click", reset);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    message.textContent = "";

    // filter (not every) so all errors show at once
    const invalid = Object.keys(rules).filter((name) => !validateField(name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }

    const booking = Object.fromEntries(
      Object.keys(rules).map((name) => [name, form.elements[name].value.trim()])
    );

    setBusy(true);
    try {
      const isNew = editingId === null;
      if (isNew) await createBooking(booking);
      else await updateBooking(editingId, booking);
      reset();
      showSuccessToast(isNew ? "Booking added." : "Booking updated.");
      onSaved();
    } catch (error) {
      message.textContent = error.message.includes("400")
        ? "The server rejected this booking. Check the fields and try again."
        : `Couldn't save the booking. ${error.message}`;
    } finally {
      setBusy(false);
    }
  });

  return {
    isBusy: () => busy,
    edit(booking) {
      if (busy) return;
      reset();
      editingId = booking.id;
      Object.keys(rules).forEach((name) => (form.elements[name].value = booking[name] ?? ""));
      submit.textContent = "Save changes";
      cancel.hidden = false;
      form.elements.title.focus();
    },
    forget(id) {
      if (editingId === id) reset();
    },
  };
}