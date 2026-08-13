import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

import styles from "./App.module.css";

import { useState } from "react";

function App() {
  const [citySearch, setCitySearch] = useState("");
  return (
    <div className={`${styles.container} ${styles.clearNight}`}>
      <SearchBar setCitySearch={setCitySearch} citySearch={citySearch} />
      <WeatherCard />
    </div>
  );
}

export default App;
