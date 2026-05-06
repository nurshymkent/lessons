import styles from "./Header.module.css";

import logo from "../../assets/svg/logo.svg";

const Header = () => {
  return (
    <div className={styles.header}>
      <div className="container">
        <nav className={styles.navigation}>
          <div className={styles.leftBar}>
            <div className={styles.logo}>
              <img src={logo} alt="" />
            </div>
            <div className={styles.search}>
              <a href="*">Поиск работы</a>
              <a href="*">Поиск стартапов</a>
            </div>
          </div>

          <div className={styles.auth}>
            <a href="*">Регистрация</a>
            <a href="*">
              <button className={styles.btnHeader}>Вход</button>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Header;
