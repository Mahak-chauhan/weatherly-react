import Navbar from "./components/Navbar/Navbar";
import SearchBar from "./components/SearchBar/SearchBar";
import Hero from "./components/Hero/Hero";
import WeatherCard from "./components/WeatherCard/WeatherCard";
import { useState, useRef } from "react";
function App() {
  const [weather, setWeather] = useState(null);
  const searchRef = useRef(null);
  function scrollToSearch() {
  searchRef.current.scrollIntoView({
    behavior: "smooth",
  });
}
  return (
    <>
      <Navbar />
      <Hero scrollToSearch={scrollToSearch} />
      <SearchBar
  setWeather={setWeather}
  searchRef={searchRef}
/>
       <WeatherCard weather={weather} />
    </>
  );
}


export default App
