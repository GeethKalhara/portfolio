import './hero.css'

export default function Hero() {
  return (
    <section className="portfolio-hero" id="home" aria-labelledby="hero-title">
      <div className="portfolio-hero__inner">
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              <span>GEETH</span>{" "}
              <span>KALHARA</span>
            </h1>

            <div className="hero-intro">
              <p>
                Hey, I'm Geeth Kalhara — a Computer Science undergraduate with a
                passion for web development and graphic design.
              </p>

              <a className="hero-work-link" href="#projects">
                See my work <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}