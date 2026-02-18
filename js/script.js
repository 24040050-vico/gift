const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let released = false;
let escapes = 0;

/* REDIRECCIÓN */
yesBtn.addEventListener("click", () => {
  window.location.href = "gift.html";
});

/* TEMBLOR */
function shake(el) {
  el.animate(
    [
      { transform: "translate(0,0)" },
      { transform: "translate(-6px, 4px)" },
      { transform: "translate(6px, -4px)" },
      { transform: "translate(-6px, -4px)" },
      { transform: "translate(0,0)" }
    ],
    { duration: 200, iterations: 1 }
  );
}

/* HUIR */
function runAway() {

  if (!released) {
    const rect = noBtn.getBoundingClientRect();
    document.body.appendChild(noBtn);

    noBtn.style.position = "fixed";
    noBtn.style.left = rect.left + "px";
    noBtn.style.top = rect.top + "px";
    noBtn.style.margin = "0";
    noBtn.style.zIndex = "9999";

    released = true;
  }

  shake(noBtn);

  const margin = 40;
  const btnW = noBtn.offsetWidth;
  const btnH = noBtn.offsetHeight;

  const maxX = window.innerWidth - btnW - margin;
  const maxY = window.innerHeight - btnH - margin;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  escapes++;

  if (escapes === 3) {
    noBtn.textContent = "WAIT WAIT 😭";
  }
}

noBtn.addEventListener("mouseenter", runAway);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  runAway();
});
