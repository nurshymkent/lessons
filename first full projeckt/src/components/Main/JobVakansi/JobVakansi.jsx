import styles from "./JobVakansi.module.css"

import sony from "../../../assets/svg/sony.svg";
import facebook from "../../../assets/svg/facebookColor.svg";
import cocaCola from "../../../assets/svg/ColaColor.svg"
import icon from "../../../assets/svg/locationIconccc.svg"

const JobVakansi = () => {

  const jobVacObj = [
    {
      id: 1,
      color: "blue",
      category: "Финансы",
      position: "Менеджер по управлению финансами в крупной компании",
      locationIcon: icon,
      location: "Ocaka, Япония",
      logo: sony,
      company: "Sony, 3 дня назад",
    },
    {
      id: 2,
      color: "pink",
      category: "Продажи",
      position: "Специалист по продажам",
      locationIcon: icon,
      location: "Коясан, Япония",
      logo: facebook,
      company: "Facebook, 7 дней назад",
    },
    {
      id: 3,
      color: "green",
      category: "Служба поддержки",
      position: "Оператор колл центра",
      locationIcon: icon,
      location: "Томаму, Япония",
      logo: cocaCola,
      company: "CocaCola, 1 день назад",
    },
    {
      id: 4,
      color: "orange",
      category: "Мультимедиа",
      position: "Системный администратор",
      locationIcon: icon,
      location: "Токио, Япония",
      logo: sony,
      company: "Sony, 3 дня назад",
    },
    {
      id: 5,
      color: "red",
      category: "Дизайн",
      position: "Дизайнер интерьера в профессиональную студию в центре города",
      locationIcon: icon,
      location: "Йокогама, Япония",
      logo: facebook,
      company: "Facebook, 7 дней назад",
    },
    {
      id: 6,
      color: "black",
      category: "Грузоперевозки",
      position: "Водитель на дальние дистанции",
      locationIcon: icon,
      location: "Кобе. Япония",
      logo: cocaCola,
      company: "CocaCola, 1 день назад",
    },
  ];
  return (
    <div className={styles.jobVakansi}>
      <div className={styles.titleBlock}>
        <h1>Новые вакансии</h1>
        <p>Найди работу своей мечты прямо сейчас</p>
      </div>
      <div className={styles.jobCards}>        
          {jobVacObj.map((card ) => (
            <div key={card.id} className={styles.jobCard}>

              <div className={styles.jobArea}>
                <div className={`${styles.colorDot} ${styles[card.color]}`} key={card.id}>
             </div>
             <div className={styles.cardText}>{card.category}</div>
              </div>

              <div className={styles.jobPosition}>{card.position}</div>
           <div className={styles.jobLocation}>
            <img src={card.locationIcon} alt="location" />
            <div className={styles.cardText}>{card.location}</div>
              </div>
              
                

              <div className={styles.logoJob}> 
                <img src={card.logo} alt="logo" />
                <div className={styles.cardText}>{card.company}</div>

              </div>

           </div>   
            
               
          ))}
          
        
      </div>


          <div className={styles.buttonWrapper}>
         <button className={styles.moreButton}>
                 Все вакансии
          </button>
      </div>
      
    </div>
  )
}

export default JobVakansi;