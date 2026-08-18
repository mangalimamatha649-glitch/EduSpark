import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">

        <div className="footer-about">
          <h2>EduSpark</h2>

          <p>
            Empowering learners with practical technology education through
            live classes, hands-on projects, and career guidance.
          </p>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>
            📞 +91 6281426603
          </p>

          <p>
            📧 mangalimamatha649@gmail.com
          </p>

          <p>
            📍 Atmakur, Nandyal District,
            <br />
            Andhra Pradesh, India
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#enroll">Enroll</a>
          <a href="#faq">FAQ</a>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} EduSpark. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
