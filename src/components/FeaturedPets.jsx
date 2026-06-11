import pet1 from "../assets/pet1.jpg";
import pet2 from "../assets/pet2.jpg";
import pet3 from "../assets/pet3.jpg";

function FeaturedPets() {
  return (
    <section id="pets" className="pets">

      <h2 data-aos="fade-up">
        Featured Pets
      </h2>

      <div className="pet-grid">

        <div className="card" data-aos="zoom-in">
          <img src={pet1} alt="Buddy" />
          <h3>Buddy</h3>
        </div>

        <div className="card" data-aos="zoom-in">
          <img src={pet2} alt="Luna" />
          <h3>Luna</h3>
        </div>

        <div className="card" data-aos="zoom-in">
          <img src={pet3} alt="Max" />
          <h3>Max</h3>
        </div>

      </div>

    </section>
  );
}

export default FeaturedPets;