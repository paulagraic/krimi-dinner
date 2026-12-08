# Das letzte Türchen – Krimi-Dinner-Website

Next.js-App für einen Weihnachtskrimi mit 7–8 Personen.

- `/` – Gäste geben ihren Namen ein und wählen eine Rolle (oder lassen sie zufällig zuteilen)
- `/r/<token>` – persönliches Dossier (aktualisiert sich automatisch)
- `/host` – Spielleitung: QR-Code, Besetzung, Runden freischalten, Abstimmung

## Vercel
1. Projekt deployen (`npx vercel --prod`).
2. Im Vercel-Dashboard → Projekt → **Storage** → **Upstash for Redis** anlegen und mit dem Projekt verbinden
   (setzt `KV_REST_API_URL` / `KV_REST_API_TOKEN` automatisch).
3. Umgebungsvariable `HOST_PIN` setzen (sonst lautet die PIN `krimi`).

Gästeliste & Gastgeberin: `lib/config.js`.
4. Neu deployen.

Lokal: `npm run dev` – ohne Redis wird im Arbeitsspeicher gespeichert.
