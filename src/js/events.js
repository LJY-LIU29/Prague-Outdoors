import { fetchResource } from "./data.js";

function createEventCard(item) {
  const article = document.createElement("article");
  article.className = "card";

  const body = document.createElement("div");
  body.className = "card-body";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = `${item.season.charAt(0).toUpperCase()}${item.season.slice(1)} · ${item.entryType}`;

  const heading = document.createElement("h3");
  heading.textContent = item.title;

  const meta = document.createElement("p");
  meta.className = "small-note";
  meta.textContent = `${item.displayDate} · ${item.location}`;

  const desc = document.createElement("p");
  desc.textContent = item.description;

  const transit = document.createElement("p");
  transit.className = "small-note";
  const strong = document.createElement("strong");
  strong.textContent = "Public transport: ";
  transit.append(strong, document.createTextNode(item.transport));

  const actions = document.createElement("div");
  actions.className = "card-actions";
  const sourceLink = document.createElement("a");
  sourceLink.className = "cite-link";
  sourceLink.href = `sources.html#src-${item.sourceId}`;
  sourceLink.textContent = `Source [${item.sourceId}]`;
  actions.append(sourceLink);

  body.append(tag, heading, meta, desc, transit, actions);
  article.append(body);
  return article;
}

function initEventsPage() {
  const container = document.getElementById("events-list");
  const stateEl = document.getElementById("events-state");
  const seasonSelect = document.getElementById("event-season-filter");
  const simulateErrorBtn = document.getElementById("simulate-events-error");
  const simulateEmptyBtn = document.getElementById("simulate-events-empty");
  const reloadBtn = document.getElementById("reload-events");

  if (!container || !stateEl) {
    return;
  }

  let cachedEvents = [];

  function setStateBanner(kind, message, includeRetry = false) {
    stateEl.className = `state-banner state-banner--${kind}`;
    stateEl.replaceChildren();
    const p = document.createElement("p");
    p.textContent = message;
    stateEl.append(p);

    if (includeRetry) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn btn-secondary";
      retry.textContent = "Retry loading events";
      retry.addEventListener("click", () => loadEvents());
      stateEl.append(retry);
    }
    stateEl.hidden = false;
  }

  function renderEvents(list) {
    container.replaceChildren();
    if (!list.length) {
      setStateBanner("empty", "No upcoming events match the current selection. Try choosing another season or check back later.");
      return;
    }

    stateEl.className = "live-status";
    stateEl.textContent = `Showing ${list.length} ${list.length === 1 ? "event" : "events"} loaded via Fetch API.`;
    stateEl.hidden = false;

    const fragment = document.createDocumentFragment();
    list.forEach((evt) => fragment.append(createEventCard(evt)));
    container.append(fragment);
  }

  function filterAndRender() {
    const season = seasonSelect ? seasonSelect.value : "all";
    const filtered = season === "all"
      ? cachedEvents
      : cachedEvents.filter((e) => e.season === season);
    renderEvents(filtered);
  }

  async function loadEvents({ simulateError = false, simulateEmpty = false } = {}) {
    container.replaceChildren();
    setStateBanner("loading", "Loading upcoming Prague seasonal events from JSON data...");

    try {
      if (simulateEmpty) {
        cachedEvents = [];
        renderEvents([]);
        return;
      }
      const data = await fetchResource("events", { simulateError });
      cachedEvents = Array.isArray(data.events) ? data.events : [];
      filterAndRender();
    } catch (error) {
      setStateBanner(
        "error",
        `Could not load events (${error.message}). Static fallback information remains available below.`,
        true
      );
    }
  }

  if (seasonSelect) {
    seasonSelect.addEventListener("change", filterAndRender);
  }
  if (simulateErrorBtn) {
    simulateErrorBtn.addEventListener("click", () => loadEvents({ simulateError: true }));
  }
  if (simulateEmptyBtn) {
    simulateEmptyBtn.addEventListener("click", () => loadEvents({ simulateEmpty: true }));
  }
  if (reloadBtn) {
    reloadBtn.addEventListener("click", () => loadEvents());
  }

  loadEvents();
}

document.addEventListener("DOMContentLoaded", initEventsPage);
