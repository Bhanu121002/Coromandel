function Contact() {
  return (
    <section
      id="contact"
      className="contact"
    >

      <h2 data-aos="fade-left">
        Contact Us
      </h2>

      <form>

        <input
          type="text"
          placeholder="Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          placeholder="Message"
        />

        <button>
          Send
        </button>

      </form>

    </section>
  );
}

export default Contact;