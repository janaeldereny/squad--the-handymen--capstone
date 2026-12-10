//Toast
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

export function showErrorToast(message, duration = 4000) {
  const toast = document.createElement("div");
  toast.className = "toast toast-error";
  toast.setAttribute("role", "alert");
  toast.textContent = message;
  getToastContainer().appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-hide");
    toast.addEventListener("transitionend", () => toast.remove(), { once: true });
  }, duration);
}

//Loading 
export function showLoading(container) {
  container.innerHTML = `
    <div class="loading-state" role="status">
      <div class="spinner"></div>
      <p>Loading...</p>
    </div>`;
}

//Empty
export function showEmpty(container, message = "Nothing here yet.") {
  container.innerHTML = `
    <div class="empty-state">
      <p>${message}</p>
    </div>`;
}

export async function loadInto(container, fetcher, renderFn, emptyMessage) {
  showLoading(container);
  try {
    const data = await fetcher();
    if (!data || (Array.isArray(data) && data.length === 0)) {
      showEmpty(container, emptyMessage);
      return;
    }
    container.innerHTML = "";
    renderFn(data, container);
  } catch (error) {
    container.innerHTML = "";
    showErrorToast(error.message);
  } finally {
    container.querySelector(".loading-state")?.remove();
  }
}