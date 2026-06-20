import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Profile() {
const navigate = useNavigate();

const [client, setClient] = useState(null);
const [bookings, setBookings] = useState([]);

useEffect(() => {
const loggedInClient = JSON.parse(
localStorage.getItem("clientUser")
);


if (!loggedInClient) {
  alert("Please login first");
  navigate("/login");
  return;
}

setClient(loggedInClient);
fetchClientBookings(loggedInClient.email);


}, [navigate]);

const fetchClientBookings = async (email) => {
try {
const res = await axios.get(
"http://localhost:5000/api/bookings"
);


  const clientBookings = res.data.filter(
    (booking) => booking.email === email
  );

  setBookings(clientBookings);
} catch (error) {
  console.log("PROFILE FETCH ERROR:", error);
}


};

const logoutClient = () => {
localStorage.removeItem("clientUser");
alert("Logged out successfully");
navigate("/login");
};

const goToBooking = () => {
navigate("/booking");
};

return (
<> <Navbar />


  <div className="container py-5">
    <h1 className="mb-4 text-center">Client Profile</h1>

    {/* Profile Card */}
    {client && (
      <div className="card shadow p-4 mb-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap">
          <div>
            <h3 className="mb-3">Profile Details</h3>
            <p>
              <strong>Name:</strong> {client.name}
            </p>
            <p>
              <strong>Email:</strong> {client.email}
            </p>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <button
              className="btn btn-warning"
              onClick={goToBooking}
            >
              Book New Event
            </button>

            <button
              className="btn btn-danger"
              onClick={logoutClient}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )}

    {/* My Bookings */}
    <div className="card shadow p-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
        <h3 className="mb-2">My Bookings</h3>

        <button
          className="btn btn-outline-primary"
          onClick={goToBooking}
        >
          + Add Booking
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-4">
          <p className="mb-3">No bookings found</p>
          <button
            className="btn btn-warning"
            onClick={goToBooking}
          >
            Make Your First Booking
          </button>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>Service</th>
                <th>Package</th>
                <th>Event Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.service}</td>
                  <td>{booking.packageName}</td>
                  <td>{booking.eventDate}</td>
                  <td>₹{booking.amount}</td>
                  <td>
                    <span
                      className={`badge ${
                        booking.status === "Confirmed"
                          ? "bg-success"
                          : booking.status === "Rejected"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {booking.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
</>


);
}

export default Profile;
