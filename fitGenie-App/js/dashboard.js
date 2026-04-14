const API_BASE = "http://10.253.32.218:9090/api";

async function loadBMI() {
  try {
    const res = await fetch(`${API_BASE}/bmi/all`);
    const data = await res.json();

    if (data.length > 0) {
      const latest = data[data.length - 1];
      document.getElementById("bmi-value").innerText =
        latest.bmiValue || latest.bmi || "N/A";
    }
  } catch (err) {
    console.error("Failed to load BMI", err);
  }
}

window.onload = loadBMI;
const API_BASE = "http://10.253.32.218:9090/api";

async function loadBMIHistory() {

  try {

    const res = await fetch(`${API_BASE}/bmi/all`);
    const data = await res.json();

    const container = document.getElementById("bmiCards");
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML = "<p>No BMI records yet.</p>";
      return;
    }

    data.reverse().forEach(r => {

      const card = document.createElement("div");
      card.className = "bmi-card";

      card.innerHTML = `
        <div class="bmi-date">${new Date(r.createdAt).toLocaleDateString()}</div>
        <strong>BMI: ${r.bmiValue}</strong>
        <p>Height: ${r.height} cm</p>
        <p>Weight: ${r.weight} kg</p>
      `;

      container.appendChild(card);
    });

  } catch (err) {
    console.error("BMI load error", err);
  }
}

loadBMIHistory();