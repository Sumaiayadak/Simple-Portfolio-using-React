import './Skills.css';

function Skills() {
  return (
    <section id="skills">
      <h3 className="skills-header">Skills</h3>

      <div className="skills-cards-container">

        <div className="skills-card">
          <div className="skills-card-body">
            <h5 className="skills-card-title">Technical Skills</h5>
            <ul className="skills-card-list">
              <li>Front-end development</li>
              <li>Back-end development</li>
              <li>Networking and security</li>
            </ul>
          </div>
          <div className="skills-card-footer">
            <a href="#" className="skills-card-link">View</a>
          </div>
        </div>

        <div className="skills-card">
          <div className="skills-card-body">
            <h5 className="skills-card-title">Soft Skills</h5>
            <ul className="skills-card-list">
              <li>Problem Solving and Critical Thinking</li>
              <li>Effective Communication</li>
              <li>Teamwork</li>
            </ul>
          </div>
          <div className="skills-card-footer">
            <a href="#" className="skills-card-link">View</a>
          </div>
        </div>

        <div className="skills-card">
          <div className="skills-card-body">
            <h5 className="skills-card-title">Volunteering</h5>
            <ul className="skills-card-list">
              <li>Social Media Management</li>
              <li>Content Creation & Graphic Design</li>
              <li>Adobe Photoshop</li>
            </ul>
          </div>
          <div className="skills-card-footer">
            <a href="#" className="skills-card-link">View</a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
