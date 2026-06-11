import hero from "../assets/hero.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,.45),
          rgba(0,0,0,.45)
        ), url(${hero})`,
      }}
    >
      <div className="overlay">
        <div data-aos="fade-up">
          <h1>Find Your Perfect Companion</h1>

          <p>
            Every pet deserves a loving home.
          </p>

          <button>
            Adopt Today
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;