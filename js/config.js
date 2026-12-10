// Konfigurasi dinamis URL API Backend RuangSehat
// Saat dijalankan dari localhost / 127.0.0.1, gunakan backend lokal.
// Saat diakses dari domain produksi (helpdesk.ulbi.ac.id / helpdeskulbi.github.io), gunakan backend produksi.
const isLocalhost = Boolean(
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1" ||
  window.location.hostname === "[::1]"
);

const API_BASE_URL = isLocalhost
  ? `http://${window.location.hostname}:3000`
  : "https://ruangsehat-be.ulbi.ac.id";
