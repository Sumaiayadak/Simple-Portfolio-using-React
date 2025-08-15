import './Contact.css';

function Contact() {
  return (
    <section id="contact">
      <form className="contact-form">
        <h3>Contact</h3>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Phone" />
        <textarea placeholder="Message"></textarea>
        <button type="submit">Send</button>
      </form>
      
   


     
    </section>
  );
}

export default Contact;

