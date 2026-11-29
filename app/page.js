
import {
  ArrowRight,
  Globe,
  Smartphone,
  Code2,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ExternalLink,
  Menu
} from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: Globe,
      title: "Website Development",
      description:
        "Modern, responsive and professional websites designed to grow your business."
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Customized mobile applications with intuitive interfaces and powerful features."
    },
    {
      icon: Code2,
      title: "Custom Software",
      description:
        "Booking platforms, business dashboards and software tailored to your requirements."
    }
  ];

  const plans = [
    {
      name: "Starter",
      price: "299",
      features: [
        "Professional website",
        "Mobile responsive design",
        "Up to 5 pages",
        "Contact integration",
        "Basic SEO"
      ]
    },
    {
      name: "Professional",
      price: "699",
      features: [
        "Custom website",
        "Online booking system",
        "Customer accounts",
        "Admin dashboard",
        "Database integration"
      ]
    },
    {
      name: "Premium",
      price: "1499",
      features: [
        "Custom booking website",
        "Android application",
        "User management",
        "Advanced dashboard",
        "Custom integrations"
      ]
    }
  ];

  return (
    <main className="site">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="logo">N</span>
          <span>NEXORA <b>DIGITAL</b></span>
        </a>

        <nav>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#pricing">Pricing</a>
        </nav>

        <a href="#contact" className="nav-button">
          Get a Quote
        </a>
      </header>

      <section className="hero">
        <div className="glow"></div>

        <div className="eyebrow">
          <Zap size={15} />
          YOUR DIGITAL DEVELOPMENT PARTNER
        </div>

        <h1>
          Building the
          <br />
          <span>Digital Future.</span>
        </h1>

        <p>
          We build powerful websites, mobile applications
          and custom software that help businesses
          grow in a digital world.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="primary">
            Start Your Project <ArrowRight size={19} />
          </a>

          <a href="#portfolio" className="secondary">
            Explore Our Work
          </a>
        </div>

        <div className="trust">
          <span><ShieldCheck size={18} /> Secure Development</span>
          <span><Zap size={18} /> Modern Technology</span>
          <span><Globe size={18} /> Worldwide Services</span>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-label">WHAT WE DO</div>

        <h2>Digital solutions for your business.</h2>

        <p className="section-description">
          Everything you need to establish and grow
          your digital presence.
        </p>

        <div className="cards">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">
                <service.icon size={30} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">
                Learn More <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="section">
        <div className="section-label">OUR PORTFOLIO</div>
        <h2>Technology in action.</h2>

        <div className="project">
          <div className="project-preview">
            <span>FEATURED PROJECT</span>
            <h2>ELITE CLUB</h2>
            <p>PREMIUM RIDES. ELEVATED JOURNEYS.</p>
          </div>

          <div className="project-details">
            <div className="section-label">
              TRANSPORTATION TECHNOLOGY
            </div>

            <h3>Elite Club Booking Platform</h3>

            <p>
              A chauffeur booking platform featuring
              passenger accounts, driver registration
              and administrative management.
            </p>

            <div className="tags">
              <span>Next.js</span>
              <span>Supabase</span>
              <span>Ride Booking</span>
            </div>

            <a
              href="https://elite-club-red.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary"
            >
              View Live Project <ExternalLink size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="section-label">TRANSPARENT PRICING</div>
        <h2>Invest in your digital growth.</h2>

        <p className="section-description">
          Flexible development packages for businesses
          of different sizes.
        </p>

        <div className="cards">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`price-card ${index === 1 ? "featured" : ""}`}
            >
              {index === 1 && (
                <div className="popular">RECOMMENDED</div>
              )}

              <h3>{plan.name}</h3>
              <p>Starting from</p>

              <div className="price">${plan.price}</div>
              <p>USD / Project</p>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={18} />
                    {feature}
                  </li>
                ))}
              </ul>

              <a href="#contact" className="primary">
                Get Started <ArrowRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="contact-box">
          <div className="section-label">
            LET'S WORK TOGETHER
          </div>

          <h2>Have a project in mind?</h2>

          <p>
            Tell us about your business and let us build
            the right digital solution for you.
          </p>

          <div className="contact-note">
            Online quotation requests coming soon.
          </div>
        </div>
      </section>

      <footer>
        <a href="#" className="brand">
          <span className="logo">N</span>
          NEXORA DIGITAL
        </a>

        <p>Building the Digital Future.</p>

        <p>
          © {new Date().getFullYear()} Nexora Digital.
          All rights reserved.
        </p>
      </footer>

      <style>{`
        .site {
          min-height: 100vh;
          background: #080d19;
          color: #f8fafc;
        }

        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 6%;
          background: rgba(8,13,25,.94);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid #1e293b;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .brand b {
          color: #60a5fa;
        }

        .logo {
          display: grid;
          place-items: center;
          width: 39px;
          height: 39px;
          border-radius: 10px;
          background: linear-gradient(135deg,#2563eb,#22d3ee);
          font-size: 27px;
          font-weight: 900;
          color: white;
        }

        nav {
          display: flex;
          gap: 28px;
          color: #a5b4c9;
          font-size: 14px;
        }

        nav a:hover {
          color: #60a5fa;
        }

        .nav-button {
          padding: 12px 18px;
          border: 1px solid #3b82f6;
          border-radius: 8px;
          font-size: 13px;
          color: #93c5fd;
        }

        .hero {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 115px 6% 80px;
          background: radial-gradient(
            ellipse at top,
            #142950 0%,
            #080d19 65%
          );
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 15px;
          border: 1px solid #28456e;
          border-radius: 30px;
          color: #93c5fd;
          font-size: 10px;
          letter-spacing: 1.5px;
          margin-bottom: 30px;
        }

        .hero h1 {
          font-size: clamp(48px,8vw,100px);
          line-height: 1.05;
          letter-spacing: -3px;
          font-weight: 800;
        }

        .hero h1 span {
          background: linear-gradient(90deg,#60a5fa,#22d3ee);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .hero p {
          max-width: 650px;
          margin: 28px auto;
          color: #a5b4c9;
          line-height: 1.8;
          font-size: 18px;
        }

        .hero-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .primary, .secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 24px;
          border-radius: 9px;
          font-weight: 600;
          font-size: 14px;
          transition: .2s;
        }

        .primary {
          background: linear-gradient(135deg,#2563eb,#1d4ed8);
          color: white;
        }

        .secondary {
          border: 1px solid #334155;
          color: #e2e8f0;
        }

        .primary:hover, .secondary:hover {
          transform: translateY(-3px);
        }

        .trust {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 45px;
          color: #94a3b8;
          font-size: 12px;
        }

        .trust span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .trust svg {
          color: #60a5fa;
        }

        .section {
          max-width: 1300px;
          margin: auto;
          padding: 75px 6%;
          scroll-margin-top: 90px;
        }

        .section-label {
          color: #60a5fa;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .section h2 {
          font-size: clamp(28px,4vw,46px);
          letter-spacing: -1px;
          line-height: 1.2;
        }

        .section-description {
          color: #94a3b8;
          margin-top: 15px;
          line-height: 1.7;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 22px;
          margin-top: 35px;
        }

        .service-card, .price-card {
          padding: 30px;
          border: 1px solid #243047;
          border-radius: 17px;
          background: #101827;
          transition: .3s;
        }

        .service-card:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
        }

        .service-icon {
          display: grid;
          place-items: center;
          width: 60px;
          height: 60px;
          border-radius: 14px;
          background: #172e53;
          color: #60a5fa;
          margin-bottom: 24px;
        }

        .service-card h3, .price-card h3 {
          font-size: 21px;
          margin-bottom: 15px;
        }

        .service-card p, .project-details p {
          color: #94a3b8;
          line-height: 1.8;
          font-size: 15px;
        }

        .service-card a {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #60a5fa;
          font-size: 14px;
          margin-top: 25px;
        }

        .project {
          display: grid;
          grid-template-columns: 1fr 1fr;
          margin-top: 35px;
          border: 1px solid #243047;
          border-radius: 18px;
          overflow: hidden;
          background: #101827;
        }

        .project-preview {
          min-height: 310px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          background: radial-gradient(
            ellipse at center,#302719,#050505
          );
          color: #d6ad60;
          text-align: center;
        }

        .project-preview span {
          font-size: 10px;
          letter-spacing: 3px;
          margin-bottom: 20px;
        }

        .project-preview h2 {
          font-size: 42px;
          letter-spacing: 4px;
        }

        .project-preview p {
          margin-top: 12px;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .project-details {
          padding: 35px;
        }

        .project-details h3 {
          font-size: 26px;
          margin-bottom: 15px;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 20px 0;
        }

        .tags span {
          background: #1e293b;
          padding: 7px 12px;
          border-radius: 6px;
          font-size: 11px;
          color: #93c5fd;
        }

        .price-card {
          position: relative;
        }

        .price-card.featured {
          border-color: #3b82f6;
          background: linear-gradient(
            160deg,#152746,#101827
          );
        }

        .popular {
          position: absolute;
          top: -12px;
          right: 18px;
          background: #2563eb;
          border-radius: 20px;
          padding: 6px 12px;
          font-size: 10px;
          font-weight: 700;
        }

        .price-card p {
          color: #94a3b8;
          font-size: 13px;
        }

        .price {
          font-size: 45px;
          font-weight: 800;
          margin: 10px 0;
        }

        .price-card ul {
          list-style: none;
          margin: 25px 0;
        }

        .price-card li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 16px 0;
          font-size: 14px;
          color: #cbd5e1;
        }

        .price-card li svg {
          color: #60a5fa;
          flex-shrink: 0;
        }

        .price-card .primary {
          width: 100%;
        }

        .contact-box {
          padding: 65px 25px;
          text-align: center;
          border-radius: 22px;
          border: 1px solid #28456e;
          background: radial-gradient(
            ellipse at top,#17366a,#101827
          );
        }

        .contact-box p {
          color: #b4c4dc;
          margin: 20px auto;
          line-height: 1.8;
          max-width: 550px;
        }

        .contact-note {
          color: #93c5fd;
          font-size: 14px;
          padding: 15px;
        }

        footer {
          border-top: 1px solid #1e293b;
          padding: 35px 6%;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          color: #94a3b8;
          font-size: 12px;
        }

        @media(max-width: 850px) {
          nav {
            display: none;
          }

          .cards, .project {
            grid-template-columns: 1fr;
          }

          .hero {
            padding: 85px 5% 55px;
          }

          .hero h1 {
            letter-spacing: -2px;
          }

          .hero p {
            font-size: 15px;
          }

          .section {
            padding: 50px 5%;
          }

          .brand {
            font-size: 12px;
            letter-spacing: .5px;
          }

          .navbar {
            padding: 14px 4%;
          }

          .nav-button {
            padding: 10px 12px;
            font-size: 11px;
          }

          .trust {
            gap: 15px;
          }

          .project-details {
            padding: 25px;
          }

          footer {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
    }
            
