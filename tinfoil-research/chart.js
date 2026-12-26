const buttons = document.querySelectorAll("button[data-size]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
    for (const row of document.querySelectorAll(".series")) {
      const current = JSON.parse(row.dataset.values)[button.dataset.size];
      const change = 100 * (current / Number(row.dataset.tx) - 1);
      const label = row.querySelector(".change");
      label.textContent = Math.abs(change).toFixed(1) + (change > 0 ? "% more" : "% less");
      const bar = row.querySelector(".selected");
      bar.style.width = current / 2200 + "%";
      bar.nextElementSibling.textContent = current.toLocaleString("en-US");
      for (const el of [bar, label]) el.classList.toggle("more", change > 0);
    }
  });
}
