import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

function App() {
  const [position, setPosition] = useState("Forward");
  const [minutes, setMinutes] = useState("");
  const [shots, setShots] = useState("");

  const [result, setResult] = useState(null);
  const [points, setPoints] = useState([]);
  const [lineParams, setLineParams] = useState(null);

  const predict = async () => {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        position,
        minutes: Number(minutes),
        shots: Number(shots),
      }),
    });

    const data = await response.json();
    setResult(data.predicted_goals);
    setPoints(data.points);
    setLineParams({ a: data.a, b: data.b });
  };

  // =====================
  // Chart.js data
  // =====================
  let chartData = null;

  if (lineParams && points.length > 0) {
    const xValues = points.map((p) => p.minutes);
    const minX = Math.min(...xValues);
    const maxX = Math.max(...xValues);

    const regressionX = [minX, maxX];
    const regressionY = regressionX.map((x) => lineParams.a * x + lineParams.b);

    chartData = {
      datasets: [
        {
          label: "Données réelles (Redis)",
          data: points.map((p) => ({ x: p.minutes, y: p.goals })),
          backgroundColor: "#2563eb",
          pointRadius: 5,
          showLine: false,
        },
        {
          label: "Droite de régression (shots fixés)",
          data: regressionX.map((x, i) => ({
            x,
            y: regressionY[i],
          })),
          borderColor: "#16a34a",
          tension: 0,
        },
        {
          label: "Entrée utilisateur",
          data: [{ x: Number(minutes), y: result }],
          backgroundColor: "red",
          pointRadius: 7,
          showLine: false,
        },
      ],
    };
  }

  const chartOptions = {
    responsive: true,
    scales: {
      x: {
        type: "linear",
        title: { display: true, text: "Minutes jouées (saison)" },
      },
      y: {
        title: { display: true, text: "Buts (saison)" },
      },
    },
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>⚽ Soccer Goal Predictor</h1>
        <p style={styles.subtitle}>
          Machine Learning-powered goal prediction based on player statistics
        </p>
      </div>

      {/* MAIN */}
      <div style={styles.container}>
        {/* LEFT CARD */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Player Statistics</h2>

          <label style={styles.label}>Player Position</label>
          <select
            style={styles.input}
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          >
            <option>Forward</option>
            <option>Midfielder</option>
            <option>Defender</option>
            <option>Goalkeeper</option>
          </select>

          <label style={styles.label}>Minutes Played (season)</label>
          <input
            type="number"
            placeholder="e.g. 2000"
            style={styles.input}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />

          <label style={styles.label}>Number of Shots (season)</label>
          <input
            type="number"
            placeholder="e.g. 50"
            style={styles.input}
            value={shots}
            onChange={(e) => setShots(e.target.value)}
          />

          <button style={styles.button} onClick={predict}>
            Predict Goals
          </button>
        </div>

        {/* RIGHT CARD */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Prediction Result</h2>

          {result === null ? (
            <div style={styles.empty}>
              <p>No predictions yet.</p>
              <p>Enter player statistics and click predict.</p>
            </div>
          ) : (
            <>
              <h3 style={styles.result}>
                🎯 Predicted Goals (season): {result}
              </h3>
              {chartData && <Line data={chartData} options={chartOptions} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// =====================
// STYLES (DESIGN ONLY)
// =====================
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6fb",
    fontFamily: "Inter, Arial, sans-serif",
    padding: "40px",
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
  },
  title: {
    fontSize: "36px",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "16px",
  },
  container: {
    display: "flex",
    gap: "30px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  card: {
    flex: 1,
    background: "white",
    borderRadius: "14px",
    padding: "30px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },
  cardTitle: {
    fontSize: "22px",
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    marginTop: "16px",
    fontWeight: 500,
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "15px",
  },
  button: {
    marginTop: "24px",
    width: "100%",
    padding: "14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    color: "#9ca3af",
    marginTop: "80px",
  },
  result: {
    marginBottom: "20px",
    textAlign: "center",
    fontSize: "22px",
    color: "#111827",
  },
};

export default App;
