const CACHE_NAME = 'baronauts7-shell-v2';
const APP_SHELL = [
  './',
  './index.html',
  './humanizer.html',
  './logbook.html',
  './riset-klinis.html',
  './manifest.json',
  './Baronauts7%20Gold%20clear%20logo.png'
];
const BYPASS_HOSTS = [
  'script.google.com',
  'script.googleusercontent.com',
  'generativelanguage.googleapis.com',
  'api.crossref.org',
  'www.ebi.ac.uk',
  'api.open-meteo.com',
  'nominatim.openstreetmap.org',
  'Berikut keempat file lengkap siap *copy* yang sudah disesuaikan dengan **`Baronauts7 Gold clear logo.png`** dan sistem token **`Code.gs` (v7.0-secure)**. Pastikan semuanya diletakkan di *root* repositori **`BambangMining/baronauts7`** (sejajar dengan `index.html`).

---

## 1. `manifest.json`

Sesuaikan nilai `"sizes"` jika dimensi piksel asli file PNG Anda berbeda dari `1024x1024`.

```json
{
  "name": "Baronauts7 Archives",
  "short_name": "Baronauts7",
  "description": "Arsip klinis, kalkulator medis/hiperbarik, logbook PPDS, dan generator akademik kedokteran kelautan.",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "any",
  "background_color": "#06121f",
  "theme_color": "#0b1f24",
  "icons": [
    {
      "src": "./Baronauts7%20Gold%20clear%20logo.png",
      "sizes": "1024x1024",
      "type": "image/png",
      "purpose": "any"
    }
  ]
}
