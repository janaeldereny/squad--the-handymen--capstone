import { createBooking } from "./apiServices.js";

const STATUSES = ["open", "in_progress", "completed"];

// One rule per required field in docs/api-contract.md. Each returns an error or "".
const rules = {
  title: (value) => (value ? "" : "Enter a title."),
  category: (value) => (value ? "" : "Enter a category."),
  status: (value) => (STATUSES.includes(value) ? "" : "Choose a status."),
};

const form = document.querySelector("#booking-form");
const button = form.querySelector("button");
const message = document.querySelector("#form-message");

function validateField(name) {
  const input = form.elements[name];
  const error = rules[name](input.value.trim());

  document.querySelector(`#${name}-error`).textContent = error;
  input.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("is-error", isError);
}

// Re-check a field while the user fixes it
for (const name of Object.keys(rules)) {
  form.elements[name].addEventListener("input", () => {
    if (form.elements[name].getAttribute("aria-invalid") === "true") validateField(name);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("");

  // map (not every) so all errors show at once
  const invalid = Object.keys(rules).filter((name) => !validateField(name));
  if (invalid.length) {
    form.elements[invalid[0]].focus();
    return;
  }

  const booking = Object.fromEntries(
    Object.keys(rules).map((name) => [name, form.elements[name].value.trim()])
  );

  button.disabled = true;
  try {
    await createBooking(booking);
    form.reset();
    showMessage("Booking added. Refresh the page to see it in the list.");
  } catch (error) {
    const rejected = error.message.includes("400");
    showMessage(
      rejected
        ? "The server rejected this booking. Check the fields and try again."
        : "Couldn't add the booking. Check that the server is running and try again.",
      true
    );
  } finally {
    button.disabled = false;
  }
});