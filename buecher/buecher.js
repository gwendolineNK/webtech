const books = [
  {
    titel: "Der Process",
    details: {
      Autor: ["Franz Kafka"],
      Erscheinungsjahr: ["1925"],
      Genres: ["Roman", "Klassiker"],
      Formate: ["Taschenbuch", "E-Book"]
    }
  },
  {
    titel: "Clean Code",
    details: {
      Autor: ["Robert C. Martin"],
      Erscheinungsjahr: ["2008"],
      Genres: ["Sachbuch", "Informatik"],
      Formate: ["Gebunden", "E-Book", "Hörbuch"]
    }
  },
  {
    titel: "Die unendliche Geschichte",
    details: {
      Autor: ["Michael Ende"],
      Erscheinungsjahr: ["1979"],
      Genres: ["Fantasy", "Jugendbuch"],
      Formate: ["Gebunden", "Taschenbuch"]
    }
  }
];

// ---------- Vorbereitete Hilfsfunktionen (nicht verändern) ----------

function findBookByTitle(titel) {
  return books.find((book) => book.titel === titel);
}

function removeAllChildren(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

function markAsSelected(element) {
  document.querySelectorAll("#books-box li").forEach((li) => li.classList.remove("selected"));
  element.classList.add("selected");
}

// ---------- Ihre Lösung ----------

// TODO: Ihre Lösung hier
