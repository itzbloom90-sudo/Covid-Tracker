import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { fetchDailyData } from "../lib/api";

function Chart({ data, country }) {
  const [dailyData, setDailyData] = useState([]);

  useEffect(() => {
    const getDailyData = async () => {
      const fetchedDailyData = await fetchDailyData();
      setDailyData(fetchedDailyData);
    };

    getDailyData();
  }, []);

  const formatTick = (tick) => {
    const parts = tick.split("/");
    return `${parts[0]}/${parts[1]}`;
  };

  const barData = data?.confirmed
    ? [
        {
          name: country || "Global",
          Infected: data.confirmed.value,
          Recovered: data.recovered.value,
          Deaths: data.deaths.value,
        },
      ]
    : [];

  return (
    <div className="chart-card">
      <h3 className="chart-title">
        {country ? `${country} — Current Totals` : "Global Trend — Last 120 Days"}
      </h3>

      {!country ? (
        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={dailyData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCEDEA" />
            <XAxis
              dataKey="date"
              tickFormatter={formatTick}
              interval={9}
              tick={{ fontSize: 11, fill: "#6B8288" }}
            />
            <YAxis tick={{ fontSize: 11, fill: "#6B8288" }} />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #DCEDEA",
                fontFamily: "IBM Plex Sans, sans-serif",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="confirmed"
              name="Infected"
              stroke="#6FA8DC"
              strokeWidth={2.5}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="deaths"
              name="Deaths"
              stroke="#E08585"
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={barData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCEDEA" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6B8288" }} />
            <YAxis tick={{ fontSize: 11, fill: "#6B8288" }} />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #DCEDEA",
                fontFamily: "IBM Plex Sans, sans-serif",
              }}
            />
            <Legend />
            <Bar dataKey="Infected" fill="#6FA8DC" radius={[6, 6, 0, 0]} />
            <Bar dataKey="Recovered" fill="#7FB88E" radius={[6, 6, 0, 0]} />
            <Bar dataKey="Deaths" fill="#E08585" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default Chart;
