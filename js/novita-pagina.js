const listaNovita = document.getElementById("lista-novita");

function formattaDataNovita(iso) {
  const data = new Date(iso);

  if (Number.isNaN(data.getTime())) {
    return iso;
  }

  return data.toLocaleString("it-IT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Rome",
  });
}

if (NOVITA.length === 0) {
  const vuoto = document.createElement("p");
  vuoto.textContent = "Ancora nessuna novità registrata.";
  listaNovita.appendChild(vuoto);
}

NOVITA.forEach((voce) => {
  const scheda = document.createElement("article");
  scheda.className = "scheda";

  const titolo = document.createElement("h2");
  titolo.textContent = `Versione ${voce.versione}`;

  const descrizione = document.createElement("p");
  descrizione.textContent = voce.descrizione;

  const data = document.createElement("time");
  data.dateTime = voce.data;
  data.textContent = formattaDataNovita(voce.data);

  scheda.append(titolo, descrizione, data);
  listaNovita.appendChild(scheda);
});
