export const weatherCode = (weather) => {
  if (weather.weather_code === 0) {
    if (weather.is_day === 1) return "ClearDay";
    if (weather.is_day === 0) return "ClearNight";
  } else {
    if (
      weather.weather_code === 1 ||
      weather.weather_code === 2 ||
      weather.weather_code === 3
    )
      return "Cloudy";
    else if (weather.weather_code === 45 || weather.weather_code === 48)
      return "Foggy";
    else if (
      weather.weather_code === 51 ||
      weather.weather_code === 53 ||
      weather.weather_code === 55 ||
      weather.weather_code === 61 ||
      weather.weather_code === 63 ||
      weather.weather_code === 65 ||
      weather.weather_code === 80 ||
      weather.weather_code === 81 ||
      weather.weather_code === 82
    )
      return "Rainy";
    else if (
      weather.weather_code === 71 ||
      weather.weather_code === 73 ||
      weather.weather_code === 75 ||
      weather.weather_code === 77 ||
      weather.weather_code === 85 ||
      weather.weather_code === 86
    )
      return "Snowy";
    else if (
      weather.weather_code === 95 ||
      weather.weather_code === 96 ||
      weather.weather_code === 99
    )
      return "Stormy";
    else if (
      weather.weather_code === 56 ||
      weather.weather_code === 57 ||
      weather.weather_code === 66 ||
      weather.weather_code === 67
    )
      return "Freezing";
  }
};
