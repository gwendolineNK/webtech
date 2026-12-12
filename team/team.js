const departments = [
  {
    name: "IT",
    mitarbeitende: [
      { name: "Lena Vogel", rolle: "Administratorin", email: "l.vogel@firma.de" },
      { name: "Jonas Kraft", rolle: "Entwickler", email: "j.kraft@firma.de" },
      { name: "Aylin Demir", rolle: "Security-Analystin", email: "a.demir@firma.de" }
    ]
  },
  {
    name: "Marketing",
    mitarbeitende: [
      { name: "Tim Berger", rolle: "Teamleiter", email: "t.berger@firma.de" },
      { name: "Sara Klein", rolle: "Social Media", email: "s.klein@firma.de" }
    ]
  },
  {
    name: "Buchhaltung",
    mitarbeitende: [
      { name: "Paul Schmitz", rolle: "Buchhalter", email: "p.schmitz@firma.de" }
    ]
  }
];

// ---------- Vorbereitete Hilfsfunktionen (nicht verändern) ----------

function findDepartmentByName(name) {
  return departments.find((department) => department.name === name);
}

function removeAllChildren(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

function markAsSelected(element) {
  document.querySelectorAll("#departments-box li").forEach((li) => li.classList.remove("selected"));
  element.classList.add("selected");
}

// ---------- Ihre Lösung ----------

// TODO: Ihre Lösung hier
