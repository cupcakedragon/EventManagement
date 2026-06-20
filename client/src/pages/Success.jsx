import Navbar from "../components/Navbar";

function Success() {
  return (
    <>
      <Navbar />

      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "85vh" }}
      >
        <div className="card shadow-lg border-0 text-center p-5">

          <div style={{ fontSize: "80px" }}>
            ✅
          </div>

          <h1 className="text-success mt-3">
            Booking Successful!
          </h1>

          <p className="lead mt-3">
            Thank you for choosing
            <strong> Elite Event Management</strong>.
          </p>

          <p className="text-muted">
            Your booking request has been received successfully.
            Our event coordinator will contact you within 24 hours
            to confirm all details.
          </p>

          <hr />

          <div className="row mt-3">

            <div className="col-md-4">
              <h5>📞 Support</h5>
              <p>+91 7510663487</p>
            </div>

            <div className="col-md-4">
              <h5>📧 Email</h5>
              <p>info@eliteevents.com</p>
            </div>

            <div className="col-md-4">
              <h5>⏰ Working Hours</h5>
              <p>9 AM - 8 PM</p>
            </div>

          </div>

          <div className="mt-4">

            <a
              href="/"
              className="btn btn-success me-3"
            >
              Back to Home
            </a>

            <a
              href="/services"
              className="btn btn-outline-dark"
            >
              View Services
            </a>

          </div>

        </div>
      </div>
    </>
  );
}

export default Success;