import styles from "./JobLinks.module.css"
import disney from "..//..//..//assets/svg/disney.png"
import facebook from "..//..//..//assets/svg/facebook.svg"
import microsoft from "..//..//..//assets/svg/microsoft.svg"
import sony from "..//..//..//assets/svg/sony.svg"
import cocaCola from "..//..//..//assets/svg/cocacola.svg"

const JobLinks = () => {
  return (
    <div className={styles.jobLinks}>
      <p>Помогаем найти работу</p>
      {<div className={styles.logocom}>
        <a href="https://www.disneyinternational.com/" >  <img src={disney} alt="disney" /></a>
        <a href="https://www.facebook.com/?locale=ru_RU"> <img src={facebook} alt="facebook" /> 
        </a>
        <a href="https://www.microsoft.com/ru-kz"> <img src={microsoft} alt="microsoft" /></a>
        <a href="https://www.sony.com/en/"> <img src={sony} alt="sony" /></a>
        <a href="https://www.coca-cola.com/kz/ru"> <img src={cocaCola} alt="cocaCola" /></a>

      </div>}

    </div>
  )
}

export default JobLinks;