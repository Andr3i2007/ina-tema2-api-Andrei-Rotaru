const statusBadge = document.getElementById("status-badge");
const adviceText = document.getElementById("advice-text");
const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const adviceIdInput = document.getElementById("advice-id-input");
const generateBtn = document.getElementById("generate-btn");

const adviceIdCell = document.getElementById("advice-id");
const adviceLengthCell = document.getElementById("advice-length");
const adviceWordsCell = document.getElementById("advice-words");
const adviceSourceCell = document.getElementById("advice-source");
const adviceUpdatedCell = document.getElementById("advice-updated");

const BASE_API_URL = "https://api.adviceslip.com/advice";

function setStatus(text, stateClass = "") {
  statusBadge.textContent = text;
  statusBadge.classList.remove("is-loading", "is-error");
  if (stateClass) {
    statusBadge.classList.add(stateClass);
  }
}

function setLoadingState(isLoading) {
  loadingMessage.hidden = !isLoading;
  generateBtn.disabled = isLoading;
  adviceIdInput.disabled = isLoading;

  if (isLoading) {
    errorMessage.hidden = true;
    errorMessage.textContent = "";
    setStatus("Se încarcă...", "is-loading");
  }
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  setStatus("Eroare", "is-error");
}

function countWords(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString("ro-RO", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

async function fetchAdvice() {
  const rawId = adviceIdInput.value.trim();
  let endpoint = `${BASE_API_URL}?t=${Date.now()}`;

  if (rawId !== "") {
    const parsedId = Number(rawId);
    if (!Number.isInteger(parsedId) || parsedId < 1) {
      showError("Te rog introdu un ID valid (număr întreg pozitiv).");
      return;
    }
    endpoint = `${BASE_API_URL}/${parsedId}?t=${Date.now()}`;
  }

  console.log(`[Advice API] Pornire cerere către: ${endpoint}`);
  setLoadingState(true);

  try {
    const response = await fetch(endpoint, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.slip) {
      const apiError = data.message?.text || "Nu s-a găsit niciun sfat pentru acest ID.";
      throw new Error(apiError);
    }

    console.log("[Advice API] Succes! Răspuns JSON primit:", data);

    const { id, advice } = data.slip;
    const charLength = advice.length;
    const wordCount = countWords(advice);

    adviceText.textContent = advice;
    adviceIdCell.textContent = `#${id}`;
    adviceLengthCell.textContent = `${charLength} caractere`;
    adviceWordsCell.textContent = `${wordCount} cuvinte`;
    adviceSourceCell.textContent = "Advice Slip API";
    adviceUpdatedCell.textContent = formatCurrentTime();

    setStatus("Activ");
  } catch (error) {
    console.error("[Advice API] Eroare la preluarea sfatului:", error);
    showError(`Nu s-a putut încărca sfatul: ${error.message}`);
  } finally {
    // Se execută mereu (atât la succes, cât și la eroare/Offline)
    setLoadingState(false);
  }
}

generateBtn.addEventListener("click", fetchAdvice);

adviceIdInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    fetchAdvice();
  }
});
