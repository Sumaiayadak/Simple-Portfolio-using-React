import React from "react";
import './Educatio.css';
function Education() {
    return (
      <>
      <section id="education" >
        <div className="card-container">
            <h3>Education</h3>
          <div className="card" style={{ width: "18rem" }}>
            <img src="/images/user (1).png" className="card-img-top" alt="..." />
            <div className="card-body">
              <p className="cardtext">
                Bachelor of Computer Engineering at Al-Balqa Applied University, October 2020 – February 2025
              </p>
            </div>
          </div>
  
          <div className="card" style={{ width: "18rem" }}>
            <img src="/images/CCNA-Certification-Logo.jpg" className="card-img-top" alt="..." />
            <div className="card-body">
              <p className="cardtext">
                CCNA Training Course | 2025
                University of Jordan – Consultation and Training Center | Duration: 120 Hours, 4 months | Location: Jordan
              </p>
            </div>
          </div>
        </div>
        </section>
      </>
    );
  }
  
  export default Education;
  
  