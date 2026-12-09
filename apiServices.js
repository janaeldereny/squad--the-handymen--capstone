const BASE_URL = "https://jsonplaceholder.typicode.com";

const TECHNICIANS = "/users";
const BOOKINGS = "/posts";
const REMINDERS = "/todos";

export async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { Accept: "application/json", ...options.headers },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} Endpoint unreachable`);
  }

  return await response.json();
}

export async function getJson(path) {
  return await fetchJson(`${BASE_URL}${path}`);
}

export async function postJson(path, body) {
  return await fetchJson(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function putJson(path, body) {
  return await fetchJson(`${BASE_URL}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function deleteJson(path) {
  return await fetchJson(`${BASE_URL}${path}`, { method: "DELETE" });
}

export async function getTechnicians() {
  return await getJson(TECHNICIANS);
}

export async function getTechnicianById(id) {
  return await getJson(`${TECHNICIANS}/${id}`);
}

export async function createTechnician(technician) {
  return await postJson(TECHNICIANS, technician);
}

export async function updateTechnician(id, technician) {
  return await putJson(`${TECHNICIANS}/${id}`, technician);
}

export async function getBookings() {
  return await getJson(BOOKINGS);
}

export async function createBooking(booking) {
  return await postJson(BOOKINGS, booking);
}

export async function updateBooking(id, booking) {
  return await putJson(`${BOOKINGS}/${id}`, booking);
}

export async function cancelBooking(id) {
  return await deleteJson(`${BOOKINGS}/${id}`);
}

export async function getReminders() {
  return await getJson(REMINDERS);
}

export async function createReminder(reminder) {
  return await postJson(REMINDERS, reminder);
}

export async function updateReminder(id, reminder) {
  return await putJson(`${REMINDERS}/${id}`, reminder);
}

export async function deleteReminder(id) {
  return await deleteJson(`${REMINDERS}/${id}`);
}