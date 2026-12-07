// ===== Einstellungen – nur diese Datei musst du anpassen =====
const CONFIG = {
  // Firebase Realtime Database URL (leer lassen = Demo-Modus ohne Server)
  FIREBASE_URL: "https://polls-4e370-default-rtdb.europe-west1.firebasedatabase.app/",   // z.B. "https://mein-projekt-default-rtdb.europe-west1.firebasedatabase.app"

  // Öffentliche Adresse von vote.html (z.B. GitHub Pages), wird in den QR-Code geschrieben
  VOTE_URL: "",       // z.B. "https://pirdbull.github.io/umfrage/vote.html"

  // Alle Umfragen. Die Schlüssel (q1, q2 ...) werden in den Folien verwendet.
  POLLS: {
    q1: { question: "Welcher Freizeitpark ist dein Favorit?",
          options: ["Europa-Park", "Phantasialand", "Disneyland Paris", "Efteling"] },
    q2: { question: "Wie oft besuchst du Freizeitparks im Jahr?",
          options: ["Gar nicht", "1–2 mal", "3–5 mal", "Öfter"] },
  }
};
