import styles from "./SearchBar.module.css";

function SearchBar({
  setCitySearch,
  citySearch,
  citySearchList,
  setCitySearchList,
  setSearchWeather,
  setLoadingHeader,
  setLoadingWeather,
  loadingHeader,
  setSelectedCity,
  selectedCity,
}) {
  const searchHandler = (e) => {
    setLoadingHeader(true);
    clearSerch();
    if (e.target.value.trim()) {
      setCitySearch(e.target.value);
    } else {
      setLoadingHeader(false);
    }
  };
  const setCityHandler = (latitude, longitude, name) => {
    setLoadingWeather(true);
    setSearchWeather([latitude, longitude]);
    setSelectedCity(name);
    clearSerch();
  };

  const clearSerch = () => {
    setCitySearch("");
    setCitySearchList([]);
  };
  return (
    <>
      <div className={styles.search_bar}>
        <p className={styles.suggest_text}>
          {citySearchList.length ? citySearchList[0].name : null}
        </p>
        <input
          onChange={(e) => searchHandler(e)}
          className={styles.search_input}
          type="text"
          placeholder={selectedCity}
          value={citySearch}
        />
        {citySearch && (
          <button onClick={() => clearSerch()} className={styles.close_button}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26">
              <path d="M21.125 0L4.875 0C2.183594 0 0 2.183594 0 4.875L0 21.125C0 23.816406 2.183594 26 4.875 26L21.125 26C23.816406 26 26 23.816406 26 21.125L26 4.875C26 2.183594 23.816406 0 21.125 0 Z M 18.78125 17.394531L17.390625 18.78125C17.136719 19.035156 16.722656 19.035156 16.46875 18.78125L13 15.3125L9.53125 18.78125C9.277344 19.035156 8.863281 19.035156 8.609375 18.777344L7.21875 17.394531C6.96875 17.136719 6.96875 16.726563 7.21875 16.46875L10.6875 13L7.222656 9.535156C6.96875 9.277344 6.96875 8.863281 7.222656 8.609375L8.609375 7.222656C8.863281 6.964844 9.28125 6.964844 9.535156 7.222656L13 10.6875L16.46875 7.222656C16.722656 6.964844 17.140625 6.964844 17.390625 7.222656L18.78125 8.605469C19.035156 8.863281 19.035156 9.277344 18.78125 9.535156L15.3125 13L18.78125 16.46875C19.03125 16.726563 19.03125 17.136719 18.78125 17.394531Z" />
            </svg>
          </button>
        )}
        {!!citySearchList.length && (
          <div className={styles.suggest_box}>
            {citySearchList.map((item) => {
              return (
                <button
                  onClick={() =>
                    setCityHandler(item.latitude, item.longitude, item.name)
                  }
                  key={item.id}
                  className={styles.suggest_item}
                >
                  {item.name} | {item.admin1} | {item.country}
                </button>
              );
            })}
          </div>
        )}
        {loadingHeader && (
          <div className={styles.suggest_box}>
            <svg
              className={styles.loading}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
            >
              <path d="M15 3L15 8L17 8L17 3 Z M 7.5 6.09375L6.09375 7.5L9.625 11.0625L11.0625 9.625 Z M 24.5 6.09375L20.9375 9.625L22.375 11.0625L25.90625 7.5 Z M 16 9C12.144531 9 9 12.144531 9 16C9 19.855469 12.144531 23 16 23C19.855469 23 23 19.855469 23 16C23 12.144531 19.855469 9 16 9 Z M 16 11C18.773438 11 21 13.226563 21 16C21 18.773438 18.773438 21 16 21C13.226563 21 11 18.773438 11 16C11 13.226563 13.226563 11 16 11 Z M 3 15L3 17L8 17L8 15 Z M 24 15L24 17L29 17L29 15 Z M 9.625 20.9375L6.09375 24.5L7.5 25.90625L11.0625 22.375 Z M 22.375 20.9375L20.9375 22.375L24.5 25.90625L25.90625 24.5 Z M 15 24L15 29L17 29L17 24Z" />
            </svg>
          </div>
        )}
      </div>
    </>
  );
}

export default SearchBar;
