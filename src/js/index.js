/**
 * Home page specific functionality:
 * - Place detail modal with data from places.json
 * - Enhanced button interactions
 */
import { fetchResource } from "./data.js";

function initPlaceModal() {
  const dialog = document.getElementById("place-dialog");
  if (!dialog || typeof dialog.showModal !== "function") {
    return;
  }

  const titleEl = document.getElementById("dialog-title");
  const badgeEl = document.getElementById("dialog-badge");
  const summaryEl = document.getElementById("dialog-summary");
  const districtEl = document.getElementById("dialog-district");
  const transportEl = document.getElementById("dialog-transport");
  const highlightsEl = document.getElementById("dialog-highlights");
  const seasonEl = document.getElementById("dialog-season");
  const closeBtn = document.getElementById("dialog-close");

  let placesMap = new Map();
  let lastTrigger = null;

  // Load place data from JSON
  fetchResource("places")
    .then((data) => {
      if (data && Array.isArray(data.places)) {
        data.places.forEach((p) => placesMap.set(p.id, p));
      }
    })
    .catch(() => {
      // Fallback to data attributes on the card elements
    });

  function openModal(placeId) {
    const card = document.querySelector(`[data-place="${placeId}"]`);
    const item = placesMap.get(placeId);

    lastTrigger = document.querySelector(`[data-open-place="${placeId}"]`);

    titleEl.textContent = item ? item.name : (card?.dataset.name || "Place details");
    badgeEl.textContent = item ? item.categoryLabel : (card?.dataset.categoryLabel || "");
    summaryEl.textContent = item ? item.summary : (card?.dataset.summary || "");
    districtEl.textContent = item ? `${item.district} · ${item.elevationOrArea}` : (card?.dataset.district || "");
    transportEl.textContent = item ? item.transport : (card?.dataset.transport || "");
    highlightsEl.textContent = item ? item.highlights : (card?.dataset.highlights || "");
    seasonEl.textContent = item ? item.bestSeason : (card?.dataset.season || "");

    dialog.showModal();
    closeBtn.focus();

    // Add entrance animation class
    dialog.classList.add("is-open");
  }

  function closeModal() {
    dialog.close();
    dialog.classList.remove("is-open");
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  // Button click handlers
  document.querySelectorAll("[data-open-place]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const placeId = btn.getAttribute("data-open-place");
      openModal(placeId);
    });
  });

  // Close button
  closeBtn.addEventListener("click", closeModal);

  // ESC key / backdrop click
  dialog.addEventListener("close", () => {
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
    dialog.classList.remove("is-open");
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeModal();
    }
  });

  // Keyboard navigation within modal
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

document.addEventListener("DOMContentLoaded", initPlaceModal);