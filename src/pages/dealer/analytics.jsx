import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import "../../styles/dealer-analytics.css";

ChartJS.register(
  ArcElement,
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
);

/* ------------------ UI COMPONENT ------------------ */
function DealerAnalytics({ bookings = [], stats }) {
  /* -------- Doughnut: Booking Status -------- */
  const bookingStatusData = {
    labels: ["Approved", "Pending", "Cancelled"],
    datasets: [
      {
        data: stats
          ? [stats.approved, stats.pending, stats.cancelled]
          : [0, 0, 0],
        backgroundColor: ["#49d6c4", "#facc15", "#ff6b6b"],
        borderWidth: 0
      }
    ]
  };

  /* -------- Bar: Revenue by Date -------- */
  const revenueByDateData = {
    labels: bookings.map((b) => b.date),
    datasets: [
      {
        label: "Revenue (₹)",
        data: bookings.map((b) => b.fare),
        backgroundColor: "#1e90ff",
        borderRadius: 6
      }
    ]
  };

  const packageTypeData = {
    labels: ["Budget", "Standard", "Premium"],
    datasets: [
      {
        label: "Packages Chosen",
        data: [10, 32, 2],
        borderColor: "#6be3f0",
        backgroundColor: "rgba(107,227,240,0.15)",
        tension: 0.4,
        fill: true,
        pointRadius: 5
      }
    ]
  };

  return (
    <div className="analytics">
      <h2>Booking Analytics</h2>

      {/* Charts ONLY */}
      <div className="stats-grid">
        <div className="chart-card">
          <h3 className="muted">Booking Status</h3>
          <Doughnut data={bookingStatusData} />
        </div>

        <div className="chart-card">
          <h3 className="muted">Revenue by Date</h3>
          <Bar
            data={revenueByDateData}
            options={{
              responsive: true,
              plugins: { legend: { display: false } }
            }}
          />
          <h3 className="muted">Package Types Chosen</h3>
          <Line
            data={packageTypeData}
            options={{
              responsive: true,
              plugins: { legend: { display: false } }
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default DealerAnalytics;

/* ------------------ DATA FUNCTION ------------------ */
export async function getDealerStats() {
  // mock API (replace later with Firestore)
  return {
    total: 42,
    approved: 28,
    pending: 9,
    cancelled: 5,
    revenue: 320000
  };
}
