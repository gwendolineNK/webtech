// Vorbereitetes Modul (nicht verändern): erzeugt die Grundstruktur des HTML-Dokuments.
module.exports = function base(titel, inhalt) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>${titel}</title>
</head>
<body>
${inhalt}
</body>
</html>`;
};
