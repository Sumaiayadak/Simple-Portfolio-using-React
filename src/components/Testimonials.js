
import './Testimonials.css';

function Testimonials() {
  return (
    <div id="testimonials" className="testimonials-carousel carousel slide" data-bs-ride="carousel">
      
      <h3 className="testimonials-title">What Our Clients Say</h3>

      <div className="carousel-inner">
        <div className="carousel-item active">
          <div className="testimonial-content">
            <img src="/images/1742340.png" alt="Sarah" className="testimonial-img" />
            <p>"Great service! The website was delivered on time and exceeded our expectations."</p>
            <span>- Sarah, Web Designer</span>
          </div>
        </div>

        <div className="carousel-item">
          <div className="testimonial-content">
            <img src="/images/1742340.png" alt="Ahmed" className="testimonial-img" />
            <p>"Professional and reliable backend development. Highly recommend!"</p>
            <span>- Ahmed, Startup Founder</span>
          </div>
        </div>

        <div className="carousel-item">
          <div className="testimonial-content">
            <img src="/images/1742340.png" alt="Lina" className="testimonial-img" />
            <p>"Creative and visually stunning designs. Our marketing materials really stand out now."</p>
            <span>- Lina, Marketing Manager</span>
          </div>
        </div>
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#testimonialsCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#testimonialsCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}

export default Testimonials;
