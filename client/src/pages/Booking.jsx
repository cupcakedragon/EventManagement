import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";

function Booking() {
const navigate = useNavigate();

const [formData, setFormData] = useState({
name: "",
email: "",
phone: "",
eventType: "",
packageType: "",
eventDate: "",
guests: "",
location: "",
requirements: "",
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};

const handleSubmit = async (e) => {
e.preventDefault();


try {
  await axios.post("http://localhost:5000/api/bookings", {
    customerName: formData.name,
    email: formData.email,
    service: formData.eventType,
    packageName: formData.packageType,
    eventDate: formData.eventDate,
    customization: formData.requirements,
    amount: 5000,
  });

  alert("Booking Submitted Successfully!");
  navigate("/success");
} catch (error) {
  console.error("Booking Error:", error);
  alert("Booking Failed");
}


};

return (
<> <Navbar />


  <div className="container py-5">
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-lg border-0">

          <div className="card-header bg-dark text-white text-center">
            <h2>Book Your Event</h2>
            <p className="mb-0">
              Fill in the details and our team will contact you shortly.
            </p>
          </div>

          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Event Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Event Type</label>
                  <select
                    className="form-select"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Event Type</option>
                    <option>Wedding</option>
                    <option>Birthday Party</option>
                    <option>Corporate Event</option>
                    <option>Engagement</option>
                    <option>Reception</option>
                    <option>Conference</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Package Type</label>
                  <select
                    className="form-select"
                    name="packageType"
                    value={formData.packageType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Package</option>
                    <option>Silver Package</option>
                    <option>Gold Package</option>
                    <option>Platinum Package</option>
                    <option>Luxury Package</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Number of Guests</label>
                  <input
                    type="number"
                    className="form-control"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Event Location</label>
                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 mb-3">
                  <label className="form-label">
                    Additional Requirements
                  </label>
                  <textarea
                    rows="4"
                    className="form-control"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Decoration theme, food preferences, special requests..."
                  ></textarea>
                </div>

              </div>

              <div className="text-center mt-4">
                <button
                  type="submit"
                  className="btn btn-warning btn-lg px-5"
                >
                  Confirm Booking
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  </div>
</>


);
}

export default Booking;
