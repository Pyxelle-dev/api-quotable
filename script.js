const quoteEl  = document.getElementById("quote");
const authorEl = document.getElementById("author");
const statusEl = document.getElementById("status");
const btnNew   = document.getElementById("new");

// API choisie : DummyJSON random quote → { quote, author }
const API_URL = "https://dummyjson.com/quotes/random";

async function fetchRandom() {
  statusEl.textContent = "Chargement…";
  btnNew.disabled = true;

  try {
    const r = await fetch(API_URL, { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);

    const data = await r.json(); // { quote, author }
    // console.log(data); // utile si tu veux voir la structure dans la console

    quoteEl.textContent  = `“${data.quote}”`;
    authorEl.textContent = `— ${data.author}`;
    statusEl.textContent = "";
  } catch (e) {
    console.error(e);
    statusEl.textContent = "Erreur de chargement. Réessaie.";
  } finally {
    btnNew.disabled = false;
  }
}

// Premier affichage à l’ouverture de la page
fetchRandom();

// Nouvelle citation au clic
btnNew.addEventListener("click", fetchRandom);