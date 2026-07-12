import { useState, useEffect } from "react";
import Head from "next/head";
import Header from "../components/Header";
import StatCards from "../components/StatCards";
import CountryPicker from "../components/CountryPicker";
import Chart from "../components/Chart";
import { fetchData } from "../lib/api";

export default function Home() {
  const [data, setData] = useState({});
  const [country, setCountry] = useState("");

  useEffect(() => {
    const getInitialData = async () => {
      const fetchedData = await fetchData();
      setData(fetchedData);
    };

    getInitialData();
  }, []);

  const handleCountryChange = async (selectedCountry) => {
    const fetchedData = await fetchData(selectedCountry);
    setCountry(selectedCountry);
    setData(fetchedData);
  };

  return (
    <>
      <Head>
        <title>COVID-19 Tracker</title>
        <meta
          name="description"
          content="A responsive COVID-19 statistics tracker built with React and Next.js"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="page">
        <div className="container">
          <Header />
          <StatCards data={data} />
          <CountryPicker handleCountryChange={handleCountryChange} />
          <Chart data={data} country={country} />
          <footer className="footer">
            Data sourced from{" "}
            <a href="https://disease.sh" target="_blank" rel="noopener noreferrer">
              disease.sh
            </a>
          </footer>
        </div>
      </div>
    </>
  );
}