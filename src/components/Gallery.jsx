import pet1 from "../assets/pet1.jpg";
import pet2 from "../assets/pet2.jpg";
import pet3 from "../assets/pet3.jpg";
import pet4 from "../assets/pet4.jpg";

function Gallery() {
  return (
    <section className="gallery">

      <h2 data-aos="fade-up">
        Pet Gallery
      </h2>

      <div className="gallery-grid">

        <img src={pet1} alt="Pet 1" data-aos="fade-up" />
        <img src={pet2} alt="Pet 2" data-aos="fade-up" />
        <img src={pet3} alt="Pet 3" data-aos="fade-up" />
        <img src={pet4} alt="Pet 4" data-aos="fade-up" />

      </div>

    </section>
  );
}

export default Gallery;