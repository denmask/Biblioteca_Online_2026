let libri = [
  {
    id: "1",
    titolo: "Il Nome della Rosa",
    autore: "Umberto Eco",
    anno: 1980,
    genere: "Narrativa",
    descrizione: "Un giallo medievale ricco di colpi di scena e riflessioni filosofiche.",
    copie: 3,
    stato: "disponibile",
  },
  {
    id: "2",
    titolo: "Storia della Filosofia Occidentale",
    autore: "Bertrand Russell",
    anno: 1945,
    genere: "Filosofia",
    descrizione: "Un viaggio attraverso il pensiero occidentale dai presocratici al XX secolo.",
    copie: 1,
    stato: "prestito",
  },
  {
    id: "3",
    titolo: "Fondazione",
    autore: "Isaac Asimov",
    anno: 1951,
    genere: "Fantascienza",
    descrizione: "Il capolavoro della fantascienza classica sulla caduta e rinascita di un impero galattico.",
    copie: 4,
    stato: "disponibile",
  },
  {
    id: "4",
    titolo: "Il Giovane Holden",
    autore: "J.D. Salinger",
    anno: 1951,
    genere: "Narrativa",
    descrizione: "Un classico della letteratura americana sulla ribellione giovanile.",
    copie: 2,
    stato: "riservato",
  },
  {
    id: "5",
    titolo: "Breve Storia del Tempo",
    autore: "Stephen Hawking",
    anno: 1988,
    genere: "Saggistica",
    descrizione: "Divulgazione scientifica sulla cosmologia e i buchi neri.",
    copie: 2,
    stato: "disponibile",
  },
  {
    id: "6",
    titolo: "La Città della Gioia",
    autore: "Dominique Lapierre",
    anno: 1985,
    genere: "Narrativa",
    descrizione: "Un romanzo che esplora la vita nella Calcutta più povera.",
    copie: 1,
    stato: "prestito",
  },
];

let prestiti = [
  {
    id: "p1",
    libroId: "2",
    libroTitolo: "Storia della Filosofia Occidentale",
    lettoreNome: "Mario Rossi",
    lettoreEmail: "mario.rossi@email.it",
    dataInizio: "2024-01-15",
    dataFine: "2024-02-15",
    stato: "attivo",
  },
  {
    id: "p2",
    libroId: "6",
    libroTitolo: "La Città della Gioia",
    lettoreNome: "Laura Bianchi",
    lettoreEmail: "laura.bianchi@email.it",
    dataInizio: "2024-01-20",
    dataFine: "2024-02-20",
    stato: "attivo",
  },
];

let utenti = [
  {
    id: "u1",
    nome: "Mario",
    cognome: "Rossi",
    email: "mario.rossi@email.it",
    telefono: "3331234567",
    dataNascita: "1985-06-15",
    dataIscrizione: "2024-01-10",
    prestitiCount: 1,
  },
  {
    id: "u2",
    nome: "Laura",
    cognome: "Bianchi",
    email: "laura.bianchi@email.it",
    telefono: "3337654321",
    dataNascita: "1990-09-22",
    dataIscrizione: "2024-01-18",
    prestitiCount: 1,
  },
];

let currentEditId = null;
let currentPrestitoLibro = null;

// --------------------- UTILITY ---------------------
function showToast(message, type = "green") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function aggiornaStatistiche() {
  const totali = libri.length;
  const disponibili = libri.filter((l) => l.stato === "disponibile").length;
  const inPrestito = prestiti.filter((p) => p.stato === "attivo").length;

  const statTotali = document.getElementById("statTotali");
  const statDisponibili = document.getElementById("statDisponibili");
  const statPrestiti = document.getElementById("statPrestiti");

  if (statTotali) statTotali.textContent = totali;
  if (statDisponibili) statDisponibili.textContent = disponibili;
  if (statPrestiti) statPrestiti.textContent = inPrestito;
}

function salvaSuLocalStorage() {
  localStorage.setItem("bibliohub_libri", JSON.stringify(libri));
  localStorage.setItem("bibliohub_prestiti", JSON.stringify(prestiti));
  localStorage.setItem("bibliohub_utenti", JSON.stringify(utenti));
}

function caricaDaLocalStorage() {
  const storedLibri = localStorage.getItem("bibliohub_libri");
  const storedPrestiti = localStorage.getItem("bibliohub_prestiti");
  const storedUtenti = localStorage.getItem("bibliohub_utenti");

  if (storedLibri) libri = JSON.parse(storedLibri);
  if (storedPrestiti) prestiti = JSON.parse(storedPrestiti);
  if (storedUtenti) utenti = JSON.parse(storedUtenti);
}

function showPage(pageId) {
  // Nascondi tutte le pagine
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  const activePage = document.getElementById(`page-${pageId}`);
  if (activePage) {
    activePage.classList.add("active");
  }

  document.querySelectorAll(".nav-a").forEach((link) => {
    const linkPage = link.getAttribute("data-page");
    if (linkPage === pageId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  document.querySelectorAll(".sb-a").forEach((link) => {
    const sbPage = link.getAttribute("data-sb");
    if (sbPage === pageId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  if (pageId === "home") renderHome();
  if (pageId === "catalogo") renderCatalogo();
  if (pageId === "gestione") renderGestione();
  if (pageId === "prestiti") renderPrestiti();
  if (pageId === "utenti") renderUtenti();

  const navLinks = document.getElementById("navLinks");
  const hamburger = document.getElementById("hamburger");
  if (navLinks && hamburger && navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("navLinks");
  const hamburger = document.getElementById("hamburger");
  navLinks.classList.toggle("open");
  hamburger.classList.toggle("open");
}

function renderHome() {
  const ultimiLibri = [...libri].slice(-4).reverse();
  const container = document.getElementById("homeCards");
  if (!container) return;

  if (ultimiLibri.length === 0) {
    container.innerHTML =
      '<p class="empty-msg">Nessun libro presente in biblioteca.</p>';
    return;
  }

  container.innerHTML = ultimiLibri
    .map(
      (libro) => `
    <div class="book-card" onclick="apriDettaglioLibro('${libro.id}')">
      <span class="card-genre">${libro.genere}</span>
      <h3 class="card-title">${escapeHtml(libro.titolo)}</h3>
      <p class="card-author">${escapeHtml(libro.autore)}</p>
      <p class="card-desc">${
        libro.descrizione
          ? escapeHtml(libro.descrizione.substring(0, 80)) +
            (libro.descrizione.length > 80 ? "..." : "")
          : "Nessuna descrizione disponibile."
      }</p>
      <div class="card-meta">
        <span class="card-anno">${libro.anno}</span>
        <span class="card-status status-${
          libro.stato
        }">${getStatoLabel(libro.stato)}</span>
      </div>
    </div>
  `
    )
    .join("");
}

function getStatoLabel(stato) {
  const labels = {
    disponibile: "Disponibile",
    prestito: "In prestito",
    riservato: "Riservato",
  };
  return labels[stato] || stato;
}

function renderCatalogo() {
  const searchTerm = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const genereFilter = document.getElementById("filterGenere")?.value || "all";
  const statoFilter = document.getElementById("filterStato")?.value || "all";

  let filtered = [...libri];

  if (searchTerm) {
    filtered = filtered.filter(
      (l) =>
        l.titolo.toLowerCase().includes(searchTerm) ||
        l.autore.toLowerCase().includes(searchTerm)
    );
  }

  if (genereFilter !== "all") {
    filtered = filtered.filter((l) => l.genere === genereFilter);
  }

  if (statoFilter !== "all") {
    filtered = filtered.filter((l) => l.stato === statoFilter);
  }

  const container = document.getElementById("catalogoCards");
  const emptyMsg = document.getElementById("catalogoEmpty");

  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = "";
    if (emptyMsg) emptyMsg.style.display = "block";
    return;
  }

  if (emptyMsg) emptyMsg.style.display = "none";

  container.innerHTML = filtered
    .map(
      (libro) => `
    <div class="book-card">
      <span class="card-genre">${libro.genere}</span>
      <h3 class="card-title">${escapeHtml(libro.titolo)}</h3>
      <p class="card-author">${escapeHtml(libro.autore)}</p>
      <div class="card-meta">
        <span class="card-anno">Anno: ${libro.anno}</span>
        <span class="card-anno">Copie: ${libro.copie}</span>
      </div>
      <div class="card-status status-${libro.stato}" style="margin-bottom:12px;">
        ${getStatoLabel(libro.stato)}
      </div>
      <div class="card-actions">
        <button class="btn-icon" onclick="apriDettaglioLibro('${libro.id}')">📖 Dettagli</button>
        <button class="btn-icon" onclick="apriModalPrestito('${libro.id}')" ${
        libro.stato !== "disponibile" ? "disabled style='opacity:0.5'" : ""
      }>📚 Prestito</button>
      </div>
    </div>
  `
    )
    .join("");
}

function goFilter(genere) {
  showPage("catalogo");
  setTimeout(() => {
    const filterSelect = document.getElementById("filterGenere");
    if (filterSelect) {
      filterSelect.value = genere === "all" ? "all" : genere;
      renderCatalogo();
    }
  }, 100);
}

function renderGestione() {
  const tbody = document.getElementById("gestioneBody");
  if (!tbody) return;

  tbody.innerHTML = libri
    .map(
      (libro) => `
    <tr>
      <td>${escapeHtml(libro.titolo)}</td>
      <td>${escapeHtml(libro.autore)}</td>
      <td>${libro.genere}</td>
      <td>${libro.anno}</td>
      <td>${libro.copie}</td>
      <td><span class="card-status status-${libro.stato}">${getStatoLabel(
        libro.stato
      )}</span></td>
      <td class="td-actions">
        <button class="btn-icon" onclick="modificaLibro('${libro.id}')">✏️</button>
        <button class="btn-icon danger" onclick="eliminaLibro('${libro.id}')">🗑️</button>
      </td>
    </tr>
  `
    )
    .join("");
}

function openModal(editLibro = null) {
  const modal = document.getElementById("modalOverlay");
  const title = document.getElementById("modalTitle");

  if (editLibro) {
    currentEditId = editLibro.id;
    title.textContent = "Modifica Libro";
    document.getElementById("mTitolo").value = editLibro.titolo;
    document.getElementById("mAutore").value = editLibro.autore;
    document.getElementById("mAnno").value = editLibro.anno;
    document.getElementById("mGenere").value = editLibro.genere;
    document.getElementById("mCopie").value = editLibro.copie;
    document.getElementById("mStato").value = editLibro.stato;
    document.getElementById("mDescrizione").value = editLibro.descrizione || "";
  } else {
    currentEditId = null;
    title.textContent = "Aggiungi Libro";
    document.getElementById("mTitolo").value = "";
    document.getElementById("mAutore").value = "";
    document.getElementById("mAnno").value = "";
    document.getElementById("mGenere").value = "";
    document.getElementById("mCopie").value = "";
    document.getElementById("mStato").value = "disponibile";
    document.getElementById("mDescrizione").value = "";
  }

  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("modalOverlay");
  modal.classList.remove("open");
  currentEditId = null;
}

function salvaLibro() {
  const titolo = document.getElementById("mTitolo").value.trim();
  const autore = document.getElementById("mAutore").value.trim();
  const anno = parseInt(document.getElementById("mAnno").value);
  const genere = document.getElementById("mGenere").value;
  const copie = parseInt(document.getElementById("mCopie").value) || 1;
  const stato = document.getElementById("mStato").value;
  const descrizione = document.getElementById("mDescrizione").value.trim();

  if (!titolo || !autore) {
    showToast("Titolo e Autore sono obbligatori", "red");
    return;
  }

  if (currentEditId) {
    const index = libri.findIndex((l) => l.id === currentEditId);
    if (index !== -1) {
      libri[index] = {
        ...libri[index],
        titolo,
        autore,
        anno,
        genere,
        copie,
        stato,
        descrizione,
      };
      showToast("Libro modificato con successo", "green");
    }
  } else {
    const newId = Date.now().toString();
    libri.push({
      id: newId,
      titolo,
      autore,
      anno: anno || new Date().getFullYear(),
      genere: genere || "Narrativa",
      copie: copie || 1,
      stato,
      descrizione,
    });
    showToast("Libro aggiunto con successo", "green");
  }

  salvaSuLocalStorage();
  aggiornaStatistiche();
  closeModal();

  renderHome();
  renderCatalogo();
  renderGestione();
}

function modificaLibro(id) {
  const libro = libri.find((l) => l.id === id);
  if (libro) {
    openModal(libro);
  }
}

function eliminaLibro(id) {
  if (confirm("Sei sicuro di voler eliminare questo libro?")) {
    // Verifica se ci sono prestiti attivi
    const hasActivePrestiti = prestiti.some(
      (p) => p.libroId === id && p.stato === "attivo"
    );
    if (hasActivePrestiti) {
      showToast(
        "Non puoi eliminare un libro con prestiti attivi",
        "red"
      );
      return;
    }

    libri = libri.filter((l) => l.id !== id);
    salvaSuLocalStorage();
    aggiornaStatistiche();
    renderHome();
    renderCatalogo();
    renderGestione();
    showToast("Libro eliminato con successo", "green");
  }
}

function apriDettaglioLibro(id) {
  const libro = libri.find((l) => l.id === id);
  if (!libro) return;

  alert(
    `📖 ${libro.titolo}\n✍️ Autore: ${libro.autore}\n📚 Genere: ${libro.genere}\n📅 Anno: ${libro.anno}\n📊 Copie: ${libro.copie}\n\n${libro.descrizione || "Nessuna descrizione"}\n\nStato: ${getStatoLabel(libro.stato)}`
  );
}

function apriModalPrestito(libroId) {
  const libro = libri.find((l) => l.id === libroId);
  if (!libro || libro.stato !== "disponibile") {
    showToast("Questo libro non è disponibile per il prestito", "red");
    return;
  }

  currentPrestitoLibro = libro;
  const modal = document.getElementById("modalPrestito");
  document.getElementById("pLibro").value = `${libro.titolo} - ${libro.autore}`;
  document.getElementById("pNome").value = "";
  document.getElementById("pEmail").value = "";

  const oggi = new Date().toISOString().split("T")[0];
  const tra30Giorni = new Date();
  tra30Giorni.setDate(tra30Giorni.getDate() + 30);
  document.getElementById("pDataInizio").value = oggi;
  document.getElementById("pDataFine").value = tra30Giorni
    .toISOString()
    .split("T")[0];

  modal.classList.add("open");
}

function closeModalPrestito() {
  const modal = document.getElementById("modalPrestito");
  modal.classList.remove("open");
  currentPrestitoLibro = null;
}

function confermaPrestito() {
  if (!currentPrestitoLibro) {
    showToast("Errore: nessun libro selezionato", "red");
    return;
  }

  const nome = document.getElementById("pNome").value.trim();
  const email = document.getElementById("pEmail").value.trim();
  const dataInizio = document.getElementById("pDataInizio").value;
  const dataFine = document.getElementById("pDataFine").value;

  if (!nome) {
    showToast("Inserisci il nome del lettore", "red");
    return;
  }

  const libroIndex = libri.findIndex((l) => l.id === currentPrestitoLibro.id);
  if (libroIndex !== -1) {
    libri[libroIndex].stato = "prestito";
  }

  const newPrestito = {
    id: "p" + Date.now(),
    libroId: currentPrestitoLibro.id,
    libroTitolo: currentPrestitoLibro.titolo,
    lettoreNome: nome,
    lettoreEmail: email || "non specificata",
    dataInizio,
    dataFine,
    stato: "attivo",
  };
  prestiti.push(newPrestito);

  let utenteEsistente = utenti.find(
    (u) => u.email === email && email !== "non specificata"
  );
  if (utenteEsistente) {
    utenteEsistente.prestitiCount = (utenteEsistente.prestitiCount || 0) + 1;
  } else if (email !== "non specificata") {
    const nomeSplit = nome.split(" ");
    utenti.push({
      id: "u" + Date.now(),
      nome: nomeSplit[0] || nome,
      cognome: nomeSplit.slice(1).join(" ") || "",
      email,
      telefono: "",
      dataNascita: "",
      dataIscrizione: new Date().toISOString().split("T")[0],
      prestitiCount: 1,
    });
  }

  salvaSuLocalStorage();
  aggiornaStatistiche();
  renderCatalogo();
  renderGestione();
  renderPrestiti();
  renderUtenti();
  closeModalPrestito();

  showToast(
    `Prestito di "${currentPrestitoLibro.titolo}" registrato per ${nome}`,
    "green"
  );
}

function renderPrestiti() {
  const tbody = document.getElementById("prestitiBody");
  const emptyMsg = document.getElementById("prestitiEmpty");

  const prestitiAttivi = prestiti.filter((p) => p.stato === "attivo");

  if (!tbody) return;

  if (prestitiAttivi.length === 0) {
    tbody.innerHTML = "";
    if (emptyMsg) emptyMsg.style.display = "block";
    return;
  }

  if (emptyMsg) emptyMsg.style.display = "none";

  const oggi = new Date();
  tbody.innerHTML = prestitiAttivi
    .map((prestito) => {
      const dataFine = new Date(prestito.dataFine);
      const isScaduto = dataFine < oggi;
      return `
      <tr>
        <td>${escapeHtml(prestito.libroTitolo)}</td>
        <td>${escapeHtml(prestito.lettoreNome)}</td>
        <td>${escapeHtml(prestito.lettoreEmail)}</td>
        <td>${prestito.dataInizio}</td>
        <td style="${isScaduto ? "color:#c0392b; font-weight:bold;" : ""}">
          ${prestito.dataFine} ${isScaduto ? "⚠️ SCADUTO" : ""}
        </td>
        <td><span class="card-status status-prestito">Attivo</span></td>
        <td class="td-actions">
          <button class="btn-icon" onclick="restituisciLibro('${prestito.id}')">↩️ Restituisci</button>
        </td>
      </tr>
    `;
    })
    .join("");
}

function restituisciLibro(prestitoId) {
  const prestito = prestiti.find((p) => p.id === prestitoId);
  if (!prestito) return;

  if (confirm(`Registrare la restituzione di "${prestito.libroTitolo}"?`)) {
    prestito.stato = "restituito";

    // Aggiorna stato libro a disponibile
    const libro = libri.find((l) => l.id === prestito.libroId);
    if (libro) {
      libro.stato = "disponibile";
    }

    salvaSuLocalStorage();
    aggiornaStatistiche();
    renderCatalogo();
    renderGestione();
    renderPrestiti();
    showToast(`Restituzione registrata per "${prestito.libroTitolo}"`, "green");
  }
}

function openModalUtente(editUtente = null) {
  const modal = document.getElementById("modalUtente");
  if (editUtente) {
    document.getElementById("uNome").value = editUtente.nome;
    document.getElementById("uCognome").value = editUtente.cognome;
    document.getElementById("uEmail").value = editUtente.email;
    document.getElementById("uTel").value = editUtente.telefono || "";
    document.getElementById("uNascita").value = editUtente.dataNascita || "";
  } else {
    document.getElementById("uNome").value = "";
    document.getElementById("uCognome").value = "";
    document.getElementById("uEmail").value = "";
    document.getElementById("uTel").value = "";
    document.getElementById("uNascita").value = "";
  }
  modal.classList.add("open");
}

function closeModalUtente() {
  const modal = document.getElementById("modalUtente");
  modal.classList.remove("open");
}

function salvaUtente() {
  const nome = document.getElementById("uNome").value.trim();
  const cognome = document.getElementById("uCognome").value.trim();
  const email = document.getElementById("uEmail").value.trim();
  const telefono = document.getElementById("uTel").value.trim();
  const dataNascita = document.getElementById("uNascita").value;

  if (!nome || !cognome || !email) {
    showToast("Nome, cognome ed email sono obbligatori", "red");
    return;
  }

  if (utenti.some((u) => u.email === email)) {
    showToast("Email già registrata", "red");
    return;
  }

  const nuovoUtente = {
    id: "u" + Date.now(),
    nome,
    cognome,
    email,
    telefono,
    dataNascita,
    dataIscrizione: new Date().toISOString().split("T")[0],
    prestitiCount: 0,
  };

  utenti.push(nuovoUtente);
  salvaSuLocalStorage();
  renderUtenti();
  closeModalUtente();
  showToast(`Lettore ${nome} ${cognome} registrato con successo`, "green");
}

function renderUtenti() {
  const tbody = document.getElementById("utentiBody");
  const emptyMsg = document.getElementById("utentiEmpty");

  if (!tbody) return;

  if (utenti.length === 0) {
    tbody.innerHTML = "";
    if (emptyMsg) emptyMsg.style.display = "block";
    return;
  }

  if (emptyMsg) emptyMsg.style.display = "none";

  tbody.innerHTML = utenti
    .map(
      (utente) => `
    <tr>
      <td>${escapeHtml(utente.nome)} ${escapeHtml(utente.cognome)}</td>
      <td>${escapeHtml(utente.email)}</td>
      <td>${utente.telefono || "-"}</td>
      <td>${utente.dataIscrizione}</td>
      <td>${utente.prestitiCount || 0}</td>
      <td class="td-actions">
        <button class="btn-icon danger" onclick="eliminaUtente('${utente.id}')">🗑️</button>
      </td>
    </tr>
  `
    )
    .join("");
}

function eliminaUtente(id) {
  if (confirm("Sei sicuro di voler eliminare questo lettore?")) {
    utenti = utenti.filter((u) => u.id !== id);
    salvaSuLocalStorage();
    renderUtenti();
    showToast("Lettore eliminato", "green");
  }
}

function inviaContatto(event) {
  event.preventDefault();
  const nome = document.getElementById("cNome").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const oggetto = document.getElementById("cOggetto").value;
  const messaggio = document.getElementById("cMessaggio").value.trim();

  if (!nome || !email || !messaggio) {
    showToast("Compila tutti i campi obbligatori", "red");
    return;
  }

  showToast(
    `Grazie ${nome}! Il tuo messaggio è stato inviato. Ti risponderemo al più presto.`,
    "green"
  );

  document.getElementById("cNome").value = "";
  document.getElementById("cEmail").value = "";
  document.getElementById("cOggetto").value = "";
  document.getElementById("cMessaggio").value = "";
}

function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function init() {
  caricaDaLocalStorage();
  aggiornaStatistiche();
  renderHome();
  renderCatalogo();
  renderGestione();
  renderPrestiti();
  renderUtenti();

  window.addEventListener("scroll", () => {
    const topnav = document.getElementById("topnav");
    if (window.scrollY > 10) {
      topnav.classList.add("scrolled");
    } else {
      topnav.classList.remove("scrolled");
    }
  });
}

init();