// Recupero dei passaggi più pertinenti dalla base di conoscenza (BM25 semplice, tutto nel browser).
// Nessun embedding: per pochi luoghi e poche frasi basta e non serve un'altra API.

const STOP = new Set(("il lo la i gli le un uno una di a da in con su per tra fra e o ma che chi cosa come " +
  "quando dove perché perche è e' sono era fu del dello della dei degli delle al allo alla ai agli alle " +
  "dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle " +
  "questo questa quello quella mi ti ci si ne non più piu anche oggi qui qua").split(" "));

function tokenize(text) {
  return text.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 1 && !STOP.has(w))
    .map(w => w.length > 4 ? w.slice(0, w.length - 1) : w); // stemming grezzo: costruit-o/a/i
}

function buildIndex(places) {
  const docs = [];
  for (const p of places) {
    p.chunks.forEach((text, i) => docs.push({ placeId: p.id, place: p.name, i, text, toks: tokenize(p.name + " " + text) }));
  }
  const df = new Map();
  for (const d of docs) for (const t of new Set(d.toks)) df.set(t, (df.get(t) || 0) + 1);
  const avgLen = docs.reduce((s, d) => s + d.toks.length, 0) / Math.max(docs.length, 1);
  return { docs, df, avgLen, N: docs.length };
}

function search(index, query, { placeId = null, k = 3 } = {}) {
  const q = tokenize(query);
  const k1 = 1.2, b = 0.75;
  const scored = index.docs
    .filter(d => !placeId || d.placeId === placeId)
    .map(d => {
      let s = 0;
      for (const t of q) {
        const tf = d.toks.filter(x => x === t).length;
        if (!tf) continue;
        const n = index.df.get(t) || 0;
        const idf = Math.log(1 + (index.N - n + 0.5) / (n + 0.5));
        s += idf * (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * d.toks.length / index.avgLen));
      }
      return { ...d, score: s };
    })
    .sort((a, b) => b.score - a.score || a.i - b.i);
  // Se la domanda è generica ("raccontami di più") nessun passaggio ha punteggio:
  // restituisco comunque i primi passaggi del luogo inquadrato, in ordine.
  // Con un luogo già riconosciuto i passaggi sono pochi: metto prima quelli che contengono le parole della
  // domanda e poi tutti gli altri, così al modello arriva anche ciò che è scritto con parole diverse
  // ("statua a cavallo" vs "monumento equestre"). Senza luogo restituisco solo i passaggi pertinenti.
  if (placeId) return scored.slice(0, k);
  return scored.filter(d => d.score > 0).slice(0, k);
}

if (typeof module !== "undefined") module.exports = { tokenize, buildIndex, search };
