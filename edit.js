// Saved edits, one entry for each exercise
const settings = JSON.parse(localStorage.getItem("settings") || "{}");

for (const id in settings) {
  const [i, j] = id.split("-");
  week[i].list[j].splice(1, 3, ...settings[id]);
}

function editExercise(i, j) {
  const [name, sets, reps, rest] = week[i].list[j];
  const s = prompt(name + " - Sets (1 to 10)", sets);
  if (s === null) return;
  const r = prompt("Reps or time", reps);
  if (r === null) return;
  const t = prompt("Rest time", rest);
  if (t === null) return;
  const n = Number(s);
  if (!Number.isInteger(n) || n < 1 || n > 10) return alert("Sets must be 1 to 10");

  const clean = text => text.replace(/[<>&]/g, "");
  settings[`${i}-${j}`] = [n, clean(r), clean(t)];
  localStorage.setItem("settings", JSON.stringify(settings));
  week[i].list[j].splice(1, 3, ...settings[`${i}-${j}`]);
  render();
}

// Add an EDIT button to every exercise card
const oldShowDay = showDay;
showDay = function (i) {
  oldShowDay(i);
  screen.querySelectorAll("div.card").forEach((card, j) => {
    const b = document.createElement("button");
    b.className = "b";
    b.textContent = "✏️ EDIT";
    b.onclick = () => editExercise(i, j);
    card.appendChild(b);
  });
};
render();
