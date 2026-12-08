// Model results reported for the hypertension model. Edit here if they change.
const metrics = [
  { label: "AUC", value: 0.79 },
  { label: "Sensitivity", value: 0.81 }
];

new Chart(document.getElementById("metricsChart"), {
  type: "bar",
  data: {
    labels: metrics.map(m => m.label),
    datasets: [{ data: metrics.map(m => m.value), backgroundColor: "#8ec5ff", borderRadius: 4 }]
  },
  options: {
    maintainAspectRatio: false,
    scales: {
      y: { min: 0, max: 1, ticks: { color: "#9aa4b2" }, grid: { color: "#2a323e" } },
      x: { ticks: { color: "#e8eaee" }, grid: { display: false } }
    },
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => c.parsed.y.toFixed(2) } } }
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
