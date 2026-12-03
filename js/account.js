const emailAccount = document.getElementById("email-account");
const formPassword = document.getElementById("form-password");
const passwordAttuale = document.getElementById("password-attuale");
const nuovaPassword = document.getElementById("nuova-password");
const confermaPassword = document.getElementById("conferma-password");
const pulsanteCambiaPassword = document.getElementById("pulsante-cambia-password");
const messaggioAccount = document.getElementById("messaggio-account");
const pulsanteEsci = document.getElementById("esci-account");

// Shows the email of the signed-in account; invalid sessions go back to the login page.
async function caricaAccount() {
  try {
    const dati = await leggiAccount();
    emailAccount.textContent = dati.email;
  } catch (errore) {
    if (errore.stato === 401) {
      window.location.href = "accesso.html";
      return;
    }

    console.error("Errore nel caricamento dell'account:", errore);
    emailAccount.textContent = "non disponibile";
    messaggioAccount.textContent = errore.message;
  }
}

formPassword.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  if (nuovaPassword.value !== confermaPassword.value) {
    messaggioAccount.textContent = "Le due nuove password non coincidono.";
    return;
  }

  pulsanteCambiaPassword.disabled = true;
  messaggioAccount.textContent = "Cambio password in corso…";

  try {
    await cambiaPassword(passwordAttuale.value, nuovaPassword.value);
    formPassword.reset();
    messaggioAccount.textContent = "Password cambiata.";
  } catch (errore) {
    console.error("Errore nel cambio password:", errore);
    messaggioAccount.textContent = errore.message;
  } finally {
    pulsanteCambiaPassword.disabled = false;
  }
});

const formElimina = document.getElementById("form-elimina");
const passwordElimina = document.getElementById("password-elimina");
const confermaElimina = document.getElementById("conferma-elimina");
const pulsanteEliminaAccount = document.getElementById("pulsante-elimina-account");
const messaggioElimina = document.getElementById("messaggio-elimina");

formElimina.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  if (!confermaElimina.checked) {
    messaggioElimina.textContent = "Spunta la casella per confermare.";
    return;
  }

  pulsanteEliminaAccount.disabled = true;
  messaggioElimina.textContent = "Eliminazione in corso…";

  try {
    await eliminaAccount(passwordElimina.value);
    // The account is gone, so the saved token is useless: remove it locally.
    rimuoviToken();
    window.location.href = "accesso.html";
  } catch (errore) {
    console.error("Errore nell'eliminazione dell'account:", errore);
    messaggioElimina.textContent = errore.message;
    pulsanteEliminaAccount.disabled = false;
  }
});

pulsanteEsci.addEventListener("click", async () => {
  await esci();
  window.location.href = "accesso.html";
});

if (haAccesso()) {
  caricaAccount();
} else {
  window.location.href = "accesso.html";
}
