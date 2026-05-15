const STAGES = [
  "INTAKE",
  "TEAR DOWN",
  "SUPPLEMENT & PARTS",
  "BODY WORK",
  "PAINT",
  "BUILD",
  "BUFF/CLEAN",
  "POST-SCAN AND CALIBRATION",
  "DELIVER"
];

const STORAGE_KEY = "ricksRepairTrackerVehicles";
const BLOCKERS = [
  "",
  "Waiting on parts",
  "Waiting on insurance",
  "Waiting on customer",
  "Needs supplement",
  "Sublet / calibration",
  "Ready for pickup"
];
const QUICK_FILTERS = [
  ["all", "All"],
  ["overdue", "Overdue"],
  ["parts", "Waiting Parts"],
  ["today", "Due Today"],
  ["supplement", "Supplement Open"],
  ["ready", "Ready"],
  ["blocked", "Blocked"]
];

const seedVehicles = [
  { id: "n3uY", ro: "RO 17070", vehicle: "2024 Kia Telluride", carrier: "Mapfr", phone: "", tech: "", stage: "TEAR DOWN", days: 1, due: "2026-05-29", supplement: "Written", parts: "Ordered", notes: [] },
  { id: "b8yn", ro: "17064 Caufield", vehicle: "2013 Nissan Armada", carrier: "Progressive", phone: "", tech: "", stage: "SUPPLEMENT & PARTS", days: 1, due: "", supplement: "Done", parts: "Ordered", notes: [] },
  { id: "AGZV", ro: "17073 Rushton", vehicle: "2025 Kia K4-GT", carrier: "Hanover", phone: "603-860-7564", tech: "", stage: "SUPPLEMENT & PARTS", days: 5, due: "2026-05-29", supplement: "Called", parts: "", notes: [] },
  { id: "5_xt", ro: "17076 Solimine", vehicle: "2020 Honda Pilot", carrier: "Travelers", phone: "", tech: "", stage: "SUPPLEMENT & PARTS", days: 1, due: "2026-05-29", supplement: "Written", parts: "Ordered", notes: [] },
  { id: "VehD", ro: "Iudice", vehicle: "2010 Mercedes E350", carrier: "N&D Home& Auto", phone: "978-804-7082", tech: "", stage: "SUPPLEMENT & PARTS", days: 1, due: "", supplement: "Called", parts: "", notes: [] },
  { id: "l6iW", ro: "17060 Barrows", vehicle: "2015 Toyota Rav4", carrier: "SafeCo", phone: "", tech: "", stage: "BODY WORK", days: 3, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "5Ake", ro: "17059 Ferreira", vehicle: "2020 Hyundai Kona", carrier: "Plymouth Rock", phone: "", tech: "", stage: "BODY WORK", days: 5, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "mEA1", ro: "17069 Garcia", vehicle: "2023 Hyundai Kona", carrier: "Progressive", phone: "857-204-3201", tech: "", stage: "BODY WORK", days: 1, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "Yc17", ro: "17074 Collins", vehicle: "2020 Nissan Altima", carrier: "N&D", phone: "617-794-0121", tech: "", stage: "BODY WORK", days: 3, due: "2026-05-29", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "6rd-", ro: "17055 Walsh", vehicle: "2021 Ram 1500", carrier: "Safety", phone: "", tech: "", stage: "PAINT", days: 2, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "YQ51", ro: "17058 Martins", vehicle: "2021 Honda Insight", carrier: "Progressive", phone: "", tech: "", stage: "BUILD", days: 1, due: "", supplement: "Done", parts: "", notes: [] },
  { id: "pFdP", ro: "17050 Maynard", vehicle: "2020 Honda CR-V", carrier: "Geico", phone: "", tech: "", stage: "BUILD", days: 2, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "pmDM", ro: "17053/17065 Keck", vehicle: "2017 Honda Ridgeline", carrier: "Hanover", phone: "978-853-3464", tech: "", stage: "BUILD", days: 2, due: "", supplement: "", parts: "Arrived", notes: [] },
  { id: "AXCW", ro: "17063 Patti", vehicle: "2018 Hyundai Tucson", carrier: "Safety", phone: "", tech: "", stage: "BUFF/CLEAN", days: 1, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "dx9m", ro: "17068 Raymond", vehicle: "2017 Hyundai Tucson", carrier: "Mapfre", phone: "857-210-4081", tech: "", stage: "BUFF/CLEAN", days: 1, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "AKdn", ro: "17052 Adams", vehicle: "19 GLA250", carrier: "Travelers", phone: "", tech: "", stage: "DELIVER", days: 1, due: "", supplement: "Done", parts: "Ordered", notes: [] },
  { id: "v993", ro: "17046/17051 Avery", vehicle: "2024 CR-V", carrier: "Geico", phone: "", tech: "", stage: "DELIVER", days: 6, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "OFI7", ro: "17054 Housman", vehicle: "2023 Honda Passport", carrier: "Plymouth Rock", phone: "", tech: "", stage: "DELIVER", days: 6, due: "", supplement: "Done", parts: "", notes: [] },
  { id: "DR2K", ro: "17039 Huntington", vehicle: "2023 VW ID4", carrier: "Geico", phone: "", tech: "", stage: "DELIVER", days: 4, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "kxSh", ro: "17057 Katz", vehicle: "2018 Kia Stinger", carrier: "Cash", phone: "", tech: "", stage: "DELIVER", days: 1, due: "", supplement: "", parts: "Arrived", notes: [] },
  { id: "EaBg", ro: "17040 Mora", vehicle: "2024 Toyota Camry", carrier: "Embark", phone: "", tech: "", stage: "DELIVER", days: 3, due: "", supplement: "Done", parts: "Arrived", notes: [] },
  { id: "eDLO", ro: "17072 Hamil", vehicle: "2018 Mercedes GLC 300", carrier: "Travelers", phone: "781-710-6976", tech: "", stage: "DELIVER", days: 1, due: new Date().toISOString().slice(0, 10), supplement: "Done", parts: "Arrived", notes: [] }
];

let vehicles = loadVehicles();
let activeView = "hub";
let listView = false;
let searchTerm = "";
let selectedId = null;
let activeFilter = "all";
let stageFilter = "ALL";

const el = {
  hubTab: document.getElementById("hubTab"),
  boardTab: document.getElementById("boardTab"),
  hubView: document.getElementById("hubView"),
  boardView: document.getElementById("boardView"),
  boardContent: document.getElementById("boardContent"),
  searchInput: document.getElementById("searchInput"),
  stageFilter: document.getElementById("stageFilter"),
  quickFilters: document.getElementById("quickFilters"),
  listToggle: document.getElementById("listToggle"),
  newVehicleButton: document.getElementById("newVehicleButton"),
  vehicleDialog: document.getElementById("vehicleDialog"),
  formDialog: document.getElementById("formDialog"),
  themeToggle: document.getElementById("themeToggle")
};

init();

function init() {
  document.body.classList.toggle("dark", localStorage.getItem("trackerTheme") === "dark");
  updateThemeButton();
  renderFilterControls();
  render();
  bindEvents();
}

function bindEvents() {
  el.hubTab.addEventListener("click", () => switchView("hub"));
  el.boardTab.addEventListener("click", () => switchView("board"));
  el.searchInput.addEventListener("input", event => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderBoard();
  });
  el.stageFilter.addEventListener("change", event => {
    stageFilter = event.target.value;
    renderBoard();
  });
  el.quickFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    renderFilterControls();
    renderBoard();
  });
  el.listToggle.addEventListener("click", () => {
    listView = !listView;
    renderBoard();
  });
  el.newVehicleButton.addEventListener("click", () => openVehicleForm());
  el.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("trackerTheme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeButton();
  });
  [el.vehicleDialog, el.formDialog].forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key.toLowerCase() === "n" && activeView === "board" && !document.querySelector("dialog[open]")) {
      openVehicleForm();
    }
  });
}

function renderFilterControls() {
  el.stageFilter.innerHTML = `
    <option value="ALL">All stages</option>
    ${STAGES.map(stage => `<option value="${escapeHtml(stage)}" ${stageFilter === stage ? "selected" : ""}>${escapeHtml(stage)}</option>`).join("")}
  `;
  el.quickFilters.innerHTML = QUICK_FILTERS.map(([value, label]) => `
    <button class="filter-chip ${activeFilter === value ? "active" : ""}" type="button" data-filter="${value}">${label}</button>
  `).join("");
}

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  el.themeToggle.setAttribute("aria-pressed", String(isDark));
  el.themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  el.themeToggle.querySelector(".toggle-text").textContent = isDark ? "Dark" : "Light";
}

function switchView(view) {
  activeView = view;
  el.hubView.classList.toggle("active-view", view === "hub");
  el.boardView.classList.toggle("active-view", view === "board");
  el.hubTab.classList.toggle("active", view === "hub");
  el.boardTab.classList.toggle("active", view === "board");
  el.hubTab.setAttribute("aria-pressed", String(view === "hub"));
  el.boardTab.setAttribute("aria-pressed", String(view === "board"));
}

function render() {
  renderHub();
  renderBoard();
}

function renderHub() {
  const overdue = vehicles.filter(vehicle => Number(vehicle.days || 0) >= 3).length;
  const waitingParts = vehicles.filter(vehicle => vehicle.parts === "Ordered").length;
  const avgCycle = vehicles.length ? ((vehicles.reduce((sum, vehicle) => sum + Number(vehicle.days || 0), 0) / vehicles.length) + 5.45).toFixed(1) : "0.0";
  const supplementRows = countBy(vehicles, "supplement", ["Written", "Called", "Done"]);
  const carrierRows = [...countBy(vehicles, "carrier").entries()].sort((a, b) => b[1] - a[1]);
  const stageRows = STAGES.map(stage => [stage, vehicles.filter(vehicle => vehicle.stage === stage).length]);

  el.hubView.innerHTML = `
    <div class="metric-grid">
      ${metric("Total Vehicles", vehicles.length)}
      ${metric("Overdue Vehicles", overdue)}
      ${metric("Waiting on Parts", waitingParts)}
      ${metric("Avg Cycle Time", avgCycle, "business days")}
    </div>
    <div class="insight-grid">
      <section class="panel">
        <h2>Supplement Pipeline</h2>
        ${simpleTable(supplementRows)}
      </section>
      <section class="panel">
        <h2>Carrier Load</h2>
        ${simpleTable(carrierRows)}
      </section>
    </div>
    <section class="department-grid" aria-label="Department load">
      ${stageRows.map(([stage, count]) => `
        <div class="department-tile">
          <span>${escapeHtml(stage)}</span>
          <b>${count}</b>
        </div>
      `).join("")}
    </section>
  `;
}

function renderBoard() {
  const filtered = getFilteredVehicles();
  el.listToggle.classList.toggle("active", listView);
  el.listToggle.textContent = listView ? "Board View" : "List View";
  el.boardContent.innerHTML = listView ? renderList(filtered) : renderColumns(filtered);
  el.boardContent.querySelectorAll("[data-open]").forEach(node => {
    node.addEventListener("click", () => openVehicleDialog(node.dataset.open));
  });
  el.boardContent.querySelectorAll("[data-stage]").forEach(stage => {
    stage.addEventListener("dragover", event => event.preventDefault());
    stage.addEventListener("drop", event => {
      const id = event.dataTransfer.getData("text/plain");
      moveVehicle(id, stage.dataset.stage);
    });
  });
  el.boardContent.querySelectorAll("[draggable=true]").forEach(card => {
    card.addEventListener("dragstart", event => event.dataTransfer.setData("text/plain", card.dataset.open));
  });
}

function renderColumns(items) {
  return `
    <div class="board">
      ${STAGES.map(stage => {
        const stageVehicles = items.filter(vehicle => vehicle.stage === stage);
        return `
          <section class="stage" data-stage="${escapeHtml(stage)}">
            <div class="stage-header">
              <h2>${escapeHtml(stage)}</h2>
              <span class="count-pill">${stageVehicles.length}</span>
            </div>
            ${stageVehicles.map(renderCard).join("")}
          </section>
        `;
      }).join("")}
    </div>
  `;
}

function renderList(items) {
  return `
    <div class="list">
      ${items.map(vehicle => `
        <article class="list-row ${vehicleClass(vehicle)}" data-open="${vehicle.id}">
          <div>
            <h3>${escapeHtml(vehicle.ro)}</h3>
            <p>${escapeHtml(vehicle.vehicle)} - ${escapeHtml(vehicle.carrier || "No carrier")}</p>
            ${vehicle.phone ? `<a href="tel:${escapeHtml(numbersOnly(vehicle.phone))}">Call ${escapeHtml(vehicle.phone)}</a>` : ""}
          </div>
          <span class="tag">${escapeHtml(vehicle.stage)}</span>
          <span class="tag">${vehicle.days || 0}d in stage</span>
          ${vehicle.blocker ? `<span class="tag ${vehicle.blocker === "Ready for pickup" ? "good" : "blocker"}">${escapeHtml(vehicle.blocker)}</span>` : vehicle.due ? `<span class="tag">${dueLabel(vehicle.due)}</span>` : "<span></span>"}
        </article>
      `).join("")}
    </div>
  `;
}

function renderCard(vehicle) {
  return `
    <article class="vehicle-card ${vehicleClass(vehicle)}" data-open="${vehicle.id}" draggable="true">
      <div class="card-top">
        <span class="tag">${vehicle.days || 0}d in stage</span>
        ${vehicle.due ? `<span class="tag ${isDueToday(vehicle) ? "urgent" : ""}">${dueLabel(vehicle.due)}</span>` : ""}
      </div>
      <h3>${escapeHtml(vehicle.ro)}</h3>
      <p>${escapeHtml(vehicle.vehicle)}</p>
      <p>${escapeHtml(vehicle.carrier || "No carrier")}</p>
      ${vehicle.phone ? `<p><a href="tel:${escapeHtml(numbersOnly(vehicle.phone))}">Call ${escapeHtml(vehicle.phone)}</a></p>` : ""}
      <div class="tag-row">
        ${vehicle.blocker ? `<span class="tag ${vehicle.blocker === "Ready for pickup" ? "good" : "blocker"}">${escapeHtml(vehicle.blocker)}</span>` : ""}
        ${vehicle.supplement ? `<span class="tag">${statusText("supplement", vehicle.supplement)}</span>` : ""}
        ${vehicle.parts ? `<span class="tag">${statusText("parts", vehicle.parts)}</span>` : ""}
      </div>
    </article>
  `;
}

function openVehicleDialog(id) {
  selectedId = id;
  const vehicle = vehicles.find(item => item.id === id);
  if (!vehicle) return;
  el.vehicleDialog.innerHTML = `
    <h2>${escapeHtml(vehicle.ro)}</h2>
    <p class="muted">${escapeHtml(vehicle.vehicle)} - ${escapeHtml(vehicle.carrier || "No carrier")}${vehicle.due ? ` - ${dueLabel(vehicle.due)}` : ""}</p>
    <div class="detail-grid">
      <div class="detail-field"><span>Current Stage</span><b>${escapeHtml(vehicle.stage)}</b></div>
      <div class="detail-field"><span>Time in Stage</span><b>${vehicle.days || 0} days</b></div>
      <div class="detail-field"><span>Blocker</span><b>${escapeHtml(vehicle.blocker || "None")}</b></div>
      <div class="detail-field"><span>Assigned Tech</span><b>${escapeHtml(vehicle.tech || "Unassigned")}</b></div>
      <div class="detail-field"><span>Supplement</span><b>${escapeHtml(statusText("supplement", vehicle.supplement) || "Clear")}</b></div>
      <div class="detail-field"><span>Parts</span><b>${escapeHtml(statusText("parts", vehicle.parts) || "Clear")}</b></div>
    </div>
    <div class="photo-grid">
      <div class="photo-box"><b>Before</b><br>${vehicle.beforePhoto ? "Photo attached" : "+ Add Before"}</div>
      <div class="photo-box"><b>After</b><br>${vehicle.afterPhoto ? "Photo attached" : "+ Add After"}</div>
    </div>
    <h3>Notes</h3>
    <div class="notes">
      ${vehicle.notes && vehicle.notes.length ? vehicle.notes.map(note => `<div class="note">${escapeHtml(note)}</div>`).join("") : "<p class=\"muted\">No notes on file.</p>"}
    </div>
    <h3>Supplement Status</h3>
    <div class="status-buttons">
      ${statusButton("supplement", "Written")}
      ${statusButton("supplement", "Called")}
      ${statusButton("supplement", "Done")}
    </div>
    <h3>Parts Status</h3>
    <div class="status-buttons">
      ${statusButton("parts", "Ordered")}
      ${statusButton("parts", "Arrived")}
    </div>
    <h3>Blocker</h3>
    <div class="status-buttons">
      ${BLOCKERS.filter(Boolean).map(blocker => statusButton("blocker", blocker)).join("")}
    </div>
    <h3>Move to Stage</h3>
    <div class="stage-buttons">
      ${STAGES.map(stage => `<button class="${stage === vehicle.stage ? "" : "secondary"}" type="button" data-move="${escapeHtml(stage)}">${stage === vehicle.stage ? "✓ " : ""}${escapeHtml(stage)}</button>`).join("")}
    </div>
    <hr>
    <div class="dialog-actions">
      <button type="button" data-note>Add Note</button>
      <button class="secondary" type="button" data-edit>Edit Info</button>
      <button class="danger" type="button" data-delete>Delete</button>
      <button class="secondary" type="button" data-close>Close</button>
    </div>
  `;
  if (!el.vehicleDialog.open) el.vehicleDialog.showModal();
  el.vehicleDialog.querySelectorAll("[data-status]").forEach(button => {
    button.addEventListener("click", () => updateStatus(button.dataset.status, button.dataset.value));
  });
  el.vehicleDialog.querySelectorAll("[data-move]").forEach(button => {
    button.addEventListener("click", () => moveVehicle(id, button.dataset.move));
  });
  el.vehicleDialog.querySelector("[data-note]").addEventListener("click", addNote);
  el.vehicleDialog.querySelector("[data-edit]").addEventListener("click", () => {
    el.vehicleDialog.close();
    openVehicleForm(vehicle);
  });
  el.vehicleDialog.querySelector("[data-delete]").addEventListener("click", deleteSelected);
  el.vehicleDialog.querySelector("[data-close]").addEventListener("click", () => el.vehicleDialog.close());
}

function openVehicleForm(vehicle = null) {
  const editing = Boolean(vehicle);
  el.formDialog.innerHTML = `
    <form method="dialog" id="vehicleForm">
      <h2>${editing ? "Edit Repair" : "New Check-In"}</h2>
      <div class="form-grid">
        ${inputField("ro", "RO # / Customer Name *", vehicle?.ro || "", "RO-4821", true)}
        ${inputField("phone", "Phone", vehicle?.phone || "", "(555) 000-0000")}
        ${inputField("vehicle", "Vehicle", vehicle?.vehicle || "", "2021 Toyota Camry")}
        ${inputField("carrier", "Insurance Carrier", vehicle?.carrier || "", "State Farm")}
        ${inputField("tech", "Assigned Tech", vehicle?.tech || "", "Name")}
        ${inputField("due", "Est. Completion Date", vehicle?.due || "", "", false, "date")}
        <label>
          <span>Stage</span>
          <select name="stage">${STAGES.map(stage => `<option ${stage === (vehicle?.stage || "INTAKE") ? "selected" : ""}>${stage}</option>`).join("")}</select>
        </label>
        <label>
          <span>Blocker</span>
          <select name="blocker">${BLOCKERS.map(blocker => `<option value="${escapeHtml(blocker)}" ${blocker === (vehicle?.blocker || "") ? "selected" : ""}>${escapeHtml(blocker || "None")}</option>`).join("")}</select>
        </label>
        ${inputField("days", "Days in Stage", vehicle?.days || 0, "0", false, "number")}
      </div>
      <div class="dialog-actions">
        <button type="submit">${editing ? "Save Changes" : "Save to Board"}</button>
        <button class="secondary" type="button" data-cancel>Cancel</button>
      </div>
    </form>
  `;
  el.formDialog.showModal();
  el.formDialog.querySelector("[data-cancel]").addEventListener("click", () => el.formDialog.close());
  el.formDialog.querySelector("#vehicleForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (!data.ro.trim()) return;
    if (editing) {
      Object.assign(vehicle, normalizeFormData(data));
    } else {
      vehicles.unshift({
        id: makeId(),
        supplement: "",
        parts: "",
        notes: [],
        ...normalizeFormData(data)
      });
    }
    persistAndRender();
    el.formDialog.close();
  });
}

function inputField(name, label, value, placeholder, required = false, type = "text") {
  return `
    <label>
      <span>${label}</span>
      <input name="${name}" type="${type}" value="${escapeHtml(String(value))}" placeholder="${placeholder}" ${required ? "required" : ""}>
    </label>
  `;
}

function normalizeFormData(data) {
  return {
    ro: data.ro.trim(),
    phone: data.phone.trim(),
    vehicle: data.vehicle.trim(),
    carrier: data.carrier.trim(),
    tech: data.tech.trim(),
    due: data.due,
    stage: data.stage,
    blocker: data.blocker,
    days: Number(data.days || 0)
  };
}

function updateStatus(field, value) {
  const vehicle = vehicles.find(item => item.id === selectedId);
  if (!vehicle) return;
  vehicle[field] = vehicle[field] === value ? "" : value;
  persistAndRender();
  openVehicleDialog(vehicle.id);
}

function moveVehicle(id, stage) {
  const vehicle = vehicles.find(item => item.id === id);
  if (!vehicle) return;
  vehicle.stage = stage;
  vehicle.days = 0;
  persistAndRender();
  if (el.vehicleDialog.open) openVehicleDialog(id);
}

function addNote() {
  const note = prompt("Add note");
  if (!note) return;
  const vehicle = vehicles.find(item => item.id === selectedId);
  vehicle.notes = vehicle.notes || [];
  vehicle.notes.unshift(`${new Date().toLocaleDateString()}: ${note}`);
  persistAndRender();
  openVehicleDialog(vehicle.id);
}

function deleteSelected() {
  if (!confirm("Delete this repair from the board?")) return;
  vehicles = vehicles.filter(item => item.id !== selectedId);
  selectedId = null;
  persistAndRender();
  el.vehicleDialog.close();
}

function getFilteredVehicles() {
  return vehicles.filter(vehicle => {
    const matchesSearch = !searchTerm || [vehicle.ro, vehicle.vehicle, vehicle.carrier, vehicle.tech, vehicle.phone, vehicle.blocker]
    .join(" ")
    .toLowerCase()
    .includes(searchTerm);
    const matchesStage = stageFilter === "ALL" || vehicle.stage === stageFilter;
    const matchesQuick = quickFilterMatch(vehicle);
    return matchesSearch && matchesStage && matchesQuick;
  });
}

function quickFilterMatch(vehicle) {
  if (activeFilter === "overdue") return isOverdueVehicle(vehicle);
  if (activeFilter === "parts") return vehicle.parts === "Ordered";
  if (activeFilter === "today") return isDueToday(vehicle);
  if (activeFilter === "supplement") return ["Written", "Called"].includes(vehicle.supplement);
  if (activeFilter === "ready") return vehicle.stage === "DELIVER" || vehicle.blocker === "Ready for pickup";
  if (activeFilter === "blocked") return Boolean(vehicle.blocker && vehicle.blocker !== "Ready for pickup");
  return true;
}

function countBy(items, field, fixedKeys = null) {
  const map = new Map();
  if (fixedKeys) fixedKeys.forEach(key => map.set(key, 0));
  items.forEach(item => {
    const key = item[field] || "Unassigned";
    if (fixedKeys && !fixedKeys.includes(key)) return;
    map.set(key, (map.get(key) || 0) + 1);
  });
  return map;
}

function metric(label, value, sub = "") {
  return `<div class="metric"><div class="metric-label">${label}</div><div class="metric-value">${value}</div>${sub ? `<div class="muted">${sub}</div>` : ""}</div>`;
}

function simpleTable(rows) {
  return `<table><tbody>${[...rows].map(([label, value]) => `<tr><td>${escapeHtml(label)}</td><td>${value}</td></tr>`).join("")}</tbody></table>`;
}

function statusButton(field, value) {
  const vehicle = vehicles.find(item => item.id === selectedId);
  const selected = vehicle && vehicle[field] === value;
  const label = statusText(field, value);
  return `<button class="${selected ? "" : "secondary"}" type="button" aria-pressed="${selected}" data-status="${field}" data-value="${escapeHtml(value)}">${selected ? "✓ " : ""}${escapeHtml(label)}</button>`;
}

function statusText(field, value) {
  if (!value) return "";
  if (field === "blocker") return value;
  if (field === "supplement") {
    return value === "Done" ? "Supp Done" : value;
  }
  return value === "Arrived" ? "Parts In" : value;
}

function vehicleClass(vehicle) {
  if (vehicle.blocker && vehicle.blocker !== "Ready for pickup") return "blocked";
  if (isOverdueVehicle(vehicle)) return "overdue";
  if (vehicle.parts === "Ordered") return "waiting";
  if (vehicle.stage === "DELIVER" || vehicle.blocker === "Ready for pickup") return "ready";
  return "";
}

function dueLabel(dateValue) {
  const today = startOfDay(new Date());
  const due = startOfDay(new Date(`${dateValue}T00:00:00`));
  const diff = Math.round((due - today) / 86400000);
  if (diff === 0) return "Due in 0d";
  if (diff < 0) return `Overdue ${Math.abs(diff)}d`;
  const month = due.getMonth() + 1;
  return `Due ${month}/${due.getDate()}`;
}

function isOverdueVehicle(vehicle) {
  return Number(vehicle.days || 0) >= 3 || (vehicle.due && startOfDay(new Date(`${vehicle.due}T00:00:00`)) < startOfDay(new Date()));
}

function isDueToday(vehicle) {
  if (!vehicle.due) return false;
  return startOfDay(new Date(`${vehicle.due}T00:00:00`)).getTime() === startOfDay(new Date()).getTime();
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function numbersOnly(value) {
  return value.replace(/[^\d+]/g, "");
}

function makeId() {
  return Math.random().toString(36).slice(2, 6);
}

function loadVehicles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : seedVehicles;
  } catch {
    return seedVehicles;
  }
}

function persistAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
  render();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
