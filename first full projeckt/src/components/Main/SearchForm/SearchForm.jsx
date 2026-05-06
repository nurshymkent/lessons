import styles from "./SearchForm.module.css";

import searchIcon from "../../../assets/svg/searchIcon.svg";
import locationIcon from "../../../assets/svg/locationIcon.svg";

const SearchForm = () => {
  return (
    <form className={styles.form}>
      <div className={styles.inputGroup}>
        <div className={styles.imgInp}>
          <img
            className={styles.searchFormIcons}
            src={searchIcon}
            alt="searchIcon"
          />
          <input
            placeholder="Должность или компания"
            type="text"
            className={styles.input}
          />
        </div>

        <div className={styles.devider}></div>

        <div style={{ marginLeft: "100px" }} className={styles.imgInp}>
          <img
            className={styles.searchFormIcons}
            src={locationIcon}
            alt="locationIcon"
          />
          <input
            placeholder="Город, Страна"
            type="text"
            className={styles.input}
          />
        </div>
      </div>
      <button className={styles.btnForm} type="submit">
        Поиск
      </button>
    </form>
  );
};

export default SearchForm;
