/**
 * Home page specific functionality:
 * - Place detail modal with data from places.json
 * - Interactive Leaflet map with place markers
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
  let leafletMap = null;

  // Load place data from JSON
  fetchResource("places")
    .then((data) => {
      console.log("Places data loaded:", data);
      if (data && Array.isArray(data.places)) {
        data.places.forEach((p) => placesMap.set(p.id, p));
        console.log("Places map populated with:", placesMap.size, "places");
      }
      // Initialize map after data loads
      initLeafletMap();
    })
    .catch((err) => {
      console.error("Failed to load places data:", err);
      // Fallback to data attributes on the card elements
      initLeafletMap();
    });

  function initLeafletMap() {
    const mapContainer = document.getElementById("prague-map");
    if (!mapContainer) {
      console.warn("Leaflet map container not found");
      return;
    }
    if (typeof L === "undefined") {
      console.warn("Leaflet (L) not defined - waiting for Leaflet to load...");
      // Retry after a short delay
      setTimeout(initLeafletMap, 100);
      return;
    }

    // Check if map already initialized
    if (mapContainer._leaflet_id) {
      console.log("Map already initialized");
      return;
    }

    // Ensure container has dimensions
    if (mapContainer.offsetWidth === 0 || mapContainer.offsetHeight === 0) {
      console.warn("Map container has zero dimensions, retrying...");
      setTimeout(initLeafletMap, 100);
      return;
    }

    // Force container to have proper dimensions for Leaflet
    mapContainer.style.width = "100%";
    mapContainer.style.height = "500px";

    console.log("Initializing Leaflet map...", {
      container: mapContainer,
      width: mapContainer.offsetWidth,
      height: mapContainer.offsetHeight,
    });

    // Prague center coordinates
    const pragueCenter = [50.0755, 14.4378];

    // Initialize Leaflet map
    try {
      leafletMap = L.map("prague-map", {
        center: pragueCenter,
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: true,
        dragging: true,
        touchZoom: true,
      });

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(leafletMap);

      // Force map to invalidate size after a short delay (helps with rendering)
      setTimeout(() => {
        if (leafletMap) {
          leafletMap.invalidateSize();
        }
      }, 0);

      // Define place coordinates (approximate)
      const placeCoords = {
        petrin: [50.0826, 14.3989],
        vysehrad: [50.0649, 14.4193],
        kampa: [50.0861, 14.4064],
        "charles-bridge": [50.0865, 14.4114],
        kunraticky: [50.0156, 14.4877],
        prokopske: [50.0297, 14.3703],
        ladronka: [50.0972, 14.3528],
        zoo: [50.1167, 14.4208],
      };

      // Create custom marker icon
      const createMarkerIcon = (color) => {
        return L.divIcon({
          className: "prague-marker",
          html: `<div class="prague-marker-icon" style="background: ${color};"></div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });
      };

      // Category colors
      const categoryColors = {
        park: "#8F7B3A", // accent
        river: "#1B6B45", // primary
        forest: "#2D5A3D",
        valley: "#4A6B3A",
        "historic site": "#8F7B3A",
        "nature reserve": "#3D6B4A",
        zoo: "#8F7B3A",
      };

      // Add markers for each place
      Object.entries(placeCoords).forEach(([placeId, coords]) => {
        const item = placesMap.get(placeId);
        const category = item?.category || "park";
        const color = categoryColors[category.toLowerCase()] || categoryColors.park;

        const marker = L.marker(coords, {
          icon: createMarkerIcon(color),
          title: item?.name || placeId,
        }).addTo(leafletMap);

        // Click handler - open modal without moving map
        marker.on("click", (e) => {
          // Prevent map from panning/zooming on click
          e.originalEvent?.stopPropagation();
          openModal(placeId);
        });

        // Keyboard accessibility
        marker._icon?.setAttribute("tabindex", "0");
        marker._icon?.setAttribute("role", "button");
        marker._icon?.setAttribute("aria-label", `${item?.name || placeId}: ${item?.categoryLabel || category}`);
        marker._icon?.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(placeId);
          }
        });
      });

      console.log("Leaflet map initialized with", Object.keys(placeCoords).length, "markers");

      // Reset map view button
      const resetBtn = document.getElementById("map-reset-btn");
      if (resetBtn && leafletMap) {
        resetBtn.addEventListener("click", () => {
          leafletMap.setView([50.0755, 14.4378], 12);
        });
      }
    } catch (err) {
      console.error("Failed to initialize Leaflet map:", err);
    }
  }

  function openModal(placeId) {
    const card = document.querySelector(`[data-place="${placeId}"]`);
    const item = placesMap.get(placeId);

    // Find the trigger - either a card button or map marker
    lastTrigger = document.querySelector(`[data-open-place="${placeId}"]`) || 
                  document.querySelector(`.prague-marker[data-place="${placeId}"]`);

    titleEl.textContent = item ? item.name : (card?.dataset.name || "Place details");
    badgeEl.textContent = item ? item.categoryLabel : (card?.dataset.categoryLabel || "");
    summaryEl.textContent = item ? item.summary : (card?.dataset.summary || "");
    districtEl.textContent = item ? `${item.district} · ${item.elevationOrArea}` : (card?.dataset.district || "");
    transportEl.textContent = item ? item.transport : (card?.dataset.transport || "");
    highlightsEl.textContent = item ? item.highlights : (card?.dataset.highlights || "");
    seasonEl.textContent = item ? item.bestSeason : (card?.dataset.season || "");

    dialog.showModal();
    closeBtn.focus();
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

  // Button click handlers (from "Places to start with" cards)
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

// Since Leaflet loads with defer in <head>, we just need to wait for DOM and L
function initWhenReady() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPlaceModal);
  } else {
    initPlaceModal();
  }
}

initWhenReady();