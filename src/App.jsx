import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

import styles from "./App.module.css";

import { useEffect, useState } from "react";

function App() {
  const [citySearch, setCitySearch] = useState("");
  const [citySearchList, setCitySearchList] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    const fetchCity = async () => {
      try {
        const res =
          citySearch &&
          (await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${citySearch}&count=4&language=en&format=json`,
            { signal: controller.signal },
          ));
        const json = citySearch && (await res.json());
        const filterCity = json.results && json.results.filter((city => city.name.startsWith(citySearch)))
        console.log(filterCity)
        if (filterCity)
        setCitySearchList(filterCity);

      } catch (error) {
        if (error.name !== "AbortError") console.log(error);
      }
    };
    fetchCity();
    return () => {
      controller.abort();
    };
  }, [citySearch]);
  return (
    <div className={`${styles.container} ${styles.clearNight}`}>
      <SearchBar
        setCitySearch={setCitySearch}
        citySearch={citySearch}
        citySearchList={citySearchList}
        setCitySearchList={setCitySearchList}
      />
      <WeatherCard />
    </div>
  );
}

export default App;
