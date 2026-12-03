import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
    <App />
  </ThemeProvider>
);

// Installable website (PWA): offline support. Not used inside the Android app.
if ('serviceWorker' in navigator && import.meta.env.PROD && !(window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => { /* ignore */ });
  });
}
