import './Services.css';

function Services() {
  return (
    <section id="services" className="services-container-wrapper">
      <h3 className="services-title">Services</h3>

      <div className="services-container">
        <div className="services-item">
          <div className="services-img-container">
            <img src="/images/front.jpg" className="services-img" alt="Front-end" />
          </div>
          <div className="services-caption">
            <h5>Front-end development</h5>
            <p>My frontend skills with HTML, CSS, JS, and React allow me to build interactive, responsive, and visually appealing web interfaces.</p>
          </div>
        </div>

        <div className="services-item">
          <div className="services-img-container">
            <img src="/images/5432506.png" className="services-img" alt="Back-end" />
          </div>
          <div className="services-caption">
            <h5>Back-end development</h5>
            <p>My backend services using PHP, Laravel, and SQL allow me to build robust server-side applications and manage data efficiently.</p>
          </div>
        </div>

        <div className="services-item">
          <div className="services-img-container">
            <img src="/images/services--v2.png" className="services-img" alt="Other Service" />
          </div>
          <div className="services-caption">
            <h5>Other Services</h5>
            <p>Networking (Secure and efficient network setup).</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
