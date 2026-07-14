import "./WeatherCard.css";

function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg rounded-4 p-4 weather-card">
        <div className="card-body text-center">
          <img
            src={`https:${weather.current.condition.icon}`}
            alt={weather.current.condition.text}
            className="weather-icon"
          />

          <h2 className="city-name">
            {weather.location.name}
          </h2>

          <p className="country">
            📍 {weather.location.country}
          </p>

          <h1 className="temperature">
            {weather.current.temp_c}°C
          </h1>

          <h4 className="condition">
            {weather.current.condition.text}
          </h4>

          <hr />

          <div className="row text-center">
            <div className="col">
              <h6>💧 Humidity</h6>
              <h5>{weather.current.humidity}%</h5>
            </div>

            <div className="col">
              <h6>🌬 Wind</h6>
              <h5>{weather.current.wind_kph} km/h</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;