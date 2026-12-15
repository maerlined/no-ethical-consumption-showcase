// Showcase page wiring: the stage picker and the hero's example status line.
// Load before nec-dino.js, so the listener catches the hero's first change event.
(() => {
  const LINES = {
    "hatchling/napping": "🦕💤 1.2M · $0/h · 4%|⏳04:41",
    "hatchling/munching": "🦕🍖 9.8M · $9/h · 18%|⏳03:55",
    "chonky/munching": "🦕🍖 41.2M · $12/h · 38%|⏳02:37",
    "chonky/sweating": "🦕💦 52.7M · $27/h · 76%|⏳01:48",
    "absolute unit/sweating": "🦕💦 140.3M · $26/h · 78%|⏳01:16",
    "absolute unit/panicking": "🦖🚨 190.6M · $46/h · 94%|⏳00:23",
  };
  const EXPLODED = "💥 GAME OVER · 5-hour limit · back at 21:50 · $84.10";

  const line = document.getElementById("status-line");
  document.querySelector(".hero-dino").addEventListener("nec-dino-change", (event) => {
    const { stage, mood } = event.detail;
    line.textContent = mood === "exploded" ? EXPLODED : LINES[stage + "/" + mood] || line.textContent;
  });

  const buttons = document.querySelectorAll(".stage-picker button");
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    document.querySelectorAll(".mood nec-dino").forEach((d) => d.setAttribute("stage", button.dataset.stage));
  }));
})();
