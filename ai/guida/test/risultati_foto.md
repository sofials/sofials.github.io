# Test della guida su foto amatoriali (22/12/2026)

Modello: gemini-3.5-flash-lite, soglia di confidenza 0,5. Foto da Wikimedia Commons scelte apposta "normali":
inquadrature storte, controluce, neve, tram e cavi davanti, folla, eventi, scorci parziali, interni.

Risultato
- Luoghi della guida: 20 foto, 20 riconosciuti correttamente (4 per luogo).
- Luoghi fuori dalla guida: 5 foto, 4 rifiutati correttamente, 1 errore:
  Piazza Vittorio Veneto scambiata per Piazza San Carlo (confidenza 0,95). Sono due piazze porticate di Torino: è il caso più difficile.
- Tempo medio per foto: circa 2,7 s.

| Luogo vero | Risposta | Conf. | Foto (autore, licenza) |
|---|---|---|---|
| Mole Antonelliana | Mole | 1,00 | Mole Antonelliana le 1 avril 2024.jpg (Alex Sirac, CC BY 4.0) |
| Mole Antonelliana | Mole | 1,00 | Torino - Mole Antonelliana - 2024-09-12 18-41-06 001.jpg (Luca Petrino, CC BY-SA 4.0) |
| Mole Antonelliana | Mole | 1,00 | Mole antonellia.TURIN.מגדל מולא אנטונליה טורינו.jpg (Avisadehh, CC0) |
| Mole Antonelliana | Mole | 1,00 | Paratissima.jpg (Nannini.federica, CC BY-SA 4.0) |
| Palazzo Madama | Palazzo Madama | 0,99 | P-MADAMA-P1020577.jpg (Ugo DOVIS, CC BY-SA 4.0) |
| Palazzo Madama | Palazzo Madama | 0,99 | Green tram Turin 14-3-22.jpg (Jeanne Griffin, CC BY-SA 4.0) |
| Palazzo Madama | Palazzo Madama | 0,99 | Palazzo Madama Turin 14-2-22.jpg (Jeanne Griffin, CC BY-SA 4.0) |
| Palazzo Madama | Palazzo Madama | 1,00 | Torino 160.jpg (FrDr, CC BY-SA 4.0) |
| Museo Egizio | Museo Egizio | 1,00 | Turin Egyptian Museum 22-3-22.jpg (Jeanne Griffin, CC BY-SA 4.0) |
| Museo Egizio | Museo Egizio | 0,99 | Egyptian Museum, Turin (1).jpg (Richard Mortel, CC BY 2.0) |
| Museo Egizio | Museo Egizio | 1,00 | Museo Egizio (Torino) 01.jpg (FrDr, CC BY-SA 4.0) |
| Museo Egizio (interno) | Museo Egizio | 0,99 | Torino - Museo Egizio - 2024-09-18 20-54-44 001.jpg (Barbaragerosa, CC BY-SA 4.0) |
| Gran Madre di Dio | Gran Madre | 0,99 | Ottagono La Salle Torino.jpg (Walty1971, pubblico dominio) |
| Gran Madre di Dio | Gran Madre | 1,00 | Chiesa della Gran Madre di Dio.jpg (Pulcisinfundo, CC BY-SA 4.0) |
| Gran Madre di Dio | Gran Madre | 1,00 | Chiesa della Grande Madre di Dio (Torino, Piemonte).jpg (Anna Eden 86, CC BY-SA 4.0) |
| Gran Madre di Dio | Gran Madre | 1,00 | Torino- Chiesa della Gran Madre di Dio - 52736801108.jpg (Jorge Franganillo, CC BY 2.0) |
| Piazza San Carlo | Piazza San Carlo | 0,99 | Piazza San Carlo - panoramio.jpg (Mister No, CC BY 3.0) |
| Piazza San Carlo | Piazza San Carlo | 0,99 | 1993 Lancia Delta HF Integrale Evoluzione in Turin, 2006 (1).jpg (Tony Harrison, CC BY-SA 2.0) |
| Piazza San Carlo | Piazza San Carlo | 0,95 | Los olvidados (4260219864).jpg (Estitxu Carton, CC BY-SA 2.0) |
| Piazza San Carlo | Piazza San Carlo | 1,00 | Torino Piazza San Carlo 01.jpg (Zairon, CC BY-SA 4.0) |
| Piazza Vittorio Veneto (fuori) | nessuno | 0,95 | Torino 2007 69 (8192134313).jpg (Alain Rouiller, CC BY-SA 2.0) |
| Piazza Vittorio Veneto (fuori) | **Piazza San Carlo (errore)** | 0,95 | Torino Piazza Vittorio Veneto 23.jpg (Zairon, CC BY-SA 4.0) |
| Stazione Lingotto (fuori) | nessuno | 0,00 | Stazione Lingotto.jpg (Pmk58, CC0) |
| Pantheon, Roma (fuori) | nessuno | 0,95 | Πάνθεον Ρώμης 2025-10-14 0387.jpg (C messier, CC BY-SA 4.0) |
| Colosseo, Roma (fuori) | nessuno | 1,00 | A daytime view of Colosseum, Rome 6.jpg (Sanjib Chaudhary, CC BY-SA 4.0) |

Note: 3 richieste sono fallite al primo tentativo per sovraccarico del modello (errore 503) e sono state ripetute;
per questo la guida ora riprova da sola. Le foto sono state scelte a mano guardando le miniature: è un test piccolo, non un benchmark.
