import React from "react";
import CountUp from "react-countup";

function StatCards({ data }) {
  if (!data?.confirmed) {
    return <p className="loading-text">Loading data…</p>;
  }

  const lastUpdate = new Date(data.lastUpdate).toDateString();

  const cards = [
    {
      key: "confirmed",
      label: "Infected",
      value: data.confirmed.value,
      caption: "Total confirmed cases of COVID-19.",
      accent: "infected",
    },
    {
      key: "recovered",
      label: "Recovered",
      value: data.recovered.value,
      caption: "People who have recovered from COVID-19.",
      accent: "recovered",
    },
    {
      key: "deaths",
      label: "Deaths",
      value: data.deaths.value,
      caption: "Deaths recorded as caused by COVID-19.",
      accent: "deaths",
    },
  ];

  return (
    <div className="cards-grid">
      {cards.map((card) => (
        <div className={`stat-card ${card.accent}`} key={card.key}>
          <h4 className="stat-label">{card.label}</h4>
          <h2 className="stat-value">
            <CountUp end={card.value} duration={1.5} separator="," />
          </h2>
          <p className="stat-date">{lastUpdate}</p>
          <p className="stat-caption">{card.caption}</p>
        </div>
      ))}
    </div>
  );
}

export default StatCards;
