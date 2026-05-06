import JobCategori from"./JobCategori/JobCategori.jsx";
import JobLinks from "./JobLinks/JobLinks.jsx";
import JobVakansi from "./JobVakansi/JobVakansi.jsx";
import styles from "./Main.module.css";

import SearchForm from "./SearchForm/SearchForm.jsx";

const Main = () => {
  return (
    <>
    <div className={styles.main}>
      <div className="container">

        <div className={styles.searchBlcok}>
          <h1 className={styles.title}>
            Один клик <br /> и работа в кармане
          </h1>
          <SearchForm />
        </div>


         
         
      </div>
     
    </div>

    <div className={styles.jobOg}>
      <div className="container">

        <JobLinks />
      </div>

    </div>

    <div className={styles.jobCat}>
      <div className="container"> 
      <div className={styles.jobCatContent}>
        <div className={styles.cardsInfo}>
          <JobCategori />  
        </div>
      </div>

      <JobVakansi />
        
      </div>
    </div>
    </>
    
  );
};

export default Main;
