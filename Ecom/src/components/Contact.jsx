import api from "../lib/api";

function Contact() {
  return (
    <>
      <section id="contact-header">
        <h2>#let's_talk</h2>
        <p>LEAVE A MESSAGE, We love to hear from you!</p>
      </section>

      <section id="contact-details" className="section-p1">
        <div className="details">
          <span>GET IN TOUCH</span>
          <h2>Visit us or contact us today</h2>
          <h3>Head Office</h3>
          <div>
            <li>
              <i className="fal fa-map"></i>
              <p>Bannari Amman Institute of Technology, Sathyamangalam, Erode, Tamil Nadu</p>
            </li>
            <li>
              <i className="far fa-envelope"></i>
              <p>contact@example.com</p>
            </li>
            <li>
              <i className="fas fa-phone-alt"></i>
              <p>+01 222 365 / (+91) 01 2345 6789</p>
            </li>
            <li>
              <i className="far fa-clock"></i>
              <p>Monday to Saturday: 9.00am to 16.pm</p>
            </li>
          </div>
        </div>
        <div className="map">
          <img src="/images/about/banner.png" alt="Our Location Map" style={{ width: "100%", height: 400, objectFit: "cover", borderRadius: 10 }} />
        </div>
      </section>

      <section id="support-options" className="section-p1">
        <h2>How can we help you?</h2>
        <div className="support-container">
          <div className="support-box">
            <i className="fas fa-headset"></i>
            <h4>24/7 Customer Support</h4>
            <p>Our support team is available round the clock to assist you with any queries or issues.</p>
            <a href="#" className="support-btn">Chat Now</a>
          </div>
          <div className="support-box">
            <i className="fas fa-truck"></i>
            <h4>Order & Shipping</h4>
            <p>Track your orders, get shipping updates, or resolve delivery-related concerns quickly.</p>
            <a href="#" className="support-btn">Track Order</a>
          </div>
          <div className="support-box">
            <i className="fas fa-undo"></i>
            <h4>Returns & Refunds</h4>
            <p>Easy returns within 30 days. Get help with return process and refund status.</p>
            <a href="#" className="support-btn">Return Item</a>
          </div>
          <div className="support-box">
            <i className="fas fa-tools"></i>
            <h4>Technical Support</h4>
            <p>Having trouble with our website or app? Our tech team is here to help you.</p>
            <a href="#" className="support-btn">Get Help</a>
          </div>
        </div>
      </section>

      <section id="form-details">
        <form onSubmit={async (e)=>{e.preventDefault(); const f = new FormData(e.currentTarget); const payload = { name: f.get('name'), email: f.get('email'), message: f.get('message') }; await api.post('/contact', payload); try { await fetch(`mailto:subhikshathsk@gmail.com?subject=Contact%20from%20${encodeURIComponent(payload.name)}&body=${encodeURIComponent(payload.message + '\n\nFrom: ' + payload.email)}`); } catch(_){} e.currentTarget.reset(); alert('Message sent'); }}>
          <span>LEAVE A MESSAGE</span>
          <h2>We love to hear from you</h2>
          <input name="name" type="text" placeholder="Your Name" required />
          <input name="email" type="email" placeholder="E-mail" required />
          <input type="text" placeholder="Subject" />
          <textarea name="message" cols="30" rows="10" placeholder="Your Message" required></textarea>
          <button className="normal">Submit</button>
        </form>
      </section>

      <section id="faq" className="section-p1">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-container">
          {["How do I track my order?","What is your return policy?","How long does shipping take?","Do you ship internationally?"].map((q, i) => (
            <div className="faq-item" key={i}>
              <div className="faq-question">
                <h4>{q}</h4>
                <i className="fas fa-plus"></i>
              </div>
              <div className="faq-answer">
                <p>
                  {i===0 && "You can track your order by logging into your account and going to \"My Orders\" section. You'll also receive tracking information via email once your order ships."}
                  {i===1 && "We offer a 30-day return policy for most items. Items must be in original condition with tags attached. Some exclusions apply for personalized or perishable items."}
                  {i===2 && "Standard shipping takes 5-7 business days. Express shipping (2-3 days) and overnight shipping options are also available at checkout."}
                  {i===3 && "Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Contact;
