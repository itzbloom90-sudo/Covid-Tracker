const BASE_URL = "https://disease.sh/v3/covid-19";

// Fetch current global stats, or a specific country's stats if a country name/code is passed
export const fetchData = async (country) => {
  const url = country
    ? `${BASE_URL}/countries/${country}`
    : `${BASE_URL}/all`;

  try {
    const { confirmed, recovered, deaths, lastUpdate } = await (
      await fetch(url)
    ).json().then((data) => ({
      confirmed: { value: data.cases },
      recovered: { value: data.recovered },
      deaths: { value: data.deaths },
      lastUpdate: data.updated,
    }));

    return { confirmed, recovered, deaths, lastUpdate };
  } catch (error) {
    console.error("Error fetching COVID data:", error);
    throw error;
  }
};

// Fetch historical daily data for the global line chart (last 120 days)
export const fetchDailyData = async () => {
  try {
    const { cases, deaths } = await (
      await fetch(`${BASE_URL}/historical/all?lastdays=120`)
    ).json();

    const chartData = Object.keys(cases).map((date) => ({
      date,
      confirmed: cases[date],
      deaths: deaths[date],
    }));

    return chartData;
  } catch (error) {
    console.error("Error fetching historical data:", error);
    throw error;
  }
};

// Fetch list of all countries for the dropdown
export const fetchCountries = async () => {
  try {
    const countries = await (await fetch(`${BASE_URL}/countries`)).json();
    return countries.map((country) => country.country).sort();
  } catch (error) {
    console.error("Error fetching country list:", error);
    throw error;
  }
};
