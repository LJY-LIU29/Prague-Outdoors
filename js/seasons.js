/**
 * WAI-ARIA Authoring Practices Guide Tabs for Seasons page.
 * Supports click, ArrowLeft, ArrowRight, Home, and End keyboard navigation.
 */
function initSeasonTabs() {
  const tablist = document.querySelector('[role="tablist"]');
  if (!tablist) {
    return;
  }

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  function activateTab(nextTab, moveFocus = false) {
    tabs.forEach((tab, index) => {
      const isSelected = tab === nextTab;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      if (panels[index]) {
        panels[index].hidden = !isSelected;
      }
    });
    if (moveFocus) {
      nextTab.focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab, false));

    tab.addEventListener("keydown", (event) => {
      let targetIndex = null;
      if (event.key === "ArrowRight") {
        targetIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        targetIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else if (event.key === "End") {
        targetIndex = tabs.length - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        activateTab(tabs[targetIndex], true);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initSeasonTabs);
