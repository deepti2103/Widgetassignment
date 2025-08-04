
import React, { useEffect, useState } from 'react';

const WeatherWidget = ({ onRemove }) => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(false);

 
  const LAT = 51.049999;
  const LON = -114.066666;

  useEffect(() => {
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.current_weather) {
          setWeather(data.current_weather);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true));
  }, []);

  return (
    <div className="widget">
      <h3>Weather (Calgary)</h3>
      {error ? (
        <p>Error loading weather.</p>
      ) : weather ? (
        <>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind Speed: {weather.windspeed} km/h</p>
          <p>Weather Code: {weather.weathercode}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
      <button onClick={onRemove}>Remove</button>
    </div>
  );
};

export default WeatherWidget;
