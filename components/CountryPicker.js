import React, { useState, useEffect } from "react";
import { fetchCountries } from "../lib/api";

function CountryPicker({ handleCountryChange }) {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const getCountries = async () => {
      const fetchedCountries = await fetchCountries();
      setCountries(fetchedCountries);
    };

    getCountries();
  }, []);

  const onChange = (e) => {
    const country = e.target.value;
    handleCountryChange(country);
  };

  return (
    <div className="picker-wrap">
      <label htmlFor="country-select" className="picker-label">
        Region
      </label>
      <select
        id="country-select"
        className="picker-select"
        defaultValue=""
        onChange={onChange}
      >
        <option value="">Global</option>
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CountryPicker;
