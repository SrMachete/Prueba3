let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

const asociados = [
  { login: "bricafon", turno: "DB", procesos: ["Pick", "Dock"], color: "blue" },
  { login: "islrica", turno: "D5", procesos: ["Pick", "Dock"], color: "green" },
  { login: "anorvpma", turno: "DX", procesos: ["Pick", "Dock"], color: "red" }
];

function renderCalendar(month, year) {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";
  const monthYear = document.getElementById("monthYear");
  monthYear.textContent = new Date(year, month).toLocaleString('es-MX', { month: 'long', year: 'numeric' });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    calendar.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.textContent = day;
    cell.onclick = () => mostrarPopup(day);
    calendar.appendChild(cell);
  }
}

function mostrarPopup(day) {
  const popup = document.getElementById("popup");
  const body = document.getElementById("popupBody");
  body.innerHTML = `<h3>Día ${day}</h3>`;
  asociados.forEach(a => {
    const div = document.createElement("div");
    div.innerHTML = `<strong style="color:${a.color}">${a.login}</strong> (${a.turno})<br>Procesos: ${a.procesos.join(", ")}`;
    body.appendChild(div);
  });
  popup.classList.remove("hidden");
}

function cerrarPopup() {
  document.querySelectorAll(".popup").forEach(p => p.classList.add("hidden"));
}

document.getElementById("prevMonth").onclick = () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar(currentMonth, currentYear);
};

document.getElementById("nextMonth").onclick = () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar(currentMonth, currentYear);
};

window.onload = () => {
  renderCalendar(currentMonth, currentYear);
};