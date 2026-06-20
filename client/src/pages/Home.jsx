import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="hero-section">
        <div className="container">
          <h1>Elite Event Management</h1>

          <p className="mt-3">
            Creating unforgettable weddings, corporate events,
            birthdays, receptions and luxury celebrations.
          </p>

          <div className="mt-4">
            <a href="/services" className="btn btn-warning btn-lg me-3">
              Explore Services
            </a>

            <a href="/booking" className="btn btn-light btn-lg">
              Book Event
            </a>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2>About Us</h2>

          <p className="text-muted">
            We specialize in organizing premium events with
            world-class decoration, catering, photography,
            entertainment and complete event planning.
          </p>
        </div>

        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <div className="card shadow p-4">
              <h1>500+</h1>
              <p>Events Managed</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card shadow p-4">
              <h1>1000+</h1>
              <p>Happy Clients</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card shadow p-4">
              <h1>50+</h1>
              <p>Expert Staff</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card shadow p-4">
              <h1>10+</h1>
              <p>Years Experience</p>
            </div>
          </div>

        </div>
      </div>

      {/* Featured Services */}
      <div className="container py-5">

        <h2 className="text-center mb-5">
          Our Premium Services
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="card shadow">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
                className="card-img-top"
                alt="Wedding"
              />

              <div className="card-body">
                <h5>Wedding Planning</h5>

                <p>
                  Complete wedding management including
                  decoration, catering and entertainment.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow">
              <img
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800"
                className="card-img-top"
                alt="Corporate"
              />

              <div className="card-body">
                <h5>Corporate Events</h5>

                <p>
                  Professional conferences, seminars,
                  product launches and business events.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow">
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800"
                className="card-img-top"
                alt="Birthday"
              />

              <div className="card-body">
                <h5>Birthday Celebrations</h5>

                <p>
                  Memorable birthday parties with themes,
                  catering and live entertainment.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Why Choose Us */}
      <div className="container py-5">

        <h2 className="text-center mb-5">
          Why Choose Us?
        </h2>

        <div className="row text-center">

          <div className="col-md-4">
            <h3>🎯</h3>
            <h5>Expert Planning</h5>
            <p>
              Experienced event planners ensuring
              flawless execution.
            </p>
          </div>

          <div className="col-md-4">
            <h3>💎</h3>
            <h5>Premium Quality</h5>
            <p>
              High-end decoration, food and
              photography services.
            </p>
          </div>

          <div className="col-md-4">
            <h3>⭐</h3>
            <h5>Customer Satisfaction</h5>
            <p>
              Trusted by hundreds of happy
              clients across the country.
            </p>
          </div>

        </div>
      </div>

      {/* CTA */}
      <div className="bg-dark text-white text-center py-5">
        <h2>Ready to Plan Your Dream Event?</h2>

        <p>
          Book today and make your celebration unforgettable.
        </p>

        <a href="/booking" className="btn btn-warning btn-lg">
          Book Now
        </a>
      </div>

      {/* Footer */}
      <footer className="footer">
        <h5>Elite Event Management</h5>

        <p>
          Weddings | Corporate Events | Birthdays |
          Photography | Decoration
        </p>

        <p>
          © 2026 Elite Event Management. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default Home;