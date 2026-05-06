import styles from "./Footer.module.css";
import cooljob from "../../assets/svg/Cooljobbb.svg"
import instagram from "../../assets/svg/in.svg"
import google from "../../assets/svg/google.svg"
import twitter from "../../assets/svg/twitter.svg"
import facebook from "../../assets/svg/feFacebookGray.svg"

const Footer = () => {
  return (
    <div className={styles.footer}>
    <div className="container">
      <div className={styles.footGl}>
        <h1>Популярные города</h1>
        <div className={styles.nameSyti}> 
        <a href="#">Осака</a>
        <a href="#">Коясан</a>
        <a href="#">Токио</a>
        <a href="#">Хаконэ </a>
        <a href="#">Наэба</a>
        <a href="#">Томаму</a>
        <a href="#">Йокогама</a>
        <a href="#">Нагоя</a>
        <a href="#">Саппоро</a>
        <a href="#">Кобе</a>  </div>
        </div> 
        

        <hr className={styles.line} />


      <div className={styles.logoFotter}>
        <div className={styles.cooljob}><img src={cooljob} alt="cooljob" /></div>
        <div className={styles.logoSos}>
          <img src={instagram} alt="instagram" />
          <img src={google} alt="google" />
          <img src={twitter} alt="twitter" />
          <img src={facebook} alt="facebook" />
        </div>
      </div>

    </div>
    

  </div>
  )
  
  
  
};

export default Footer;
