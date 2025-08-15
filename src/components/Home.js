import Navbar from "./Navbar";
import './Home.css';

function Home(){
    return(
        <>
        
         <Navbar/>
        <section id="home" >
      <div className="home-content">
        <img src="/images/me.jpg" alt="Sumaia Yadak"/>
        <h2>Sumaia Yadak</h2>
        <div className="home-text-container">
        <p>Welcome to my portfolio!</p>
        <div className="social-icons">
        <a href="https://www.linkedin.com/in/sumaia-yadak-52614424a" target="_blank" rel="noreferrer"> 
        <i className="fab fa-linkedin"></i> LinkedIn
      </a>
      <a href="https://github.com/Sumaiayadak" target="_blank" rel="noreferrer">
        <i className="fab fa-github"></i> GitHub
      </a>
      <a href="mailto:sumaiayadak0@gmail.com">
        <i className="fa-solid fa-envelope"></i> Email
      </a>
    </div>

    <a href="./sumaia yadak cv 22-2333.pdf" download className="cv-btn">
      <i className="fa-solid fa-download"></i> Download CV
    </a>
        </div>
      </div>
      
    </section>
   
        </>

    );
}
export default Home;