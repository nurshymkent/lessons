import styles from "./JobCategori.module.css"

import finans from "../../../assets/svg/finans.svg"
import cargoTransport from "../../../assets/svg/cargo transportation.svg"
import dising from "../../../assets/svg/design.svg"
import rest from "../../../assets/svg/rest.svg"
import medisina from "../../../assets/svg/medisina.svg"
import multimedia from "../../../assets/svg/multimedia.svg"
import service from "../../../assets/svg/service.svg"
import meneg from "../../../assets/svg/management.svg"
import prod from "../../../assets/svg/prodaji.svg"
import next from "../../../assets/svg/next categori.svg"




const JobCatigori = () => {

const cardIndo = [
    { text: "Финансы", url: finans },
    { text: "Грузоперевозки", url: cargoTransport },
    { text: "Дизайн", url: dising },
    { text: "Ресторанный бизнес", url: rest },
    { text: "Медицина", url: medisina },
    { text: "Мультимедиа", url: multimedia },
    { text: "Служба поддержки", url: service },
    { text: "Менеджмент", url: meneg},
    { text: "Продажи", url: prod },
  ];

  return (
    <div className={styles.JobCatigori}>
    <div className={styles.categoriTitle}>
      <h1>Работа по категориям</h1>
    </div>
    <div className={styles.allCard}>
      {cardIndo.map((card, index) => (
       <div className={styles.card} key={card.index} >
        <img className={styles.cardImg} src={card.url} />
        <p className={styles.cardText}>{card.text}</p>
       </div> 
      ))}

      <div className={styles.arrowCard}>
        <img className={styles.arrow} src={next} alt="arrow" />
        <p className={styles.textArrow}>Больше категорий</p>
      </div>     

    </div>

    </div>
  );
    
    
  
}

export default JobCatigori;
