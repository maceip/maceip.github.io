const buttons = document.querySelectorAll("button[data-gap]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
    for (const row of document.querySelectorAll(".local .series")) {
      const ms = Number(button.dataset.gap === "5" ? row.dataset.fast : row.dataset.slow);
      row.querySelector(".scale i").style.width = (100 * ms / 32) + "%";
      row.querySelector("small").textContent = ms.toFixed(1) + " ms";
    }
  });
}
