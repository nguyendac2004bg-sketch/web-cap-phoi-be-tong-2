const WORK_CONFIG = {
  concrete: {
    gradeLabel: "Mác bê tông",
    grades: ["M150", "M200", "M250", "M300", "M350"],
    shapes: [
      { id: "box", label: "Hình hộp chữ nhật", diagram: "L × B × H", formula: "V = L × B × H", fields: [
        { key: "L", label: "Chiều dài L (m)", val: 4 },
        { key: "B", label: "Chiều rộng B (m)", val: 0.25 },
        { key: "H", label: "Chiều cao H (m)", val: 0.4 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
      { id: "cylinder", label: "Hình trụ tròn", diagram: "π·(D/2)²·H", formula: "V = π × (D/2)² × H", fields: [
        { key: "D", label: "Đường kính D (m)", val: 0.4 },
        { key: "H", label: "Chiều cao H (m)", val: 3.2 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
      { id: "frustum", label: "Móng vát (Chóp cụt)", diagram: "H/3·(S₁+S₂+√S₁S₂)", formula: "V = (H/3) × (S₁ + S₂ + √(S₁·S₂))", fields: [
        { key: "L1", label: "Dài đáy L1 (m)", val: 1.4 },
        { key: "B1", label: "Rộng đáy B1 (m)", val: 1.4 },
        { key: "L2", label: "Dài đỉnh L2 (m)", val: 0.5 },
        { key: "B2", label: "Rộng đỉnh B2 (m)", val: 0.5 },
        { key: "H", label: "Chiều cao H (m)", val: 0.4 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
      { id: "trapezoid", label: "Móng băng vát", diagram: "(B₁+B₂)/2·H·L", formula: "V = ((B₁ + B₂)/2) × H × L", fields: [
        { key: "B1", label: "Đáy dưới B1 (m)", val: 1.0 },
        { key: "B2", label: "Đáy trên B2 (m)", val: 0.4 },
        { key: "H", label: "Chiều cao H (m)", val: 0.3 },
        { key: "L", label: "Chiều dài L (m)", val: 8 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
      { id: "prism", label: "Lăng trụ tam giác", diagram: "0.5·B·H·L", formula: "V = 0.5 × B × H × L", fields: [
        { key: "B", label: "Cạnh đáy B (m)", val: 0.6 },
        { key: "H", label: "Chiều cao H (m)", val: 0.4 },
        { key: "L", label: "Chiều dài L (m)", val: 2 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
    ],
  },
  masonry: {
    gradeLabel: "Mác vữa xây",
    grades: ["M50", "M75", "M100"],
    shapes: [
      { id: "rect_wall", label: "Tường chữ nhật", diagram: "L × H − S_trừ", formula: "S_thực = (L × H) − S_trừ", fields: [
        { key: "L", label: "Chiều dài L (m)", val: 5 },
        { key: "H", label: "Chiều cao H (m)", val: 3 },
        { key: "S_minus", label: "Diện tích trừ (m²)", val: 1.2 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
      { id: "gable_wall", label: "Đầu hồi tam giác", diagram: "0.5 × L × H", formula: "S_thực = 0.5 × L × H", fields: [
        { key: "L", label: "Cạnh đáy L (m)", val: 6 },
        { key: "H", label: "Chiều cao H (m)", val: 2 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
    ],
  },
  plaster: {
    gradeLabel: "Mác vữa trát",
    grades: ["M50", "M75", "M100"],
    shapes: [
      { id: "flat_wall", label: "Trát mặt phẳng", diagram: "(L·H − S_trừ)·t", formula: "V = ((L × H) − S_trừ) × t", fields: [
        { key: "L", label: "Chiều dài L (m)", val: 5 },
        { key: "H", label: "Chiều cao H (m)", val: 3 },
        { key: "S_minus", label: "Diện tích trừ (m²)", val: 1.2 },
        { key: "thickness_m", label: "Chiều dày t (m)", val: 0.015 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
      { id: "round_col", label: "Trát cột tròn", diagram: "π · D · H · t", formula: "V = π × D × H × t", fields: [
        { key: "D", label: "Đường kính D (m)", val: 0.4 },
        { key: "H", label: "Chiều cao H (m)", val: 3 },
        { key: "thickness_m", label: "Chiều dày t (m)", val: 0.015 },
        { key: "n", label: "Số lượng (n)", val: 1 },
        { key: "k", label: "Hao hụt (%)", val: 3 },
      ]},
    ],
  },
};

let currentWork = "concrete";
let currentShape = "box";
let lastResult = null;
const schedule = [];
const $ = (id) => document.getElementById(id);

function setNormInputsDisabled(disabled) {
  ["normCement", "normSand", "normStone", "normWater"].forEach((id) => {
    $(id).disabled = disabled;
  });
}

function renderWorkUI() {
  const cfg = WORK_CONFIG[currentWork];
  currentShape = cfg.shapes[0].id;
  $("gradeLabel").textContent = cfg.gradeLabel;
  $("gradeSelect").innerHTML = cfg.grades
    .map((g, i) => `<option value="${g}" ${g === "M200" || (currentWork !== "concrete" && i === 1) ? "selected" : ""}>${g}</option>`)
    .join("");

  $("geometryCards").innerHTML = cfg.shapes
    .map((s, idx) => `<div class="geo-card ${idx === 0 ? "active" : ""}" data-shape="${s.id}">${s.label}</div>`)
    .join("");

  document.querySelectorAll(".geo-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".geo-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      currentShape = card.dataset.shape;
      renderInputs();
      runCalculate();
    });
  });

  renderInputs();
  runCalculate();
}

function renderInputs() {
  const shapeObj = WORK_CONFIG[currentWork].shapes.find((s) => s.id === currentShape);
  $("diagramBox").textContent = shapeObj.diagram;
  $("formulaBox").innerHTML = `<strong>${shapeObj.label}</strong>Công thức: ${shapeObj.formula}`;

  let html = shapeObj.fields
    .map((f) => `<label><span>${f.label}</span><input type="number" step="any" data-key="${f.key}" value="${f.val}" /></label>`)
    .join("");

  if (currentWork === "masonry") {
    html += `
      <label><span>Chiều dày tường</span><select id="wallThickness"><option value="110">110 mm</option><option value="220">220 mm</option></select></label>
      <label><span>Loại gạch</span><select id="brickType"><option value="4_lo">Gạch ống 4 lỗ</option><option value="dac">Gạch đặc</option></select></label>
    `;
  }

  $("inputFields").innerHTML = html;
  $("inputFields").querySelectorAll("input, select").forEach((el) => {
    el.addEventListener("input", runCalculate);
    el.addEventListener("change", runCalculate);
  });
}

function buildPayload() {
  const dims = {};
  let n = 1;
  let k = 3;
  let thicknessM = 0.015;

  $("inputFields").querySelectorAll("input[data-key]").forEach((inp) => {
    const key = inp.dataset.key;
    const val = parseFloat(inp.value) || 0;
    if (key === "n") n = val;
    else if (key === "k") k = val;
    else if (key === "thickness_m") thicknessM = val;
    else dims[key] = val;
  });

  const payload = {
    work_type: currentWork,
    shape: currentShape,
    dims,
    n,
    k,
    grade: $("gradeSelect").value,
    slump: parseFloat($("slumpSelect").value) || 6,
    cement_grade: $("cementGrade").value,
    stone_size: $("stoneSize").value,
    sand_type: $("sandType").value,
    thickness_m: thicknessM,
  };

  if (currentWork === "masonry") {
    payload.thickness = parseInt($("wallThickness")?.value || "110", 10);
    payload.brick_type = $("brickType")?.value || "4_lo";
  }

  if ($("customNormToggle").checked) {
    payload.custom_norm = {
      cement_kg: $("normCement").value !== "" ? parseFloat($("normCement").value) : null,
      sand_m3: $("normSand").value !== "" ? parseFloat($("normSand").value) : null,
      stone_m3: $("normStone").value !== "" ? parseFloat($("normStone").value) : null,
      water_l: $("normWater").value !== "" ? parseFloat($("normWater").value) : null,
    };
  }
  return payload;
}

async function runCalculate() {
  const res = await fetch("/api/calculate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(buildPayload()),
  });
  const data = await res.json();
  if (data.error) return;
  lastResult = data;

  if (!$("customNormToggle").checked && data.actual_vol_m3 > 0) {
    $("normCement").value = (data.cement_kg / data.actual_vol_m3).toFixed(1);
    $("normSand").value = (data.sand_m3 / data.actual_vol_m3).toFixed(3);
    $("normStone").value = (data.stone_m3 / data.actual_vol_m3).toFixed(3);
    $("normWater").value = (data.water_l / data.actual_vol_m3).toFixed(0);
  }

  const volLabel = currentWork === "concrete" ? "Bê tông thực tế" : "Vữa thực tế";
  $("resultCards").innerHTML = `
    <div class="stat-box"><span>Khối lượng gốc</span><strong>${data.base_vol_m3.toFixed(3)} m³</strong></div>
    <div class="stat-box"><span>${volLabel}</span><strong>${data.actual_vol_m3.toFixed(3)} m³</strong></div>
    <div class="stat-box"><span>Xi măng (bao 50kg)</span><strong>${data.cement_bags_exact.toFixed(1)} bao (${Math.round(data.cement_kg)} kg)</strong></div>
    <div class="stat-box"><span>Cát</span><strong>${data.sand_m3.toFixed(3)} m³</strong></div>
    <div class="stat-box"><span>Đá dăm</span><strong>${data.stone_m3.toFixed(3)} m³</strong></div>
    <div class="stat-box"><span>Nước</span><strong>${Math.round(data.water_l)} lít</strong></div>
  `;

  const r = data.ratios;
  const items = [
    { label: "Xi măng", pct: r.cement_pct, color: "#1e293b" },
    { label: "Cát", pct: r.sand_pct, color: "#d97706" },
    { label: "Đá", pct: r.stone_pct, color: "#2563eb" },
    { label: "Nước", pct: r.water_pct, color: "#0ea5e9" },
  ];
  $("ratioBar").innerHTML = items
    .map((it) => `<div style="width:${it.pct}%;background:${it.color}">${it.pct >= 10 ? `${it.pct}%` : ""}</div>`)
    .join("");
  $("ratioLegend").innerHTML = items
    .map((it) => `<span><i style="display:inline-block;width:9px;height:9px;background:${it.color};border-radius:2px"></i> ${it.label}: <b>${it.pct}%</b></span>`)
    .join("");
}

function renderSchedule() {
  const tbody = $("scheduleTable").querySelector("tbody");
  tbody.innerHTML = schedule.map((row, idx) => `
    <tr>
      <td>${row.name}</td>
      <td>${row.grade} / ${row.slumpLabel}</td>
      <td>${row.actual_vol_m3.toFixed(2)} m³</td>
      <td>${row.cement_bags_exact.toFixed(1)}</td>
      <td>${row.sand_m3.toFixed(2)}</td>
      <td>${row.stone_m3.toFixed(2)}</td>
      <td><button class="btn btn-del" data-idx="${idx}" type="button">Xóa</button></td>
    </tr>
  `).join("");

  tbody.querySelectorAll(".btn-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      schedule.splice(Number(btn.dataset.idx), 1);
      renderSchedule();
    });
  });

  const sum = (key) => schedule.reduce((acc, r) => acc + Number(r[key] || 0), 0);
  $("totVol").textContent = `${sum("actual_vol_m3").toFixed(2)} m³`;
  $("totBags").textContent = sum("cement_bags_exact").toFixed(1);
  $("totSand").textContent = sum("sand_m3").toFixed(2);
  $("totStone").textContent = sum("stone_m3").toFixed(2);
}

function exportCSV() {
  const headers = ["Cấu kiện", "Mác / Độ sụt", "Khối lượng (m3)", "Xi măng (bao)", "Cát (m3)", "Đá (m3)", "Nước (lít)"];
  const lines = [
    headers.join(","),
    ...schedule.map((r) => [
      `"${r.name}"`, `"${r.grade} / ${r.slumpLabel}"`,
      r.actual_vol_m3.toFixed(2), r.cement_bags_exact.toFixed(1),
      r.sand_m3.toFixed(2), r.stone_m3.toFixed(2), Math.round(r.water_l),
    ].join(",")),
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bang-ke-cap-phoi.csv";
  a.click();
  URL.revokeObjectURL(url);
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentWork = tab.dataset.work;
    renderWorkUI();
  });
});

$("customNormToggle").addEventListener("change", (e) => {
  setNormInputsDisabled(!e.target.checked);
  runCalculate();
});

["gradeSelect", "slumpSelect", "cementGrade", "stoneSize", "sandType", "normCement", "normSand", "normStone", "normWater"]
  .forEach((id) => {
    $(id).addEventListener("input", runCalculate);
    $(id).addEventListener("change", runCalculate);
  });

$("addScheduleBtn").addEventListener("click", () => {
  if (!lastResult) return;
  const shapeObj = WORK_CONFIG[currentWork].shapes.find((s) => s.id === currentShape);
  const name = $("itemNameInput").value.trim() || `${shapeObj.label} #${schedule.length + 1}`;
  const slumpLabel = $("slumpSelect").selectedOptions[0]?.textContent || "";
  schedule.push({
    name,
    grade: $("gradeSelect").value,
    slumpLabel,
    ...lastResult,
  });
  $("itemNameInput").value = "";
  renderSchedule();
});

$("exportCsvBtn").addEventListener("click", exportCSV);
$("printBtn").addEventListener("click", () => window.print());

setNormInputsDisabled(true);
renderWorkUI();
