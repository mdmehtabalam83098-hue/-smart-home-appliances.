
let lastUnits = 0;
let lastCost = 0;

// Search appliances
function searchAppliances() {
  const searchText = document
    .getElementById("search")
    .value.toLowerCase();

  const appliances = document.querySelectorAll(".appliance");
  let found = 0;

  appliances.forEach(item => {
    const matches = item.innerText
      .toLowerCase()
      .includes(searchText);

    item.style.display = matches ? "block" : "none";

    if (matches) found++;
  });

  document.getElementById("noResults").hidden = found !== 0;
}

// Calculate electricity consumption
function calculateEnergy() {
  const power = Number(document.getElementById("power").value);
  const hours = Number(document.getElementById("hours").value);
  const days = Number(document.getElementById("days").value);
  const rate = Number(document.getElementById("rate").value);

  const result = document.getElementById("result");

  if (
    !Number.isFinite(power) ||
    !Number.isFinite(hours) ||
    !Number.isFinite(days) ||
    !Number.isFinite(rate) ||
    power <= 0 ||
    hours < 0 ||
    hours > 24 ||
    days <= 0 ||
    rate < 0
  ) {
    result.innerHTML = "Please enter valid values. Hours must be between 0 and 24.";
    return;
  }

  // Electricity units = Power × Hours × Days / 1000
  lastUnits = (power * hours * days) / 1000;

  // Estimated cost
  lastCost = lastUnits * rate;

  result.innerHTML = `
    <h3>Electricity Calculation Result</h3>
    <p>Daily Consumption: ${(power * hours / 1000).toFixed(3)} kWh</p>
    <p>Total Consumption: ${lastUnits.toFixed(2)} Units</p>
    <p>Estimated Electricity Bill: ₹${lastCost.toFixed(2)}</p>
    <p>Period: ${days} days</p>
    <small>Estimate only. Actual bills may include fixed charges,
    taxes and slab-based tariffs.</small>
  `;
}

// Simple rule-based energy suggestions
function getSuggestion() {
  const suggestion = document.getElementById("suggestion");

  if (lastUnits <= 0) {
    suggestion.innerHTML =
      "Please calculate electricity consumption first.";
    return;
  }

  if (lastUnits > 100) {
    suggestion.innerHTML =
      "High usage detected. Check high-power appliances, " +
      "reduce unnecessary operating hours and switch off unused devices.";
  } else if (lastUnits > 30) {
    suggestion.innerHTML =
      "Moderate usage. Try using LED bulbs and energy-efficient appliances.";
  } else {
    suggestion.innerHTML =
      "Your calculated usage is relatively low. Continue saving electricity!";
  }
                                              }
                                                       
