/**
 * Shared navigation behaviour across all pages:
 * - Mobile hamburger toggle with aria-expanded and Escape handling
 * - Restores desktop/tablet horizontal visibility automatically at >= 768px
 */
function initNavigation() {
  const toggleBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggleBtn || !nav) {
    return;
  }

  const tabletMedia = window.matchMedia("(min-width: 48rem)");

  function syncNavToViewport() {
    if (tabletMedia.matches) {
      nav.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "false");
    } else {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      nav.hidden = !expanded;
    }
  }

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    toggleBtn.setAttribute("aria-expanded", String(nextState));
    nav.hidden = !nextState;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !tabletMedia.matches) {
      if (toggleBtn.getAttribute("aria-expanded") === "true") {
        toggleBtn.setAttribute("aria-expanded", "false");
        nav.hidden = true;
        toggleBtn.focus();
      }
    }
  });

  tabletMedia.addEventListener("change", syncNavToViewport);
  syncNavToViewport();
}

document.addEventListener("DOMContentLoaded", initNavigation);
