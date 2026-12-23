// Versione inglese: ogni testo italiano della pagina ha qui la sua traduzione.
(function () {
  const EN = {
"Sofia Lo Sardo, computer vision e agenti AI": "Sofia Lo Sardo, computer vision and AI agents",
"Computer vision e agenti AI": "Computer vision and AI agents",
"torino": "turin", "portfolio xr": "xr portfolio",
"Sviluppo sistemi di computer vision usando modelli di visione-linguaggio e tecnologie immersive. Per la tesi al Politecnico di Torino sto realizzando un assistente per visore che riconosce i passi di un montaggio. Qui trovi la tesi e altri progetti che ho fatto per conto mio.": "I develop computer vision systems using vision-language models and immersive technologies. For my thesis at Politecnico di Torino I am building a headset assistant that recognises the steps of an assembly. Here you will find the thesis and other projects I made on my own.",
"La guida di Torino in funzione": "The Turin guide in action",
"Foto: Luca Petrino e Sanjib Chaudhary, CC BY-SA 4.0, Wikimedia Commons": "Photos: Luca Petrino and Sanjib Chaudhary, CC BY-SA 4.0, Wikimedia Commons",
"Controllo qualità": "Quality control",
"In una linea di produzione quasi tutti i pezzi sono buoni, e i difetti sono rari e ogni volta diversi: raccogliere esempi per addestrare un modello è difficile. Ho messo a confronto due strade. PatchCore impara solo dai pezzi buoni e segnala tutto ciò che se ne discosta. Un Vision-Language Model generico, senza addestramento, riceve la foto e la domanda \"c'è un difetto?\".": "On a production line almost every part is good, and defects are rare and different each time, so it is hard to collect examples to train a model. I compared two approaches. PatchCore learns only from good parts and flags anything that differs from them. A generic Vision-Language Model, with no training, gets the photo and the question \"is there a defect?\".",
"È la stessa domanda della mia tesi, dove il modello riconosce i passi di un montaggio ma non distingue ancora un pezzo montato bene da uno montato male.": "It is the same question as in my thesis, where the model recognises the steps of an assembly but cannot yet tell a well-mounted part from a badly mounted one.",
"Dati": "Data",
"MVTec AD: 15 tipi di oggetti e superfici industriali, con i difetti segnati pixel per pixel.": "MVTec AD: 15 types of industrial objects and surfaces, with defects annotated pixel by pixel.",
"Riscritto in forma compatta: feature di una WideResNet-50, una memoria di pezzi d'immagine buoni, e la distanza da quella memoria come punteggio. Ne esce anche una mappa che indica dove sta il difetto.": "Re-implemented in compact form: WideResNet-50 features, a memory of good image patches, and the distance from that memory as the score. It also gives a map showing where the defect is.",
"Qwen2.5-VL-3B. Come punteggio uso la probabilità che risponda \"yes\", così posso confrontarlo con la stessa misura.": "Qwen2.5-VL-3B. The score is the probability that it answers \"yes\", so I can compare it with the same metric.",
"Misura": "Metric",
"AUROC sulle stesse immagini: 1 vuol dire che separa sempre i pezzi buoni dai difettosi, 0,5 che tira a caso.": "AUROC on the same images: 1 means it always separates good parts from defective ones, 0.5 means it is guessing.",
"Media su 15 categorie": "Mean over 15 categories", "AUROC immagine": "Image AUROC", "AUROC pixel": "Pixel AUROC",
"PatchCore, solo pezzi buoni": "PatchCore, good parts only", "VLM senza addestramento": "VLM, no training", "non calcolata": "not computed",
"Sulle stesse 600 immagini date al VLM, PatchCore arriva a 0,987. Tempo per immagine: circa 150 ms PatchCore, 550 ms il VLM.": "On the same 600 images given to the VLM, PatchCore reaches 0.987. Time per image: about 150 ms for PatchCore, 550 ms for the VLM.",
"PatchCore non ha mai visto un difetto, eppure li trova quasi tutti e sa dove sono. Il VLM intuisce qualcosa, ma risponde \"difettoso\" solo nel 12% dei casi, quando i pezzi difettosi sono la metà. Se la cava sulle superfici (tessuto, pelle, legno) e fallisce quando il problema è un pezzo che manca o è montato storto (dado, transistor, vite). Da solo non basta; accanto a PatchCore potrebbe servire a descrivere a parole quello che PatchCore ha trovato.": "PatchCore has never seen a defect, yet it finds almost all of them and knows where they are. The VLM picks up something, but it answers \"defective\" only 12% of the time, when half of the parts are defective. It does well on surfaces (carpet, leather, wood) and fails when a part is missing or mounted wrong (nut, transistor, screw). On its own it is not enough; next to PatchCore it could describe in words what PatchCore has found.",
"la linea tratteggiata è 0,5, cioè il caso": "the dashed line is 0.5, which is chance",
"Tre pezzi difettosi. PatchCore colora di rosso il punto giusto; il VLM dà a tutti e tre una probabilità di difetto sotto 0,5, quindi direbbe che sono buoni.": "Three defective parts: the photo, where PatchCore sees the defect, and the real defect. PatchCore marks the right spot in red; the VLM gives all three a defect probability below 0.5, so it would call them good.",
"La guida di Torino": "The Turin guide",
"Una guida turistica da usare con la fotocamera del telefono. Inquadri un monumento, un Vision-Language Model capisce quale dei luoghi della guida hai davanti, e poi puoi fargli domande. Le risposte vengono solo dai testi della guida e citano la fonte; se il luogo non c'è, o l'informazione manca, la guida lo dice.": "A tourist guide that works with the phone camera. You point it at a monument, a Vision-Language Model works out which place in the guide you are looking at, and then you can ask questions. Answers come only from the guide's own texts and cite the source; if the place is not there, or the information is missing, the guide says so.",
"I testi vengono cercati per parole chiave direttamente nel telefono, senza server. È lo schema della tesi, camera, modello che capisce la scena, assistente, portato in una città.": "The texts are searched by keyword directly on the phone, with no server. It is the structure of my thesis (camera, model that understands the scene, assistant) applied to a city.",
"L'ho provata su 25 foto da Wikimedia Commons, scelte tra quelle meno curate: tram e cavi davanti, neve, folla, un rally in piazza, scorci tra i palazzi, una sala del museo. Cinque mostrano luoghi che nella guida non ci sono.": "I tested it on 25 photos from Wikimedia Commons, picked among the less polished ones: trams and cables in the way, snow, crowds, a rally in the square, views between buildings, a museum room. Five show places that are not in the guide.",
"20 su 20": "20 of 20", "4 su 5": "4 of 5", "5 su 9": "5 of 9",
"luoghi della guida riconosciuti": "places in the guide recognised", "luoghi fuori dalla guida rifiutati": "places outside the guide rejected",
"L'unico errore: Piazza Vittorio Veneto presa per Piazza San Carlo, con confidenza 0,95. Sono due piazze porticate di Torino, e una confidenza alta non basta a escludere questi scambi. È una prova piccola, con foto scelte a mano, non un benchmark.": "The only error: Piazza Vittorio Veneto taken for Piazza San Carlo, with 0.95 confidence. Both are arcaded squares in Turin, and high confidence is not enough to rule out this kind of mix-up. It is a small test with hand-picked photos, not a benchmark.",
"Museo Egizio, interno": "Museo Egizio, interior", "Pantheon, Roma": "Pantheon, Rome", "Colosseo, Roma": "Colosseum, Rome", "Stazione Lingotto": "Lingotto station",
"Crediti delle foto": "Photo credits", "Tutte da Wikimedia Commons:": "All from Wikimedia Commons:",
"La tesi": "The thesis",
"Un assistente per chi monta un oggetto seguendo un manuale. Guarda il lavoro dalla camera di un Meta Quest 3S, capisce quali passi sono fatti e avvisa se l'ordine è sbagliato.": "An assistant for people assembling an object from a manual. It watches the work through the camera of a Meta Quest 3S, works out which steps are done and warns if the order is wrong.",
"Di solito questi sistemi vanno addestrati da capo per ogni oggetto. Io provo a farlo con un modello generale, guidato dal manuale. Il banco di prova è un mezzo forestale LEGO Technic che il modello non ha mai visto.": "These systems usually have to be retrained for every object. I am trying to do it with a general model guided by the manual. The test case is a LEGO Technic forestry machine that the model has never seen.",
"Quello che vede il visore: una foto al secondo.": "What the headset sees: one photo per second.",
"Un'altra prova ripresa da una webcam fissa, per capire quanto conta il punto di vista.": "Another test filmed by a fixed webcam, to see how much the viewpoint matters.",
"Come funziona": "How it works",
"Il manuale diventa un grafo": "The manual becomes a graph",
"71 passi raggruppati in 9 fasi, con scritto cosa deve venire prima di cosa. Per un oggetto nuovo cambia il file, non il codice.": "71 steps grouped into 9 phases, with what must come before what. For a new object the file changes, not the code.",
"Il modello guarda": "The model looks",
"Qwen3.5-9B, con fine-tuning LoRA, risponde a domande semplici sulle foto: questo pezzo è montato, sì o no? Risponde in circa 0,4 secondi.": "Qwen3.5-9B, fine-tuned with LoRA, answers simple questions about the photos: is this part mounted, yes or no? It answers in about 0.4 seconds.",
"L'agente decide": "The agent decides",
"Mette insieme le risposte nel tempo e le confronta con il grafo. Se arriva un passo prima di quello che serviva, avvisa.": "It combines the answers over time and checks them against the graph. If a step comes before one it depends on, it gives a warning.",
"Cosa ho misurato finora": "What I have measured so far",
"sugli errori d'ordine di Assembly101, alla pari con il miglior metodo pubblicato che ho confrontato (53,5). Il passo esatto però lo riconosce solo nel 27,5% dei casi.": "on ordering errors in Assembly101, on par with the best published method I compared (53.5). However, it recognises the exact step in only 27.5% of cases.",
"di F1 sui passi di IndustReal. Il metodo migliore arriva a 0,88, ma usa un rilevatore addestrato apposta su quell'oggetto.": "F1 on the steps of IndustReal. The best method reaches 0.88, but it uses a detector trained specifically on that object.",
"fasi riconosciute al momento giusto nella prima prova completa sul LEGO, nessuna in anticipo. Senza fine-tuning erano 4, con altre 4 accettate troppo presto.": "phases recognised at the right time in the first full test on the LEGO model, none too early. Without fine-tuning it was 4, with 4 more accepted too soon.",
"Cosa non fa": "What it does not do",
"Non distingue un pezzo montato bene da uno montato male: nei test ha accettato 11 errori su 13. Se il pezzo esce dall'inquadratura o le mani lo coprono, può perdere un passo.": "It cannot tell a well-mounted part from a badly mounted one: in the tests it accepted 11 errors out of 13. If the part leaves the frame or hands cover it, it can miss a step.",
"Prossimi passi": "Next steps",
"Prove dal vivo con errori d'ordine e passi saltati fatti apposta, poi uno studio con persone.": "Live tests with ordering errors and skipped steps made on purpose, then a user study.",
"Altri progetti": "Other projects", "altri progetti": "other projects", "progetti ai": "ai projects",
"Disegni nell'aria con la mano e il tratto diventa una forma; con un pizzico attiri le particelle, con il pugno le fai esplodere. Gira tutto nel browser.": "You draw in the air with your hand and the stroke becomes a shape; a pinch attracts the particles, a fist makes them explode. It all runs in the browser.",
"AR markerless da zero": "Markerless AR from scratch",
"La pipeline di un'app di realtà aumentata riscritta a mano in Python e OpenCV: trova il foglio nell'inquadratura, calcola dove sta la camera e ci appoggia sopra un oggetto 3D.": "The pipeline of an augmented reality app, rewritten by hand in Python and OpenCV: it finds the sheet in the frame, computes where the camera is and places a 3D object on it.",
"Scrivimi": "Write to me", "Torna ai progetti": "Back to projects",
// Gestural Canvas
"Un ambiente generativo che si disegna e si controlla con le mani, direttamente nel browser.": "A generative environment you draw and control with your hands, directly in the browser.",
"Cosa fa": "What it does",
"Disegni nell'aria con un dito e il tratto viene riconosciuto e trasformato in una figura geometrica, in composizioni che ricordano Kandinsky. Avvicinando pollice e indice attiri le particelle; chiudendo il pugno le fai esplodere.": "You draw in the air with a finger, and the stroke is recognised and turned into a geometric figure, in compositions that recall Kandinsky. Bringing thumb and index together attracts the particles; closing your fist makes them explode.",
"Riconoscere cinque gesti era la parte facile. Il lavoro vero è stato renderli stabili in tempo reale, sia in locale sia online, senza che nessuna immagine della webcam esca dal computer di chi la usa.": "Recognising five gestures was the easy part. The real work was making them stable in real time, both locally and online, without any webcam image leaving the user's computer.",
"Prova la demo": "Try the demo", "In numeri": "In numbers",
"99% di accuracy sul test set, con un Random Forest da 200 alberi addestrato sui punti della mano.": "99% accuracy on the test set, with a 200-tree Random Forest trained on hand landmarks.",
"Il modello, esportato in JavaScript, pesa circa 0,5 MB compresso.": "The model, exported to JavaScript, is about 0.5 MB compressed.",
"MediaPipe Hands, scikit-learn, m2cgen, JavaScript, Unity 6 (URP, C#), OSC/UDP, GitHub Pages. Progetto personale, fatto da sola.": "MediaPipe Hands, scikit-learn, m2cgen, JavaScript, Unity 6 (URP, C#), OSC/UDP, GitHub Pages. Personal solo project.",
"Percezione": "Perception",
"MediaPipe Hands riduce ogni fotogramma a 21 punti della mano. Il polso fa da origine e la distanza polso-medio da scala, così la posizione non dipende da quanto sei lontana dalla camera.": "MediaPipe Hands reduces each frame to 21 hand landmarks. The wrist is the origin and the wrist-to-middle-finger distance is the scale, so the pose does not depend on how far you are from the camera.",
"Classificazione": "Classification",
"Un Random Forest riconosce il gesto dai punti normalizzati e accetta la risposta solo sopra una confidenza di 0,7. I cinque gesti sono scelti perché siano geometricamente il più diversi possibile.": "A Random Forest recognises the gesture from the normalised landmarks and accepts the answer only above 0.7 confidence. The five gestures were chosen to be as geometrically different as possible.",
"Stabilità": "Stability",
"Una media mobile sui 21 punti, un voto su 8 fotogrammi e una soglia diversa per entrare e uscire da un gesto: un fotogramma sbagliato non interrompe più il tratto.": "A moving average on the 21 landmarks, a vote over 8 frames and different thresholds for entering and leaving a gesture: one wrong frame no longer breaks the stroke.",
"Forma": "Shape",
"Il tratto viene semplificato (Ramer-Douglas-Peucker); dal numero di angoli e da quanto è tondo si decide se è un triangolo, un rettangolo o un cerchio.": "The stroke is simplified (Ramer-Douglas-Peucker); the number of corners and how round it is decide whether it is a triangle, a rectangle or a circle.",
"Pubblicazione": "Deployment",
"Lo stesso modello gira in JavaScript nel browser e comanda una build Unity WebGL; in locale parla con Unity via OSC.": "The same model runs in JavaScript in the browser and drives a Unity WebGL build; locally it talks to Unity over OSC.",
"Riconoscere il dito puntato: dalle regole al machine learning": "Recognising a pointing finger: from rules to machine learning",
"Tentativo": "Attempt", "Risultato": "Result",
"Regola sulla distanza dal polso": "Rule on the distance from the wrist", "Instabile, troppo sensibile al rumore": "Unstable, too sensitive to noise",
"Angolo delle articolazioni in 3D": "Joint angles in 3D", "Ancora instabile: la profondità stimata dalla webcam è rumorosa": "Still unstable: the depth estimated from the webcam is noisy",
"Solo x e y, senza profondità": "Only x and y, no depth", "Meglio, ma non basta": "Better, but not enough",
"Soglie con isteresi e media mobile": "Hysteresis thresholds and moving average", "Regge, ma compaiono false mani aperte": "It holds, but false open hands appear",
"Nuovi gesti e solo machine learning": "New gestures and machine learning only", "99% di accuracy, stabile nell'uso reale": "99% accuracy, stable in real use",
"Cosa ho imparato": "What I learned",
"Le regole geometriche vanno bene per i gesti netti. Per quelli ambigui vince un classificatore addestrato su dati veri: la scelta difficile è stata capire quando smettere di scrivere regole.": "Geometric rules work for clear gestures. For ambiguous ones, a classifier trained on real data wins: the hard choice was knowing when to stop writing rules.",
// AR markerless
"AR markerless da zero, Sofia Lo Sardo": "Markerless AR from scratch, Sofia Lo Sardo",
"La pipeline di un'app di realtà aumentata senza marker, riscritta da zero in Python e OpenCV.": "The pipeline of a markerless augmented reality app, rewritten from scratch in Python and OpenCV.",
"Perché": "Why",
"MindAR, ARKit e ARCore risolvono lo stesso problema: riconoscere un'immagine nel mondo reale e agganciarci un contenuto 3D mentre la camera si muove. Le avevo usate per progetti in WebAR, e volevo capire cosa succede sotto.": "MindAR, ARKit and ARCore solve the same problem: recognising an image in the real world and anchoring 3D content to it while the camera moves. I had used this kind of tool for WebAR projects, and I wanted to understand what happens underneath.",
"Ho riscritto tutta la catena: dal riconoscimento dei punti dell'immagine fino a un modello 3D con texture e luce appoggiato sul foglio, che resta al suo posto mentre muovo la camera.": "I rewrote the whole chain: from detecting points in the image to a textured, lit 3D model resting on the sheet, which stays in place while I move the camera.",
"Cosa ho fatto": "What I did",
"La pipeline completa, ripetuta a ogni fotogramma della webcam: trova i punti, li abbina, stima la posa, disegna, stabilizza.": "The complete pipeline, repeated for every webcam frame: find the points, match them, estimate the pose, draw, stabilise.",
"Il ponte tra la camera reale e quella virtuale, cioè tra le convenzioni di OpenCV e quelle di OpenGL.": "The bridge between the real camera and the virtual one, that is, between OpenCV and OpenGL conventions.",
"Prove sui limiti: rotazioni forti, foglio visto di sbieco, cambi di luce.": "Tests on the limits: strong rotations, the sheet seen at an angle, changes in light.",
"Python, OpenCV (ORB, BFMatcher, RANSAC, solvePnP), NumPy, trimesh, pyrender. Progetto personale, fatto da sola.": "Python, OpenCV (ORB, BFMatcher, RANSAC, solvePnP), NumPy, trimesh, pyrender. Personal solo project.",
"Trova i punti": "Find the points",
"ORB individua i punti caratteristici del foglio e del fotogramma. È veloce e libero da licenze, adatto al tempo reale.": "ORB detects the feature points of the sheet and of the frame. It is fast and licence-free, suitable for real time.",
"Abbina": "Match",
"BFMatcher con distanza di Hamming, perché i descrittori sono binari, e un controllo incrociato per scartare gli abbinamenti sbagliati.": "BFMatcher with Hamming distance, because the descriptors are binary, and a cross-check to discard wrong matches.",
"Stima la posa": "Estimate the pose",
"Un'omografia con RANSAC tiene solo gli abbinamenti coerenti; poi solvePnP calcola dove si trova la camera nello spazio.": "A RANSAC homography keeps only the consistent matches; then solvePnP computes where the camera is in space.",
"Disegna": "Draw",
"Prima un modello a fil di ferro proiettato sul foglio, poi una mesh con materiali realistici in pyrender, con gli stessi parametri della camera vera.": "First a wireframe projected onto the sheet, then a mesh with realistic materials in pyrender, using the same parameters as the real camera.",
"Stabilizza": "Stabilise",
"Una media mobile sulla posa toglie il tremolio piccolo; per le rotazioni ampie servirebbe interpolare le rotazioni (SLERP).": "A moving average on the pose removes small jitter; wide rotations would need rotation interpolation (SLERP).",
"Il limite principale: rotazioni e cambi di luce": "The main limit: rotations and changes in light",
"Più contrasto locale (CLAHE) e più punti": "More local contrast (CLAHE) and more points", "Miglioramento minimo": "Minimal improvement",
"Normalizzare l'illuminazione": "Normalising the lighting", "Peggio: foglio e fotogramma diventano meno confrontabili": "Worse: sheet and frame become harder to compare",
"Ritorno a CLAHE": "Back to CLAHE", "Base stabile; con luce estrema il limite è fisico": "Stable baseline; under extreme light the limit is physical",
"Con ombre forti l'informazione nei pixel non c'è più, e nessun filtro la recupera. Il passo successivo è seguire il foglio da un fotogramma all'altro, invece di ritrovarlo ogni volta da zero.": "With strong shadows the information in the pixels is gone, and no filter brings it back. The next step is to track the sheet from one frame to the next, instead of finding it from scratch every time."
  };
  const norm = t => t.replace(/\s+/g, " ").trim();
  const tr = t => {
    const k = norm(t);
    if (EN[k]) return EN[k];
    if (/^(riconosciuto|rifiutato|scambiato)/.test(k)) return k.replace("riconosciuto", "recognised").replace("rifiutato: non è nella guida", "rejected: not in the guide")
      .replace("scambiato per", "mistaken for").replace(/(\d),(\d)/g, "$1.$2");
    if (/^[\d.,\s\/]+$/.test(k)) return k.replace(/(\d),(\d)/g, "$1.$2");
    return null;
  };
  let nodes = null; const title = document.title;
  function pick() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "it" || q === "en") return q;
    try { const s = localStorage.getItem("lang"); if (s === "it" || s === "en") return s; } catch (e) {}
    return (navigator.language || "it").toLowerCase().startsWith("it") ? "it" : "en";
  }
  function apply(lang) {
    if (!nodes) {
      nodes = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => /^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName) || !n.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      while (w.nextNode()) nodes.push([w.currentNode, w.currentNode.nodeValue]);
    }
    for (const [n, it] of nodes) {
      const en = lang === "en" ? tr(it) : null;
      n.nodeValue = en ? (/^\s/.test(it) ? " " : "") + en + (/\s$/.test(it) ? " " : "") : it;
    }
    document.title = lang === "en" ? tr(title) || title : title;
    document.documentElement.lang = lang;
    document.querySelectorAll('a[href^="cv"]').forEach(a => a.setAttribute("href", lang === "en" ? "cv_en.pdf" : "cv.pdf"));
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  }
  document.addEventListener("DOMContentLoaded", () => {
    const st = document.createElement("style");
    st.textContent = ".lang{display:inline-flex;gap:8px}.lang button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;opacity:.6}.lang button[aria-pressed=true]{opacity:1;text-decoration:underline;text-underline-offset:4px}";
    document.head.append(st);
    apply(pick());
    const box = document.createElement("span"); box.className = "lang"; box.innerHTML = '<button data-l="it" aria-label="Italiano">it</button><button data-l="en" aria-label="English">en</button>';
    document.querySelector(".nav").append(box);
    box.addEventListener("click", e => { const l = e.target.dataset.l; if (!l) return; try { localStorage.setItem("lang", l); } catch (x) {} apply(l); });
    apply(pick());
  });
})();
