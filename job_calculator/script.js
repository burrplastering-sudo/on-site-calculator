const DAY_RATE = 220;
const SQM_RATE = 20;
const LABOURER_RATE = 80;
const MATERIALS = {
  multi: 11,
  bonding: 15,
  board: 11,
  angle: 2.5,
  stop: 5
};

function addDay() {
  const container = document.getElementById("days-inputs");
  const input = document.createElement("input");
  input.type = "number";
  input.placeholder = "Enter 1 for a day";
  input.oninput = calculate;
  container.appendChild(input);
  calculate();
}

function calculate() {
  let daysInputs = document.querySelectorAll("#days-inputs input");
  let daysTotal = 0;
  daysInputs.forEach(inp => {
    let val = parseFloat(inp.value) || 0;
    daysTotal += val * DAY_RATE;
  });
  document.getElementById("days-total").innerText = daysTotal.toFixed(2);

  let sqm = parseFloat(document.getElementById("sqm").value) || 0;
  let sqmTotal = sqm * SQM_RATE;
  document.getElementById("sqm-total").innerText = sqmTotal.toFixed(2);

  let labourerDays = parseFloat(document.getElementById("labourer-days").value) || 0;
  let labourerTotal = labourerDays * LABOURER_RATE;
  document.getElementById("labourer-total").innerText = labourerTotal.toFixed(2);

  let materialsTotal = 0;
  for (let key in MATERIALS) {
    let qty = parseFloat(document.getElementById(key).value) || 0;
    materialsTotal += qty * MATERIALS[key];
  }
  document.getElementById("materials-total").innerText = materialsTotal.toFixed(2);

  let grandTotal = daysTotal + sqmTotal + labourerTotal + materialsTotal;
  document.getElementById("grand-total").innerText = grandTotal.toFixed(2);
}

// Start with 7 day inputs
window.onload = () => {
  for (let i = 0; i < 7; i++) {
    addDay();
  }
};
