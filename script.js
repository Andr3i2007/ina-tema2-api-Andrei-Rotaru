const API_URL = "https://api.adviceslip.com/advice";

const adviceText = document.getElementById("adviceText");
const statusBadge = document.getElementById("statusBadge");
const loadingMessage = document.getElementById("loadingMessage");
const errorBox = document.getElementById("errorBox");
const fetchBtn = document.getElementById("fetchBtn");

const metaId = document.getElementById("metaId");
const metaChars = document.getElementById("metaChars");
const metaSource = document.getElementById("metaSource");
const metaTime = document.getElementById("metaTime");

function setBadge(text, variant) {
  statusBadge.textContent = text;
  statusBadge.className = `badge badge--${variant}`;
}

async function fetchAdvice() {
  // Stare inițială de încărcare
  fetchBtn.disabled = true;
  loadingMessage.classList.remove("hidden");
  errorBox.classList.add("hidden");
  errorBox.textContent = "";
  setBadge("Se încarcă", "loading");

  console.log("Pornire cerere către Advice Slip API:", API_URL);

  try {
    const response = await fetch(API_URL, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`Eroare HTTP! Cod status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Obiect JSON primit:", data);

    if (!data.slip || typeof data.slip.advice !== "string") {
      throw new Error("Formatul răspunsului primit de la API este invalid.");
    }

    const { id, advice } = data.slip;
    const fetchTime = new Date().toLocaleTimeString("ro-RO");

    // Actualizare UI și tabel metadate
    adviceText.textContent = `„${advice}”`;
    metaId.textContent = `#${id}`;
    metaChars.textContent = `${advice.length} caractere`;
    metaSource.textContent = "Advice Slip API (api.adviceslip.com)";
    metaTime.textContent = fetchTime;

    setBadge("Activ", "success");
  } catch (error) {
    console.error("Eroare la preluarea sfatului:", error);

    errorBox.textContent = `Nu s-a putut încărca sfatul: ${error.message}`;
    errorBox.classList.remove("hidden");
    setBadge("Eroare", "error");
  } finally {
    loadingMessage.classList.add("hidden");
    fetchBtn.disabled = false;
  }
}

fetchBtn.addEventListener("click", fetchAdvice);
document.addEventListener("DOMContentLoaded", fetchAdvice);
