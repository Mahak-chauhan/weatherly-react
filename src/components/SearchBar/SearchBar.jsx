import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ setWeather, searchRef })  {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    setError("");
    if (city.trim() === "") {
  setError("Please enter a city name.");
  return;
}

    setLoading(true);

    try {
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

      const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;

      const response = await fetch(url);

      const data = await response.json();

      if (response.ok) {
        setWeather(data);
        setCity("");
      } else {
        setError(data.error.message);
      }
    } catch (error) {
      setError("Unable to fetch weather data. Please check your internet connection.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
  className="search-section"
  ref={searchRef}
>
      <h2 className="search-title">Search Any City</h2>

      <div className="search">
       <input
  type="text"
  placeholder="Search city..."
  value={city}
  onChange={(e) => setCity(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }}
/>

        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </div>
{error && <p className="error-message">❌ {error}</p>}
      <p>{city}</p>
    </section>
  );
}

export default SearchBar;