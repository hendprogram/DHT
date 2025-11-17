setInterval(() => {
  fetch("/data")
    .then(res => res.json())
    .then(data => {
      if (!data || data.temperature === undefined || data.humidity === undefined) {
        console.warn("⚠ Data undefined:", data);
        return;
      }

      // Update teks di dashboard
      document.getElementById("temp").textContent = data.temperature;
      document.getElementById("hum").textContent = data.humidity;

      // Update grafik
      updateHumidityGraph(data.humidity);
    })
    .catch(err => console.error("⚠ Error fetch:", err));
}, 2000);
const ctx = document.getElementById("humidityChart").getContext("2d");

const humidityChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "Humidity (%)",
      data: [],
      borderColor: "#8a2be2",
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 0
    }]
  },
  options: {
    responsive: true,
    scales: {
      x: {
        ticks: { color: "#ccc" },
        grid: { color: "#222" }
      },
      y: {
        ticks: { color: "#ccc" },
        grid: { color: "#222" }
      }
    },
    plugins: {
      legend: { labels: { color: "white" } }
    }
  }
});

function updateHumidityGraph(hum) {
  const time = new Date().toLocaleTimeString();

  humidityChart.data.labels.push(time);
  humidityChart.data.datasets[0].data.push(hum);

  if (humidityChart.data.labels.length > 20) {
    humidityChart.data.labels.shift();
    humidityChart.data.datasets[0].data.shift();
  }

  humidityChart.update();
}

setInterval(() => {
  fetch("/data")
    .then(res => res.json())
    .then(data => {

      const time = new Date().toLocaleTimeString();
      const logBox = document.getElementById("log");

      // Jika data tidak valid
      if (!data || data.temperature === undefined || data.humidity === undefined) {
        logBox.innerHTML += `[${time}] ❌ Data tidak valid<br>`;
        logBox.scrollTop = logBox.scrollHeight;
        return;
      }

      // Update teks
      document.getElementById("temp").textContent = data.temperature;
      document.getElementById("hum").textContent = data.humidity;

      // Update log (fix field name)
      logBox.innerHTML += `[${time}] Temp: ${data.temperature}°C | Hum: ${data.humidity}%<br>`;
      logBox.scrollTop = logBox.scrollHeight;

      // Update grafik
      updateHumidityGraph(data.humidity);
    })
    .catch(err => console.error("Fetch error:", err));
}, 2000);
