import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
import Seo from "../components/seo"
import "../styles/global.css"

const IndexPage = () => {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* ── Header ── */}
      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <div className="container">
          <nav className="nav">
            <a href="#top" className="nav__logo-link">
              <StaticImage
                src="../images/logo-horizontal.png"
                alt="FeedExt"
                height={64}
                placeholder="none"
                layout="fixed"
              />
            </a>
            <button
              className="nav__toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
            <ul className={`nav__links${menuOpen ? " nav__links--open" : ""}`}>
              <li><a href="#despre" className="nav__link" onClick={() => setMenuOpen(false)}>Despre noi</a></li>
              <li><a href="#servicii" className="nav__link" onClick={() => setMenuOpen(false)}>Servicii</a></li>
              <li><a href="#portofoliu" className="nav__link" onClick={() => setMenuOpen(false)}>Portofoliu</a></li>
              <li><a href="#contact" className="nav__link" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="hero" id="top">
        <div className="hero__bg">
          <StaticImage
            src="../images/hero-bg.png"
            alt=""
            layout="fullWidth"
            quality={95}
            style={{ position: "absolute", inset: 0 }}
            imgStyle={{ objectFit: "cover", objectPosition: "center 70%" }}
            placeholder="blurred"
          />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content">
          <p className="hero__tagline">Calea spre tiparul potrivit</p>
          <h1 className="hero__title">Ambalaje și materiale publicitare</h1>
          <p className="hero__description">
            Vă oferim concept și execuție de ambalaje și materiale publicitare care să
            îmbogățească imaginea produselor dumneavoastră și să sporească intențiile de
            achiziție ale clienților.
          </p>
          <a href="#servicii" className="hero__cta">
            Vezi oferta noastră
          </a>
        </div>
      </section>

      {/* ── About ── */}
      <section className="section" id="despre">
        <div className="container">
          <div className="about__grid">
            <div className="about__text">
              <div className="section__divider" />
              <h2 className="section__title">Despre noi</h2>
              <p className="section__subtitle">O scurtă prezentare</p>
              <p>
                FeedExt vă oferă <strong>&ldquo;Calea spre tiparul potrivit&rdquo;</strong>.
                Suntem alături de beneficiarii noștri, le propunem și le executăm atât cutii
                individuale și colective folosite în ambalarea produselor, cât și cataloage,
                pliante și alte materiale de promovare.
              </p>
              <p>
                Materialele bine coroborate cu produsele ce vin ambalate și cu specificul lor,
                constanța în calitate și pachetul comercial foarte flexibil și accesibil ne
                recomandă ca un partener meritoriu pentru afacerea dumneavoastră.
              </p>
              <div className="about__highlight">
                <p>
                  Îmbinăm consultanța cu adecvate servicii de concept forme, grafică și,
                  desigur, execuție tipar și finisări &mdash; toate regăsite într-o colaborare completă.
                </p>
              </div>
            </div>
            <div className="about__stats">
              <div className="stat">
                <div className="stat__number">2009</div>
                <div className="stat__label">Înființare</div>
              </div>
              <div className="stat">
                <div className="stat__number">15+</div>
                <div className="stat__label">Ani experiență</div>
              </div>
              <div className="stat">
                <div className="stat__number">100%</div>
                <div className="stat__label">Dedicare</div>
              </div>
              <div className="stat">
                <div className="stat__number">Iași</div>
                <div className="stat__label">România</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section section--alt" id="servicii">
        <div className="container">
          <div className="section__divider" />
          <h2 className="section__title">Produse și servicii</h2>
          <p className="section__subtitle">
            Vă oferim o gamă largă de produse tipografice, ambalaje și materiale publicitare.
          </p>
          <div className="services__grid">
            <div className="service-card">
              <div className="service-card__image">
                <StaticImage
                  src="../images/portfolio/cutii-ind-1.png"
                  alt="Cutii individuale și colective"
                  width={400}
                  height={300}
                  placeholder="blurred"
                  transformOptions={{ fit: "cover" }}
                />
              </div>
              <h3 className="service-card__title">Cutii individuale și colective</h3>
              <p className="service-card__desc">
                Ambalaje personalizate pentru produse, de la cutii individuale până la
                ambalaje colective, adaptate nevoilor dumneavoastră.
              </p>
            </div>
            <div className="service-card">
              <div className="service-card__image">
                <StaticImage
                  src="../images/portfolio/cataloage-1.png"
                  alt="Cataloage și pliante de prezentare"
                  width={400}
                  height={300}
                  placeholder="blurred"
                  transformOptions={{ fit: "cover" }}
                />
              </div>
              <h3 className="service-card__title">Cataloage și pliante</h3>
              <p className="service-card__desc">
                Materiale de prezentare profesionale care comunică eficient oferta
                și valorile brandului dumneavoastră.
              </p>
            </div>
            <div className="service-card">
              <div className="service-card__image">
                <StaticImage
                  src="../images/portfolio/brosuri-1.png"
                  alt="Broșuri, carnete, rețetare"
                  width={400}
                  height={300}
                  placeholder="blurred"
                  transformOptions={{ fit: "cover" }}
                />
              </div>
              <h3 className="service-card__title">Broșuri, carnete, rețetare</h3>
              <p className="service-card__desc">
                De la broșuri informative la carnete personalizate și rețetare,
                fiecare produs este realizat cu atenție la detalii.
              </p>
            </div>
            <div className="service-card">
              <div className="service-card__image">
                <StaticImage
                  src="../images/portfolio/flyere-1.png"
                  alt="Flyere, etichete și altele"
                  width={400}
                  height={300}
                  placeholder="blurred"
                  transformOptions={{ fit: "cover" }}
                />
              </div>
              <h3 className="service-card__title">Flyere, etichete și altele</h3>
              <p className="service-card__desc">
                Flyere, fluturași, etichete și alte materiale promoționale
                pentru campanii eficiente de marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section className="section" id="portofoliu">
        <div className="container">
          <div className="section__divider" />
          <h2 className="section__title">Portofoliu</h2>
          <p className="section__subtitle">
            O selecție din lucrările noastre recente.
          </p>
          <div className="portfolio__grid">
            <div className="portfolio__item">
              <StaticImage
                src="../images/portfolio/cutii-ind-2.png"
                alt="Cutii individuale"
                placeholder="blurred"
                layout="constrained"
                width={600}
              />
            </div>
            <div className="portfolio__item">
              <StaticImage
                src="../images/portfolio/cataloage-2.png"
                alt="Cataloage și pliante"
                placeholder="blurred"
                layout="constrained"
                width={600}
              />
            </div>
            <div className="portfolio__item">
              <StaticImage
                src="../images/portfolio/cutii-col-1.png"
                alt="Cutii colective"
                placeholder="blurred"
                layout="constrained"
                width={600}
              />
            </div>
            <div className="portfolio__item">
              <StaticImage
                src="../images/portfolio/cutii-ind-3.png"
                alt="Cutii individuale"
                placeholder="blurred"
                layout="constrained"
                width={600}
              />
            </div>
            <div className="portfolio__item">
              <StaticImage
                src="../images/portfolio/brosuri-2.png"
                alt="Broșuri și carnete"
                placeholder="blurred"
                layout="constrained"
                width={600}
              />
            </div>
            <div className="portfolio__item">
              <StaticImage
                src="../images/portfolio/cutii-ind-4.png"
                alt="Cutii individuale"
                placeholder="blurred"
                layout="constrained"
                width={600}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section section--alt" id="proces">
        <div className="container">
          <div className="section__divider" />
          <h2 className="section__title">Cum lucrăm</h2>
          <p className="section__subtitle">
            Pachet complet de servicii, de la concept la produsul final.
          </p>
          <div className="process__steps">
            <div className="process-step">
              <div className="process-step__number">1</div>
              <h3 className="process-step__title">Consultanță</h3>
              <p className="process-step__desc">
                Analizăm nevoile și definim împreună soluția potrivită pentru produsul dumneavoastră.
              </p>
            </div>
            <div className="process-step">
              <div className="process-step__number">2</div>
              <h3 className="process-step__title">Concept și grafică</h3>
              <p className="process-step__desc">
                Creăm designul și identitatea vizuală care vă reprezintă cel mai bine.
              </p>
            </div>
            <div className="process-step">
              <div className="process-step__number">3</div>
              <h3 className="process-step__title">Pregătire tipar</h3>
              <p className="process-step__desc">
                Pregătim fișierele și materialele tehnice necesare pentru producție.
              </p>
            </div>
            <div className="process-step">
              <div className="process-step__number">4</div>
              <h3 className="process-step__title">Execuție și finisări</h3>
              <p className="process-step__desc">
                Tipar de calitate superioară cu finisări profesionale, gata de livrare.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="section" id="contact">
        <div className="container">
          <div className="section__divider" />
          <h2 className="section__title">Contact</h2>
          <p className="section__subtitle">
            Vă invităm să ne contactați pentru detalii suplimentare sau informații despre portofoliu.
          </p>
          <div className="contact__grid">
            <div className="contact__info">
              <h3>Informații de contact</h3>
              <div className="contact__item">
                <div className="contact__icon" role="img" aria-label="Telefon">&#128222;</div>
                <div>
                  <div className="contact__label">Telefon (Orange)</div>
                  <div className="contact__value">
                    <a href="tel:+40724379353">0724.379.353</a>
                  </div>
                </div>
              </div>
              <div className="contact__item">
                <div className="contact__icon" role="img" aria-label="Fax">&#128224;</div>
                <div>
                  <div className="contact__label">Fax</div>
                  <div className="contact__value">
                    0332.469.367
                  </div>
                </div>
              </div>
              <div className="contact__item">
                <div className="contact__icon" role="img" aria-label="Email">&#9993;</div>
                <div>
                  <div className="contact__label">E-mail</div>
                  <div className="contact__value">
                    <a href="mailto:office@feedext.ro">office@feedext.ro</a>
                  </div>
                </div>
              </div>
              <div className="contact__item">
                <div className="contact__icon" role="img" aria-label="Adresa">&#127968;</div>
                <div>
                  <div className="contact__label">Adresa</div>
                  <div className="contact__value">
                    Str. Tutea Petre, Iași, România
                  </div>
                </div>
              </div>
              <div className="social">
                <a
                  href="https://www.facebook.com/feedext"
                  className="social__link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  f
                </a>
                <a
                  href="https://ro.linkedin.com/in/feedext"
                  className="social__link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
              </div>
            </div>
            <div className="contact__company">
              <h3>Date firmă</h3>
              <div className="contact__detail">
                <span className="contact__detail-label">Denumire</span>
                <span className="contact__detail-value">S.C. FeedExt S.R.L.</span>
              </div>
              <div className="contact__detail">
                <span className="contact__detail-label">Localitate</span>
                <span className="contact__detail-value">Iași, România</span>
              </div>
              <div className="contact__detail">
                <span className="contact__detail-label">Reg. Comerțului</span>
                <span className="contact__detail-value">J22/400/2009</span>
              </div>
              <div className="contact__detail">
                <span className="contact__detail-label">CUI</span>
                <span className="contact__detail-value">RO 25148550</span>
              </div>
              <div className="contact__detail">
                <span className="contact__detail-label">E-mail</span>
                <span className="contact__detail-value">
                  <a href="mailto:office@feedext.ro">office@feedext.ro</a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} FeedExt S.R.L. &mdash; Calea spre tiparul potrivit</p>
        </div>
      </footer>
    </>
  )
}

export default IndexPage

export const Head = () => <Seo />
