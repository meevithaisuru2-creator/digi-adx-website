import "./App.css";

const services = [
  {
    icon: "✎",
    title: "Social Media Strategy",
    text: "Custom strategies to reach your target audience effectively.",
  },
  {
    icon: "▣",
    title: "Content Creation",
    text: "High-quality content that engages and builds your brand.",
  },
  {
    icon: "⌁",
    title: "Ad Campaign Management",
    text: "Targeted ad campaigns that bring more leads and conversions.",
  },
  {
    icon: "↗",
    title: "Page Management",
    text: "Daily page management to keep your brand active and growing.",
  },
  {
    icon: "▶",
    title: "Reel & Video Editing",
    text: "Creative reels and videos that grab attention.",
  },
  {
    icon: "◔",
    title: "Analytics & Reporting",
    text: "Detailed reports to track performance and improve results.",
  },
];

const packages = [
  {
    name: "BASIC",
    price: "Rs.5,000/-",
    features: [
      "4 Social Media Posts",
      "2 Ad Campaigns Setup",
      "Page Management",
      "Monthly Analytics Report",
      "Hashtag & Caption",
    ],
  },
  {
    name: "STANDARD",
    price: "Rs.10,000/-",
    popular: true,
    features: [
      "7 Social Media Posts",
      "1 Social Media Reel",
      "3 Ad Campaigns Setup",
      "Page Management",
      "Monthly Analytics Report",
      "Hashtag & Caption",
    ],
  },
  {
    name: "PREMIUM",
    price: "Rs.15,000/-",
    features: [
      "10 Social Media Posts",
      "1 Video Ad (with Voice)",
      "4 Ad Campaigns Setup",
      "Page Management",
      "Monthly Analytics Report",
      "Hashtag & Caption",
    ],
  },
];

const testimonials = [
  {
    text: "DigiAdX helped us grow our brand visibility and increase sales significantly.",
    name: "Sandun Perera",
    role: "CEO, Tech Solutions",
  },
  {
    text: "Professional team, creative content, and real results. Highly recommended!",
    name: "Nadeesha Fernando",
    role: "Marketing Manager, Trendy Fashion",
  },
  {
    text: "Our social media engagement improved dramatically after working with DigiAdX.",
    name: "Kasun De Silva",
    role: "Director, BuildPro",
  },
];

function App() {
  return (
    <div className="website">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            <span>Digi</span>AdX
            <small>Your Digital Partner</small>
          </a>

          <nav>
            <a href="#home" className="active">HOME</a>
            <a href="#about">ABOUT US</a>
            <a href="#services">SERVICES</a>
            <a href="#packages">PACKAGES</a>
            <a href="#portfolio">PORTFOLIO</a>
            <a href="#blog">BLOG</a>
            <a href="#contact">CONTACT US</a>
          </nav>

          <a href="#contact" className="nav-button">
            GET STARTED
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <p className="eyebrow">YOUR DIGITAL PARTNER</p>

            <h1>
              Grow Your Brand with
              <span> Smart Social Media</span>
              Marketing
            </h1>

            <p className="hero-text">
              We help businesses build a strong digital presence,
              engage the right audience, and achieve real results
              through social media.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="primary-btn">
                GET STARTED <b>›</b>
              </a>

              <a href="#about" className="secondary-btn">
                LEARN MORE <b>›</b>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle"></div>

            <div className="social social-facebook">f</div>
            <div className="social social-instagram">◎</div>
            <div className="social social-whatsapp">◔</div>

            <div className="phone">
              <div className="phone-top">
                <strong>DigiAdX</strong>
                <span>⌕</span>
              </div>

              <div className="phone-profile">
                <div className="mini-logo">DigiAdX</div>
                <strong>Digital Marketing</strong>
              </div>

              <div className="phone-stats">
                <div><b>150</b><small>Posts</small></div>
                <div><b>2,500</b><small>Followers</small></div>
                <div><b>500</b><small>Following</small></div>
              </div>

              <div className="follow-btn">Follow</div>

              <div className="phone-grid">
                <div>STRATEGY</div>
                <div>CONTENT</div>
                <div>GROWTH</div>
                <div>ADS</div>
                <div>REELS</div>
                <div>BRANDING</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <p>OUR SERVICES</p>
          <h2>What We Do</h2>
          <span>We offer end-to-end social media solutions<br />to grow your business.</span>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat">
          <strong>☺</strong>
          <div><b>120+</b><span>Happy Clients</span></div>
        </div>

        <div className="stat">
          <strong>↗</strong>
          <div><b>250+</b><span>Projects Completed</span></div>
        </div>

        <div className="stat">
          <strong>♧</strong>
          <div><b>50K+</b><span>Social Media Followers<br />Generated</span></div>
        </div>

        <div className="stat">
          <strong>✪</strong>
          <div><b>2+</b><span>Years of Experience</span></div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="about-content">
          <p className="section-label">ABOUT DIGIADX</p>
          <h2>Your Brand. Our Digital Expertise.</h2>
          <p>
            We are a results-driven social media marketing agency
            helping businesses build their online presence and
            achieve their goals through creative digital strategies.
          </p>
          <p>
            From content creation and social media management to
            targeted advertising and performance reporting, we
            provide complete digital solutions designed around your
            business.
          </p>

          <a href="#contact" className="primary-btn">
            WORK WITH US <b>›</b>
          </a>
        </div>

        <div className="about-card">
          <div className="about-card-shape"></div>
          <div className="about-number">02+</div>
          <p>Years of<br />Digital Experience</p>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section packages-section" id="packages">
        <div className="section-heading">
          <p>OUR PACKAGES</p>
          <h2>Choose Your Package</h2>
          <span>Flexible packages to fit your business needs.</span>
        </div>

        <div className="packages-grid">
          {packages.map((pkg) => (
            <div
              className={`package-card ${pkg.popular ? "popular" : ""}`}
              key={pkg.name}
            >
              {pkg.popular && <div className="popular-tag">POPULAR</div>}

              <h3>{pkg.name}</h3>
              <div className="price">{pkg.price}</div>
              <small>Per Month</small>

              <ul>
                {pkg.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <a href="#contact" className="package-btn">
                GET STARTED
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio-section" id="portfolio">
        <div className="section-heading light-heading">
          <p>OUR WORK</p>
          <h2>Creative Work That Gets Results</h2>
          <span>Building brands through powerful digital content.</span>
        </div>

        <div className="portfolio-grid">
          <div>Social Media Campaign</div>
          <div>Brand Awareness</div>
          <div>Creative Advertising</div>
          <div>Content Marketing</div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="section-heading">
          <p>WHAT OUR CLIENTS SAY</p>
          <h2>Trusted by Businesses</h2>
          <span>Here's what our clients have to say about us.</span>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <div className="testimonial" key={item.name}>
              <div className="stars">★★★★★</div>
              <p>"{item.text}"</p>
              <strong>– {item.name}</strong>
              <small>{item.role}</small>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div>
          <p>READY TO GROW?</p>
          <h2>Let's Build Your Digital Presence.</h2>
        </div>
        <a href="#contact" className="cta-btn">GET STARTED →</a>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>Digi</span>AdX
            </div>

            <p>Your Digital Partner</p>

            <span className="footer-description">
              We are a results-driven social media marketing agency
              helping businesses grow their online presence and
              achieve their goals.
            </span>

            <div className="social-links">
              <a href="#">f</a>
              <a href="#">◎</a>
              <a href="#">◔</a>
              <a href="#">in</a>
            </div>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">› Home</a>
            <a href="#about">› About Us</a>
            <a href="#services">› Services</a>
            <a href="#packages">› Packages</a>
            <a href="#portfolio">› Portfolio</a>
            <a href="#blog">› Blog</a>
            <a href="#contact">› Contact Us</a>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>☎ &nbsp; 077 777 4857</p>
            <p>✉ &nbsp; hello@digiadx.lk</p>
            <p>◉ &nbsp; www.digiadx.lk</p>
            <p>⌖ &nbsp; Colombo, Sri Lanka</p>
          </div>

          <div>
            <h3>Get In Touch</h3>

            <form onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message"></textarea>
              <button type="submit">SEND MESSAGE</button>
            </form>
          </div>
        </div>

        <div className="copyright">
          © 2026 DigiAdX (Pvt) Ltd. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;