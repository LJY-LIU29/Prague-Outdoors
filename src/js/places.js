import { fetchResource } from "./data.js";

function initPlacesPage() {
  const filterRadios = document.querySelectorAll('input[name="place-type"]');
  const cards = Array.from(document.querySelectorAll("[data-place-card]"));
  const statusEl = document.getElementById("places-status");
  const dialog = document.getElementById("place-dialog");

  if (!cards.length || !statusEl) {
    return;
  }

  let placesMap = new Map();
  let lastTrigger = null;

  // Progressive enhancement: enrich modal details from JSON via central Fetch layer
  fetchResource("places")
    .then((data) => {
      if (data && Array.isArray(data.places)) {
        data.places.forEach((p) => placesMap.set(p.id, p));
      }
    })
    .catch(() => {
      // Static HTML attributes remain available as fallback
    });

  function applyFilter(selectedType) {
    let visibleCount = 0;
    cards.forEach((card) => {
      const cardCategories = card.getAttribute("data-category").split(/\s+/);
      const matches = selectedType === "all" || cardCategories.includes(selectedType);
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    const noun = visibleCount === 1 ? "place" : "places";
    const filterLabel = selectedType === "all" ? "" : ` in "${selectedType}"`;
    statusEl.textContent = `${visibleCount} ${noun} shown${filterLabel}.`;
  }

  filterRadios.forEach((radio) => {
    radio.addEventListener("change", (event) => {
      applyFilter(event.target.value);
    });
  });

  // Handle hash-based deep linking from Walks page (e.g., places.html#petrin)
  function handleHashFilter() {
    const hash = window.location.hash.slice(1); // remove #
    if (hash) {
      // Check if hash matches a place ID
      const targetCard = document.getElementById(hash);
      if (targetCard && targetCard.hasAttribute("data-place-card")) {
        const categories = targetCard.getAttribute("data-category").split(/\s+/);
        // Check the first matching radio button
        let matched = false;
        for (const cat of categories) {
          const radio = document.querySelector(`input[name="place-type"][value="${cat}"]`);
          if (radio) {
            radio.checked = true;
            applyFilter(cat);
            matched = true;
            break;
          }
        }
        if (matched) {
          targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      // If hash is "all" or invalid, show all
      const allRadio = document.querySelector('input[name="place-type"][value="all"]');
      if (allRadio) {
        allRadio.checked = true;
        applyFilter("all");
      }
    }
  }

  // Initial hash handling
  handleHashFilter();

  // Listen for hash changes (e.g., user clicks another Place profile link)
  window.addEventListener("hashchange", handleHashFilter);

  if (dialog && typeof dialog.showModal === "function") {
    const titleEl = document.getElementById("dialog-title");
    const badgeEl = document.getElementById("dialog-badge");
    const summaryEl = document.getElementById("dialog-summary");
    const districtEl = document.getElementById("dialog-district");
    const transportEl = document.getElementById("dialog-transport");
    const highlightsEl = document.getElementById("dialog-highlights");
    const seasonEl = document.getElementById("dialog-season");
    const closeBtn = document.getElementById("dialog-close");

    document.querySelectorAll("[data-open-place]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const placeId = btn.getAttribute("data-open-place");
        const card = btn.closest("[data-place-card]");
        const item = placesMap.get(placeId);

        lastTrigger = btn;
        titleEl.textContent = item ? item.name : card.dataset.name || "Place details";
        badgeEl.textContent = item ? item.categoryLabel : card.dataset.categoryLabel || "";
        summaryEl.textContent = item ? item.summary : card.dataset.summary || "";
        districtEl.textContent = item ? `${item.district} · ${item.elevationOrArea}` : card.dataset.district || "";
        transportEl.textContent = item ? item.transport : card.dataset.transport || "";
        highlightsEl.textContent = item ? item.highlights : card.dataset.highlights || "";
        seasonEl.textContent = item ? item.bestSeason : card.dataset.season || "";

        dialog.showModal();
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener("click", () => {
      dialog.close();
    });

    dialog.addEventListener("close", () => {
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initPlacesPage);
