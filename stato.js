/*
 * Stato delle app su Google Play: l'unico punto da cambiare quando un'app esce.
 *   "arrivo"  mostra «In arrivo su Google Play» (anche senza JavaScript)
 *   "play"    mostra il pulsante «Scarica da Google Play» con il link alla scheda
 */
const STATO_APP = {
  timer: "arrivo",        // it.manuai.timer
  contagiorni: "arrivo",  // it.manuai.quit
  volume: "arrivo",       // it.manuai.volume
  scadenze: "arrivo",     // it.manuai.scadenze
  omissis: "arrivo",      // it.manuai.omissis
};

document.querySelectorAll("[data-app]").forEach((el) => {
  const suPlay = STATO_APP[el.dataset.app] === "play";
  if (el.classList.contains("play")) el.hidden = !suPlay;
  if (el.classList.contains("arrivo")) el.hidden = suPlay;
});
