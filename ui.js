// Toasts
function getToastContainer() {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }
  return container;
}

function showToast(message, type, duration = 4000) {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", type === "error" ? "alert" : "status");
  toast.textContent = message;
  getToastContainer().appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-hide");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

export const showErrorToast = (message) => showToast(message, "error");
export const showSuccessToast = (message) => showToast(message, "success");

// Loading
export function showLoading(container) {
  container.innerHTML = `
    <div class="loading-state" role="status">
      <div class="spinner"></div>
      <p>Loading...</p>
    </div>`;
}

// Empty
export function showEmpty(container, message = "Nothing here yet.") {
  container.innerHTML = `<div class="empty-state"><p>${message}</p></div>`;
}

// Error: stays on screen and offers a retry
export function showError(container, message, onRetry) {
  container.innerHTML = `<div class="error-state" role="alert"><p></p><button type="button">Try again</button></div>`;
  container.querySelector("p").textContent = message;
  container.querySelector("button").addEventListener("click", onRetry);
}

// Remembers the newest request per container, so a slow old one can't overwrite it
const latest = new WeakMap();

export async function loadInto(container, fetcher, renderFn, emptyMessage) {
  const request = (latest.get(container) || 0) + 1;
  latest.set(container, request);
  showLoading(container);

  try {
    const data = await fetcher();
    if (latest.get(container) !== request) return;
    if (!data || (Array.isArray(data) && data.length === 0)) {
      showEmpty(container, emptyMessage);
      return;
    }
    container.innerHTML = "";
    renderFn(data, container);
  } catch (error) {
    if (latest.get(container) !== request) return;
    showError(container, `Couldn't load this list. ${error.message}`, () =>
      loadInto(container, fetcher, renderFn, emptyMessage)
    );
  }
}