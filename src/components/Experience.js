import React from 'react';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="experience-section" >
      
      <h3 className="experience-title"> Experience</h3>
      <div className="experience-cards-container">
        <div className="experience-card">
          <div className="experience-card-body">
            <h4>Internship</h4>
            <h5>Jordan Youth Innovation Forum | 2025</h5>
            <h6>Full Stack & Data Analytics Trainee</h6>
            <p className="experience-card-text">
              Funded by the Ministry of Digital Economy and Entrepreneurship – Jordan. Duration: 3 Months | Location: Jordan | Position: Full Stack Trainee
            </p>
          </div>
        </div>

        <div className="experience-card">
          <div className="experience-card-body">
            <h4>CCNA Training Course | 2025</h4>
            <h5>University of Jordan – Consultation and Training Center</h5>
            <h6>Network Trainee</h6>
            <p className="experience-card-text">
              Completed an extensive CCNA (Cisco Certified Network Associate) training program. Covered network fundamentals, IP addressing, routing & switching, VLANs, NAT, ACLs, and network security. Hands-on labs with real Cisco devices enhanced practical networking skills.
            </p>
          </div>
        </div>

        <div className="experience-card">
          <div className="experience-card-body">
            <h4>Work Experience</h4>
            <h5>IEEE BAU Computer Society | Oct 2022 - Sep 2024</h5>
            <h6>Social Media Manager</h6>
            <p className="experience-card-text">
              Managed the Computer Society's social media accounts. Created content and graphics using Adobe Photoshop. Organized a 10-hour training course on Illustrator & Photoshop for colleagues.
            </p>
          </div>
        </div>
      </div>
      
    </section>
  );
}

export default Experience;
