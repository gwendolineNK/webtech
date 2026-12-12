const http = require("http");
// TODO: Ihre Lösung hier

// ---------- Vorbereitete Hilfsfunktion (nicht verändern) ----------
function readQueryParameter(url, name) {
  const query = url.split("?")[1];
  if (!query) return undefined;
  for (const paar of query.split("&")) {
    const [schluessel, wert] = paar.split("=");
    if (schluessel === name) return decodeURIComponent(wert || "");
  }
  return undefined;
}

// ---------- Ihre Lösung ----------
// TODO: Ihre Lösung hier
