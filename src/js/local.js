import { fetchResource } from "./data.js";

function initLocalDirectory() {
  const listEl = document.getElementById("producer-directory");
  const statusEl = document.getElementById("producer-status");
  if (!listEl || !statusEl) {
    return;
  }

  async function loadProducers() {
    statusEl.className = "state-banner state-banner--loading";
    statusEl.textContent = "Loading local producer & market directory...";

    try {
      const data = await fetchResource("local");
      const items = Array.isArray(data.producers) ? data.producers : [];
      listEl.replaceChildren();

      if (!items.length) {
        statusEl.className = "state-banner state-banner--empty";
        statusEl.textContent = "No local producers listed yet.";
        return;
      }

      statusEl.className = "live-status";
      statusEl.textContent = `${items.length} local markets and outdoor services loaded from JSON.`;

      const frag = document.createDocumentFragment();
      items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "card";
        const body = document.createElement("div");
        body.className = "card-body";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = item.category;

        const h3 = document.createElement("h3");
        h3.textContent = item.name;

        const meta = document.createElement("p");
        meta.className = "small-note";
        meta.textContent = `${item.district} · ${item.hours}`;

        const summary = document.createElement("p");
        summary.textContent = item.summary;

        const transit = document.createElement("p");
        transit.className = "small-note";
        transit.textContent = `Transport: ${item.transport}`;

        body.append(tag, h3, meta, summary, transit);
        card.append(body);
        frag.append(card);
      });
      listEl.append(frag);
    } catch (error) {
      statusEl.className = "state-banner state-banner--error";
      statusEl.replaceChildren();
      const msg = document.createElement("p");
      msg.textContent = `Failed to load producer directory (${error.message}).`;
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn btn-secondary";
      retry.textContent = "Retry";
      retry.addEventListener("click", loadProducers);
      statusEl.append(msg, retry);
    }
  }

  loadProducers();
}

document.addEventListener("DOMContentLoaded", initLocalDirectory);
