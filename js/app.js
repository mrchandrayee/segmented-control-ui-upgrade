const labels = { grid: "Grid", list: "List", board: "Board" };

function renderPreview(view) {
  const target = document.querySelector("#preview-content");
  if (view === "list") {
    target.innerHTML = `
      <div class="sample-list">
        <div class="sample-row"><span class="row-icon">◈</span><b>Overview</b><small>Updated just now</small></div>
        <div class="sample-row"><span class="row-icon">◉</span><b>Analytics</b><small>Updated 2 hours ago</small></div>
        <div class="sample-row"><span class="row-icon">◇</span><b>Projects</b><small>Updated yesterday</small></div>
      </div>`;
  } else if (view === "board") {
    target.innerHTML = `
      <div class="sample-board">
        <div class="board-column"><b>TO DO</b><div class="board-task">Plan new release</div></div>
        <div class="board-column"><b>IN PROGRESS</b><div class="board-task">Design dashboard</div></div>
        <div class="board-column"><b>DONE</b><div class="board-task">Review components</div></div>
      </div>`;
  } else {
    target.innerHTML = `
      <div class="sample-grid">
        <article class="sample-tile"><span class="tile-icon">▦</span><b>Overview</b><small>Grid layout</small></article>
        <article class="sample-tile"><span class="tile-icon">◈</span><b>Analytics</b><small>Grid layout</small></article>
        <article class="sample-tile"><span class="tile-icon">◉</span><b>Projects</b><small>Grid layout</small></article>
      </div>`;
  }
}

document.querySelectorAll("[data-segmented]").forEach((control) => {
  const kind = control.dataset.segmented;
  const buttons = [...control.querySelectorAll(".segment")];
  const indicator = control.querySelector(kind === "basic" ? ".basic-indicator" : ".premium-indicator");
  const output = document.getElementById(`${kind}-output`);

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const value = button.dataset.value;
      buttons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      indicator.style.transform = `translateX(${index * 100}%)`;
      output.innerHTML = `Selected view: <strong>${labels[value]}</strong>`;
      if (kind === "premium") renderPreview(value);
    });
  });
});
