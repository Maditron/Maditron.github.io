const openSurprise = document.getElementById("openSurprise");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");
const openLetter = document.getElementById("openLetter");
const loveHero = document.querySelector(".love-hero");

openSurprise?.addEventListener("click", () => {
  loveHero.hidden = true;
  envelopeScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

openLetter?.addEventListener("click", () => {
  envelopeScreen.hidden = true;
  letterScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});