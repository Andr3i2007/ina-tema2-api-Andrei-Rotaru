# Generator de Sfaturi – Advice Slip API

Aplicație web dinamică realizată pentru **Tema 2 – Informatică Aplicată (Anul I)**, care integrează **Advice Slip API** pentru afișarea de sfaturi de viață aleatorii sau căutate după ID, demonstrând fluxul profesional Git/GitHub și bunele practici de programare asincronă în JavaScript.

## API Integrat
* **Nume:** Advice Slip API
* **Endpoint principal:** [https://api.adviceslip.com/advice](https://api.adviceslip.com/advice)
* **Endpoint căutare după ID:** `https://api.adviceslip.com/advice/{id}`
* **Documentație oficială:** [https://api.adviceslip.com/](https://api.adviceslip.com/)
* **Chei JSON utilizate:** `slip.id`, `slip.advice`

## Funcționalități implementate
* **4 tipuri de elemente DOM:**
  * *Textual dinamic:* titlu, subtitlu și textul sfatului afișat într-un element `<blockquote>`.
  * *Media / Vizual:* pictogramă SVG reprezentativă și badge dinamic de status (`Pregătit`, `Se încarcă...`, `Activ`, `Eroare`).
  * *Tabelar:* tabel structurat cu metadate (ID sfat, lungime în caractere, număr de cuvinte, sursă API și ora actualizării).
  * *Control / Interacțiune:* buton **„Generează sfat nou”** și câmp `<input type="number">` opțional pentru căutare după ID (cu suport pentru tasta `Enter`).
* **Cereri asincrone și prevenire cache:** integrare `fetch()` cu `async/await` și opțiunea `{ cache: "no-store" }` pentru a evita răspunsurile duplicate.
* **Stare de Loading și tratare vizuală a erorilor:** indicator vizual de încărcare, dezactivarea temporară a controalelor, verificare `response.ok`, tratare erori în `try/catch` (inclusiv modul Offline) și reactivare sigură în blocul `finally`.
* **Monitorizare în DevTools (F12):** log-uri clare în consolă pentru pornirea cererii, obiectul JSON primit și eventualele erori.
* **Design responsive:** interfață modernă tip card, adaptată pentru desktop și mobil.

## Structura proiectului
```text
├── index.html   # Structura HTML semantică a aplicației
├── style.css    # Stilizarea CSS, stările de Loading/Eroare și reguli responsive
├── script.js    # Logica JavaScript, apelurile fetch() și actualizarea DOM
└── README.md    # Documentația proiectului
```

## Pași de utilizare
1. Clonează repository-ul local:
   ```bash
   git clone [https://github.com/](https://github.com/)<username-ul-tau>/ina-tema2-api-Andrei-Rotaru.git
   ```
2. Deschide folderul proiectului și lansează fișierul `index.html` într-un browser modern (Chrome, Edge, Firefox).
3. Apasă butonul **„Generează sfat nou”** pentru un sfat aleatoriu sau introdu un număr în câmpul **ID opțional** pentru a căuta un sfat specific.
4. *(Opțional)* Apasă **`F12`** → tab-ul **Console** pentru a urmări log-urile și răspunsul JSON, sau **Network → Offline** pentru a testa tratarea erorilor.

## Demo Live (GitHub Pages – opțional)
* **Link aplicație:** `https://<username-ul-tau>.github.io/ina-tema2-api-Andrei-Rotaru/` *(înlocuiește sau șterge secțiunea dacă nu folosești GitHub Pages)*

## Autor și API integrat
* **Student:** Andrei Rotaru (Grupa `3111Da`)
* **Disciplină:** Informatică Aplicată (InA) – Anul I
* **API:** https://api.adviceslip.com/advice
````[cite: 14, 17, 18, 19, 21, 22]
