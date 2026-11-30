// Haetaan lomake ja vastausalue sivulta
const lomake = document.getElementById("palautelomake");
const vastaus = document.getElementById("vastaus");

// Kertoo, tuleeko tyhjennys lähetyksestä vai Tyhjennä-painikkeesta
let lahetysKaynnissa = false;

// Lomakkeen lähetys.
// HTML5 tarkistaa pakolliset kentät (required, type="email", pattern ...)
// ennen kuin tämä tapahtuma edes käynnistyy.
lomake.addEventListener("submit", function (tapahtuma) {
  // Estetään sivun uudelleenlataus
  tapahtuma.preventDefault();

  // 1. Luetaan käyttäjän syötteet
  const nimi = document.getElementById("nimi").value.trim();
  const sahkoposti = document.getElementById("sahkoposti").value.trim();
  const puhelin = document.getElementById("puhelin").value.trim();
  const aihe = document.getElementById("aihe").value;
  const viesti = document.getElementById("viesti").value.trim();

  // Valittu radiobutton
  const retkeily = document.querySelector('input[name="retkeily"]:checked').value;

  // Kaikki valitut checkboxit listaksi
  const valitutPuistot = [];
  document.querySelectorAll('input[name="puistot"]:checked').forEach(function (laatikko) {
    valitutPuistot.push(laatikko.value);
  });

  // 2. Kirjoitetaan tervehdys ja viesti lomakkeen alle.
  // Tyhjennetään ensin vanha vastaus.
  vastaus.innerHTML = "";

  const otsikko = document.createElement("h3");
  otsikko.textContent = "Kiitos viestistäsi, " + nimi + "!";

  const tiedot = document.createElement("p");
  tiedot.textContent =
    "Vastaamme sinulle osoitteeseen " + sahkoposti +
    (puhelin ? " tai numeroon " + puhelin : "") + ".";

  const lisatiedot = document.createElement("p");
  lisatiedot.textContent =
    "Retkeilet " + retkeily + ". Kiinnostavat puistot: " +
    (valitutPuistot.length > 0 ? valitutPuistot.join(", ") : "ei valittu") + ".";

  const aiheRivi = document.createElement("p");
  aiheRivi.innerHTML = "<strong>Aihe:</strong> ";
  aiheRivi.append(aihe);

  const viestiOtsikko = document.createElement("p");
  viestiOtsikko.innerHTML = "<strong>Viestisi:</strong>";

  const viestiTeksti = document.createElement("blockquote");
  viestiTeksti.textContent = viesti;

  vastaus.append(otsikko, tiedot, lisatiedot, aiheRivi, viestiOtsikko, viestiTeksti);
  vastaus.classList.add("nakyvissa");

  // Tyhjennetään lomake lähetyksen jälkeen (vastaus jää näkyviin)
  lahetysKaynnissa = true;
  lomake.reset();
  lahetysKaynnissa = false;
});

// Tyhjennä-painike piilottaa myös aiemman vastauksen
lomake.addEventListener("reset", function () {
  if (!lahetysKaynnissa) {
    vastaus.innerHTML = "";
    vastaus.classList.remove("nakyvissa");
  }
});