import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {
const [bookings, setBookings] = useState([]);

const [editingId, setEditingId] = useState(null);
const [customerName, setCustomerName] = useState("");
const [email, setEmail] = useState("");
const [service, setService] = useState("");
const [packageName, setPackageName] = useState("");
const [eventDate, setEventDate] = useState("");
const [amount, setAmount] = useState("");
const [customization, setCustomization] = useState("");

useEffect(() => {
fetchBookings();
}, []);

const fetchBookings = async () => {
try {
const res = await axios.get("http://localhost:5000/api/bookings");
setBookings(res.data);
} catch (error) {
console.log("FETCH ERROR:", error);
}
};


const deleteBooking = async (id) => {
try {
const confirmDelete = window.confirm(
"Are you sure you want to delete this booking?"
);


  if (!confirmDelete) return;

  await axios.delete(`http://localhost:5000/api/bookings/${id}`);

  alert("Booking Deleted Successfully");
  fetchBookings();
} catch (error) {
  console.log("DELETE ERROR:", error);
  alert("Delete Failed");
}


};


const editBooking = (booking) => {
setEditingId(booking._id);
setCustomerName(booking.customerName || "");
setEmail(booking.email || "");
setService(booking.service || "");
setPackageName(booking.packageName || "");
setEventDate(booking.eventDate ? booking.eventDate.substring(0, 10) : "");
setAmount(booking.amount || "");
setCustomization(booking.customization || "");
};


const updateBooking = async () => {
try {
if (!editingId) {
alert("No booking selected for editing");
return;
}


  await axios.put(`http://localhost:5000/api/bookings/${editingId}`, {
    customerName,
    email,
    service,
    packageName,
    eventDate,
    amount,
    customization,
  });

  alert("Booking Updated Successfully");

  setEditingId(null);
  setCustomerName("");
  setEmail("");
  setService("");
  setPackageName("");
  setEventDate("");
  setAmount("");
  setCustomization("");

  fetchBookings();
} catch (error) {
  console.log("UPDATE ERROR:", error);
  alert("Update Failed");
}


};

const cancelEdit = () => {
setEditingId(null);
setCustomerName("");
setEmail("");
setService("");
setPackageName("");
setEventDate("");
setAmount("");
setCustomization("");
};

const updateStatus = async (id, newStatus) => {
try {
await axios.put(`http://localhost:5000/api/bookings/${id}`, {
status: newStatus,
});


  alert(`Booking ${newStatus} Successfully`);
  fetchBookings();
} catch (error) {
  console.log("STATUS UPDATE ERROR:", error);
  alert("Status update failed");
}


};

return (
<> <Navbar />


  <div className="container-fluid">
    <div className="row">
      {/* Sidebar */}
      <div className="col-md-2 bg-dark text-white vh-100 p-3">
        <h3>Admin Panel</h3>
        <hr />
        <p>📊 Dashboard</p>
        <p>📅 Bookings</p>
        <p>🎉 Services</p>
        <p>👥 Customers</p>
        <p>📈 Reports</p>
      </div>

      {/* Main Content */}
      <div className="col-md-10 p-4">
        <h1>Admin Dashboard</h1>

        {/* Stats */}
        <div className="row mt-4">
          <div className="col-md-3 mb-3">
            <div className="card bg-primary text-white p-4">
              <h5>Total Bookings</h5>
              <h2>{bookings.length}</h2>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card bg-success text-white p-4">
              <h5>Confirmed</h5>
              <h2>
                {
                  bookings.filter(
                    (booking) => booking.status === "Confirmed"
                  ).length
                }
              </h2>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card bg-warning text-dark p-4">
              <h5>Pending</h5>
              <h2>
                {
                  bookings.filter(
                    (booking) =>
                      !booking.status || booking.status === "Pending"
                  ).length
                }
              </h2>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card bg-danger text-white p-4">
              <h5>Rejected</h5>
              <h2>
                {
                  bookings.filter(
                    (booking) => booking.status === "Rejected"
                  ).length
                }
              </h2>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {editingId && (
          <div className="card shadow p-4 mt-4">
            <h3 className="mb-4">Edit Booking</h3>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Customer Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Service</label>
                <input
                  type="text"
                  className="form-control"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Package Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Event Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  className="form-control"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Customization</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={customization}
                  onChange={(e) => setCustomization(e.target.value)}
                ></textarea>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={updateBooking}
              >
                Update Booking
              </button>

              <button
                className="btn btn-secondary"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Booking Table */}
        <div className="mt-5">
          <h3>All Bookings</h3>

          <div className="table-responsive">
            <table className="table table-striped mt-3">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Service</th>
                  <th>Package</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th style={{ minWidth: "330px" }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center">
                      No Bookings Found
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking._id}>
                      <td>{booking.customerName}</td>
                      <td>{booking.email}</td>
                      <td>{booking.service}</td>
                      <td>{booking.packageName}</td>
                      <td>{booking.eventDate?.substring(0, 10)}</td>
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

                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2 mb-1"
                          onClick={() => editBooking(booking)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-success btn-sm me-2 mb-1"
                          onClick={() =>
                            updateStatus(booking._id, "Confirmed")
                          }
                        >
                          Confirm
                        </button>

                        <button
                          className="btn btn-secondary btn-sm me-2 mb-1"
                          onClick={() =>
                            updateStatus(booking._id, "Rejected")
                          }
                        >
                          Reject
                        </button>

                        <button
                          className="btn btn-danger btn-sm mb-1"
                          onClick={() => deleteBooking(booking._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</>


);
}

export default AdminDashboard;
