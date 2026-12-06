import { fetchResource, submitJsonForm } from "./data.js";

function initApiPlaceholders() {
  const weatherBox = document.getElementById("weather-widget");
  const mapBox = document.getElementById("map-widget");
  const reloadBtn = document.getElementById("reload-api-preview");
  const failBtn = document.getElementById("simulate-api-error");

  async function loadPreviews({ simulateError = false } = {}) {
    if (weatherBox) {
      weatherBox.innerHTML = "";
      const p = document.createElement("p");
      p.className = "small-note";
      p.textContent = "Loading weather preview...";
      weatherBox.append(p);
    }
    if (mapBox) {
      mapBox.innerHTML = "";
      const p = document.createElement("p");
      p.className = "small-note";
      p.textContent = "Loading map coordinate preview...";
      mapBox.append(p);
    }

    try {
      const [weather, mapData] = await Promise.all([
        fetchResource("weather", { simulateError }),
        fetchResource("mapPoints", { simulateError })
      ]);

      if (weatherBox) {
        weatherBox.replaceChildren();
        const title = document.createElement("p");
        title.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = `${weather.city}: ${weather.current.condition}, ${weather.current.tempC} °C`;
        title.append(strong);

        const advice = document.createElement("p");
        advice.textContent = `${weather.current.advice} (Wind ${weather.current.windKmh} km/h)`;

        const ul = document.createElement("ul");
        weather.outlook.forEach((day) => {
          const li = document.createElement("li");
          li.textContent = `${day.day}: ${day.summary} (${day.tempRange})`;
          ul.append(li);
        });

        const note = document.createElement("p");
        note.className = "small-note";
        note.textContent = weather.provider;

        weatherBox.append(title, advice, ul, note);
      }

      if (mapBox) {
        mapBox.replaceChildren();
        const intro = document.createElement("p");
        intro.textContent = `Centered on Prague (${mapData.center.lat}° N, ${mapData.center.lon}° E) — ready for interactive map tiles next semester.`;

        const ul = document.createElement("ul");
        mapData.markers.forEach((pt) => {
          const li = document.createElement("li");
          li.textContent = `${pt.name} (${pt.lat}, ${pt.lon}) — ${pt.transit}`;
          ul.append(li);
        });

        const note = document.createElement("p");
        note.className = "small-note";
        note.textContent = mapData.provider;

        mapBox.append(intro, ul, note);
      }
    } catch (error) {
      [weatherBox, mapBox].forEach((box) => {
        if (!box) return;
        box.replaceChildren();
        const err = document.createElement("p");
        err.className = "field-error";
        err.textContent = `Preview unavailable (${error.message})`;
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "btn btn-secondary";
        retry.textContent = "Retry preview";
        retry.addEventListener("click", () => loadPreviews());
        box.append(err, retry);
      });
    }
  }

  if (reloadBtn) {
    reloadBtn.addEventListener("click", () => loadPreviews());
  }
  if (failBtn) {
    failBtn.addEventListener("click", () => loadPreviews({ simulateError: true }));
  }

  loadPreviews();
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) {
    return;
  }

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const topicSelect = document.getElementById("contact-topic");
  const messageInput = document.getElementById("contact-message");
  const consentCheckbox = document.getElementById("contact-consent");
  const simulateErrorCheck = document.getElementById("simulate-submit-error");
  const submitBtn = document.getElementById("contact-submit");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateForm() {
    let firstInvalid = null;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, "err-name", "Please enter your name (at least 2 characters).");
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, "err-name", "");
    }

    const emailVal = emailInput.value.trim();
    if (!emailRegex.test(emailVal)) {
      setFieldError(emailInput, "err-email", "Please enter a valid e-mail address (for example: name@example.com).");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, "err-email", "");
    }

    if (!topicSelect.value) {
      setFieldError(topicSelect, "err-topic", "Please choose a topic.");
      firstInvalid = firstInvalid || topicSelect;
    } else {
      setFieldError(topicSelect, "err-topic", "");
    }

    const msgVal = messageInput.value.trim();
    if (msgVal.length < 10) {
      setFieldError(messageInput, "err-message", "Please write a message of at least 10 characters.");
      firstInvalid = firstInvalid || messageInput;
    } else {
      setFieldError(messageInput, "err-message", "");
    }

    if (!consentCheckbox.checked) {
      setFieldError(consentCheckbox, "err-consent", "Please confirm that you understand this is a student demo form.");
      firstInvalid = firstInvalid || consentCheckbox;
    } else {
      setFieldError(consentCheckbox, "err-consent", "");
    }

    return firstInvalid;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusBox.className = "live-status";
    statusBox.textContent = "";

    const firstInvalid = validateForm();
    if (firstInvalid) {
      statusBox.className = "state-banner state-banner--error";
      statusBox.textContent = "Please correct the highlighted fields below before sending.";
      firstInvalid.focus();
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      topic: topicSelect.value,
      message: messageInput.value.trim(),
      submittedAt: new Date().toISOString()
    };

    submitBtn.disabled = true;
    statusBox.className = "state-banner state-banner--loading";
    statusBox.textContent = "Sending JSON message to mock endpoint...";

    try {
      const simulateError = Boolean(simulateErrorCheck && simulateErrorCheck.checked);
      const response = await submitJsonForm("contactSubmit", payload, { simulateError });
      statusBox.className = "state-banner state-banner--success";
      statusBox.textContent = `${response.message} (Reference: ${response.referenceId}, topic: "${payload.topic}").`;
      form.reset();
    } catch (error) {
      statusBox.className = "state-banner state-banner--error";
      statusBox.textContent = `Could not send message: ${error.message}`;
    } finally {
      submitBtn.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initApiPlaceholders();
  initContactForm();
});
